import React, { useMemo, useState } from 'react';
import { AlertTriangle, CalendarCheck2, CheckCircle2, Plus, Trash2, X } from 'lucide-react';
import { BatchLot, RecipeItem, ViewMode } from '../types/kitchen';
import {
  formatDateTimeCompact,
  formatShortDate,
  getDaysUntilExpiry,
  getExpiryUrgency,
} from '../utils/dates';

interface ExpiryViewProps {
  lots: BatchLot[];
  recipes: RecipeItem[];
  viewMode: ViewMode;
  onRetireLot: (lotId: string) => void;
  onAddManualLot: (recipeId: string) => void;
  onOpenRecipeById: (recipeId: string) => void;
}

type ExpiryFilter = 'all' | 'urgent' | 'ok';

export const ExpiryView: React.FC<ExpiryViewProps> = ({
  lots,
  recipes,
  viewMode,
  onRetireLot,
  onAddManualLot,
  onOpenRecipeById,
}) => {
  const [filter, setFilter] = useState<ExpiryFilter>('all');
  const [confirmRetireId, setConfirmRetireId] = useState<string | null>(null);
  const [showAddPicker, setShowAddPicker] = useState(false);

  const activeLots = useMemo(() => {
    const onlyActive = lots.filter((l) => l.status === 'activo');
    return [...onlyActive].sort((a, b) => {
      return getDaysUntilExpiry(a.expiresAt) - getDaysUntilExpiry(b.expiresAt);
    });
  }, [lots]);

  const counts = useMemo(() => {
    let urgent = 0;
    let ok = 0;
    for (const lot of activeLots) {
      const urg = getExpiryUrgency(lot.expiresAt);
      if (urg === 'expired' || urg === 'today' || urg === 'soon') urgent += 1;
      else ok += 1;
    }
    return { all: activeLots.length, urgent, ok };
  }, [activeLots]);

  const filteredLots = useMemo(() => {
    if (filter === 'all') return activeLots;
    return activeLots.filter((lot) => {
      const urg = getExpiryUrgency(lot.expiresAt);
      const isUrgent = urg === 'expired' || urg === 'today' || urg === 'soon';
      return filter === 'urgent' ? isUrgent : !isUrgent;
    });
  }, [activeLots, filter]);

  const handleRetireClick = (lotId: string) => {
    if (confirmRetireId !== lotId) {
      setConfirmRetireId(lotId);
      window.setTimeout(() => {
        setConfirmRetireId((curr) => (curr === lotId ? null : curr));
      }, 4000);
      return;
    }
    setConfirmRetireId(null);
    onRetireLot(lotId);
  };

  return (
    <section className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-1 p-1 bg-[#E5E7EB] rounded-xl w-full sm:w-auto">
          {(
            [
              { key: 'all', label: `Activos (${counts.all})` },
              { key: 'urgent', label: `Revisar (${counts.urgent})` },
              { key: 'ok', label: `En fecha (${counts.ok})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`flex-1 sm:flex-none min-h-[42px] px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                filter === tab.key
                  ? 'bg-[#111827] text-white shadow-sm'
                  : 'text-[#374151] hover:text-[#111827]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAddPicker(true)}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#111827] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 hover:bg-[#1F2937] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>Registrar lote suelto</span>
        </button>
      </div>

      {/* Lots List / Grid */}
      {filteredLots.length === 0 ? (
        <div className="bg-white border border-[#D8DEE6] rounded-2xl p-6 text-center">
          <CalendarCheck2 className="w-8 h-8 text-[#15803D] mx-auto mb-2.5" />
          <h2 className="text-lg font-extrabold text-[#111827]">Sin lotes en esta vista</h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            Los lotes se registran solos al sumar producción o con "Registrar lote suelto".
          </p>
        </div>
      ) : viewMode === 'veteran' ? (
        /* VETERAN COMPACT ROWS */
        <div className="bg-white border border-[#D8DEE6] rounded-xl divide-y divide-[#E5E7EB] overflow-hidden">
          {filteredLots.map((lot) => {
            const daysLeft = getDaysUntilExpiry(lot.expiresAt);
            const urgency = getExpiryUrgency(lot.expiresAt);
            const isConfirming = confirmRetireId === lot.id;

            let rowBg = 'bg-white';
            let statusText = `EN ${daysLeft}D`;
            let statusClass = 'text-[#15803D]';
            let StatusIcon = CheckCircle2;

            if (urgency === 'expired') {
              rowBg = 'bg-[#FEF2F2]/70';
              statusText = `CADUCADO`;
              statusClass = 'text-[#DC2626]';
              StatusIcon = AlertTriangle;
            } else if (urgency === 'today') {
              rowBg = 'bg-[#FEF2F2]/70';
              statusText = 'HOY';
              statusClass = 'text-[#DC2626]';
              StatusIcon = AlertTriangle;
            } else if (urgency === 'soon') {
              rowBg = 'bg-[#FFFBEB]/70';
              statusText = daysLeft === 1 ? 'MAÑANA' : `${daysLeft} DÍAS`;
              statusClass = 'text-[#B45309]';
              StatusIcon = AlertTriangle;
            }

            return (
              <div
                key={lot.id}
                className={`px-3.5 py-2.5 sm:px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 ${rowBg}`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1 text-xs font-extrabold ${statusClass}`}>
                      <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                      {statusText}
                    </span>
                    <span className="font-mono tabular-nums text-xs text-[#4B5563]">
                      Elab {formatDateTimeCompact(lot.producedAt)} · Caduca{' '}
                      <strong className="text-[#111827]">{formatShortDate(lot.expiresAt)}</strong>
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onOpenRecipeById(lot.recipeId)}
                      className="text-left text-sm sm:text-base font-extrabold text-[#111827] leading-snug hover:underline underline-offset-4 active:opacity-75"
                    >
                      {lot.recipeName}
                    </button>
                    <span className="text-xs font-medium text-[#6B7280]">({lot.unitLabel})</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRetireClick(lot.id)}
                  className={`min-h-[42px] px-3.5 rounded-lg text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 active:scale-[0.97] transition-all shrink-0 whitespace-nowrap ${
                    isConfirming
                      ? 'bg-[#DC2626] text-white'
                      : 'border border-[#D8DEE6] bg-white text-[#111827] hover:bg-[#F4F5F7]'
                  }`}
                >
                  <Trash2 className="w-4 h-4 shrink-0" />
                  <span>{isConfirming ? '¿Confirmar?' : 'Retirar'}</span>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        /* GUIDED CARDS */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filteredLots.map((lot) => {
            const daysLeft = getDaysUntilExpiry(lot.expiresAt);
            const urgency = getExpiryUrgency(lot.expiresAt);

            let cardStyle = 'bg-white border-[#D8DEE6]';
            let statusText = `EN ${daysLeft} DÍAS`;
            let statusClass = 'text-[#15803D]';
            let StatusIcon = CheckCircle2;

            if (urgency === 'expired') {
              cardStyle = 'bg-[#FEF2F2] border-[#FCA5A5]';
              statusText = `CADUCADO (${Math.abs(daysLeft)}d)`;
              statusClass = 'text-[#DC2626]';
              StatusIcon = AlertTriangle;
            } else if (urgency === 'today') {
              cardStyle = 'bg-[#FEF2F2] border-[#FCA5A5]';
              statusText = 'CADUCA HOY';
              statusClass = 'text-[#DC2626]';
              StatusIcon = AlertTriangle;
            } else if (urgency === 'soon') {
              cardStyle = 'bg-[#FFFBEB] border-[#FCD34D]';
              statusText = daysLeft === 1 ? 'CADUCA MAÑANA' : `QUEDAN ${daysLeft} DÍAS`;
              statusClass = 'text-[#B45309]';
              StatusIcon = AlertTriangle;
            }

            const isConfirming = confirmRetireId === lot.id;

            return (
              <article
                key={lot.id}
                className={`rounded-2xl border p-4 flex flex-col justify-between gap-3.5 ${cardStyle}`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold ${statusClass}`}>
                      <StatusIcon className="w-4 h-4 shrink-0" />
                      {statusText}
                    </span>
                    <span className="text-xs font-medium text-[#4B5563] whitespace-nowrap">
                      {lot.unitLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenRecipeById(lot.recipeId)}
                    className="text-left text-lg font-extrabold text-[#111827] leading-snug hover:underline underline-offset-4 active:opacity-75"
                  >
                    {lot.recipeName}
                  </button>

                  <div className="pt-2 border-t border-black/5 grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs font-semibold text-[#6B7280]">Elaborado</div>
                      <div className="font-mono tabular-nums text-sm sm:text-base font-bold text-[#111827]">
                        {formatDateTimeCompact(lot.producedAt)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#6B7280]">Caduca</div>
                      <div className={`font-mono tabular-nums text-lg font-extrabold ${statusClass}`}>
                        {formatShortDate(lot.expiresAt)}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRetireClick(lot.id)}
                  className={`w-full min-h-[48px] rounded-xl text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${
                    isConfirming
                      ? 'bg-[#DC2626] text-white'
                      : 'border border-[#D8DEE6] bg-white text-[#111827] hover:bg-[#F4F5F7]'
                  }`}
                >
                  <Trash2 className="w-4 h-4 shrink-0" />
                  <span>{isConfirming ? '¿Confirmar retiro?' : 'Retirar / Gastado'}</span>
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* 2-Tap Manual Lot Selector */}
      {showAddPicker && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[85vh] bg-white rounded-2xl border border-[#D8DEE6] flex flex-col overflow-hidden shadow-xl">
            <div className="p-4 sm:p-5 border-b border-[#D8DEE6] flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#111827]">
                  Registrar lote elaborado hoy
                </h2>
                <p className="text-xs sm:text-sm text-[#4B5563]">
                  Toca una elaboración para calcular su caducidad automáticamente.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddPicker(false)}
                aria-label="Cerrar selector"
                className="min-w-[44px] min-h-[44px] rounded-xl border border-[#D8DEE6] flex items-center justify-center text-[#4B5563] hover:bg-[#F4F5F7]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {recipes.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    onAddManualLot(r.id);
                    setShowAddPicker(false);
                  }}
                  className="min-h-[60px] p-3.5 rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-left hover:bg-[#EEF2F6] active:scale-[0.98] transition-all flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-extrabold text-[#111827] truncate">
                      {r.name}
                    </div>
                    <div className="text-xs font-medium text-[#4B5563] font-mono tabular-nums">
                      {r.category} · +{r.shelfLifeDays} días
                    </div>
                  </div>
                  <Plus className="w-5 h-5 text-[#111827] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
