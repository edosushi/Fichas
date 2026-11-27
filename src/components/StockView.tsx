import React, { useMemo, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Pencil, Plus } from 'lucide-react';
import { StockItem, StockStatus, ViewMode } from '../types/kitchen';

interface StockViewProps {
  stock: StockItem[];
  isManagerMode: boolean;
  viewMode: ViewMode;
  onCycleStatus: (stockId: string) => void;
  onEditStock: (item: StockItem) => void;
  onNewStock: () => void;
}

const STATUS_PRIORITY: Record<StockStatus, number> = {
  falta: 0,
  poco: 1,
  ok: 2,
};

export const StockView: React.FC<StockViewProps> = ({
  stock,
  isManagerMode,
  viewMode,
  onCycleStatus,
  onEditStock,
  onNewStock,
}) => {
  const [filter, setFilter] = useState<'all' | 'alerts'>('all');

  const counts = useMemo(() => {
    const falta = stock.filter((s) => s.status === 'falta').length;
    const poco = stock.filter((s) => s.status === 'poco').length;
    return { all: stock.length, alerts: falta + poco, falta, poco };
  }, [stock]);

  const sortedAndFiltered = useMemo(() => {
    const base =
      filter === 'alerts'
        ? stock.filter((s) => s.status === 'falta' || s.status === 'poco')
        : stock;
    return [...base].sort((a, b) => {
      const diff = STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status];
      if (diff !== 0) return diff;
      return a.name.localeCompare(b.name, 'es');
    });
  }, [stock, filter]);

  const isVeteran = viewMode === 'veteran';

  return (
    <section className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-1 p-1 bg-[#E5E7EB] rounded-xl w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`flex-1 sm:flex-none min-h-[42px] px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              filter === 'all' ? 'bg-[#111827] text-white shadow-sm' : 'text-[#374151]'
            }`}
          >
            Todo ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => setFilter('alerts')}
            className={`flex-1 sm:flex-none min-h-[42px] px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              filter === 'alerts' ? 'bg-[#111827] text-white shadow-sm' : 'text-[#374151]'
            }`}
          >
            Faltan o poco ({counts.alerts})
          </button>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <p className="text-xs sm:text-sm font-medium text-[#4B5563]">
            Toca para rotar: OK → Poco → Falta
          </p>
          {isManagerMode && (
            <button
              type="button"
              onClick={onNewStock}
              className="min-h-[42px] px-3.5 py-1.5 rounded-xl bg-[#111827] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-[#1F2937] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Nuevo insumo</span>
            </button>
          )}
        </div>
      </div>

      {/* Stock Grid */}
      {sortedAndFiltered.length === 0 ? (
        <div className="bg-white border border-[#D8DEE6] rounded-2xl p-6 text-center">
          <CheckCircle2 className="w-8 h-8 text-[#15803D] mx-auto mb-2.5" />
          <h2 className="text-lg font-extrabold text-[#111827]">
            {stock.length === 0 ? 'Todavía no hay insumos cargados' : 'Todo el stock está OK'}
          </h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            {stock.length === 0
              ? 'Añade insumos desde Encargado para controlar faltantes con un toque.'
              : 'No hay faltantes marcados en este momento.'}
          </p>
        </div>
      ) : (
        <div
          className={
            isVeteran
              ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'
          }
        >
          {sortedAndFiltered.map((item) => {
            const isFalta = item.status === 'falta';
            const isPoco = item.status === 'poco';

            const cardClass = isFalta
              ? 'bg-[#FEF2F2] border-[#FCA5A5] hover:bg-[#FEE2E2]'
              : isPoco
                ? 'bg-[#FFFBEB] border-[#FCD34D] hover:bg-[#FEF3C7]'
                : 'bg-white border-[#D8DEE6] hover:bg-[#F9FAFB]';

            const statusLabel = isFalta ? 'FALTA' : isPoco ? 'POCO' : 'OK';
            const statusTextClass = isFalta
              ? 'text-[#DC2626]'
              : isPoco
                ? 'text-[#B45309]'
                : 'text-[#15803D]';
            const StatusIcon = isFalta ? AlertCircle : isPoco ? AlertTriangle : CheckCircle2;

            return (
              <div
                key={item.id}
                className={`rounded-xl border flex items-stretch transition-colors ${cardClass}`}
              >
                <button
                  type="button"
                  onClick={() => onCycleStatus(item.id)}
                  className={`flex-1 text-left flex items-center justify-between gap-2.5 active:scale-[0.98] transition-transform ${
                    isVeteran ? 'min-h-[54px] p-3' : 'min-h-[68px] p-3.5 sm:p-4'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] sm:text-xs font-medium text-[#4B5563] truncate">
                      {item.category}
                    </div>
                    <div
                      className={`mt-0.5 font-extrabold text-[#111827] leading-snug ${
                        isVeteran ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
                      }`}
                    >
                      {item.name}
                    </div>
                  </div>

                  <div
                    className={`flex items-center gap-1 font-extrabold whitespace-nowrap shrink-0 ${
                      isVeteran ? 'text-xs' : 'text-xs sm:text-sm'
                    } ${statusTextClass}`}
                  >
                    <StatusIcon className="w-4 h-4 shrink-0" />
                    <span>{statusLabel}</span>
                  </div>
                </button>

                {isManagerMode && (
                  <button
                    type="button"
                    onClick={() => onEditStock(item)}
                    aria-label={`Editar ${item.name}`}
                    className="px-3 border-l border-black/10 flex items-center justify-center text-[#111827] hover:bg-black/5"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
