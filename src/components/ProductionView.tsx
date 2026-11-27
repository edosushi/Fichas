import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Minus,
  Pencil,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { ProductionEntry, RecipeItem, ViewMode } from '../types/kitchen';

interface ProductionViewProps {
  recipes: RecipeItem[];
  production: Record<string, ProductionEntry>;
  isManagerMode: boolean;
  viewMode: ViewMode;
  onIncrement: (recipeId: string) => void;
  onDecrement: (recipeId: string) => void;
  onMarkDone: (recipeId: string) => void;
  onOpenRecipe: (recipe: RecipeItem) => void;
  onAdjustTarget: (recipeId: string, delta: number) => void;
  onEditRecipe: (recipe: RecipeItem) => void;
  onNewRecipe: () => void;
  onResetShift: () => void;
}

type FilterKey = 'all' | 'pending' | 'done';

export const ProductionView: React.FC<ProductionViewProps> = ({
  recipes,
  production,
  isManagerMode,
  viewMode,
  onIncrement,
  onDecrement,
  onMarkDone,
  onOpenRecipe,
  onAdjustTarget,
  onEditRecipe,
  onNewRecipe,
  onResetShift,
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const activeRecipes = useMemo(() => {
    return recipes.filter((r) => r.activeInShift || isManagerMode);
  }, [recipes, isManagerMode]);

  const enriched = useMemo(() => {
    return activeRecipes.map((recipe) => {
      const entry = production[recipe.id] ?? {
        recipeId: recipe.id,
        done: 0,
        target: recipe.dailyTarget,
        updatedAt: '',
      };
      const isDone = entry.done >= entry.target;
      const isInProgress = entry.done > 0 && entry.done < entry.target;
      return { recipe, entry, isDone, isInProgress };
    });
  }, [activeRecipes, production]);

  const counts = useMemo(() => {
    const doneCount = enriched.filter((x) => x.isDone).length;
    const pendingCount = enriched.length - doneCount;
    return { all: enriched.length, pending: pendingCount, done: doneCount };
  }, [enriched]);

  const filtered = useMemo(() => {
    const list = enriched.filter((item) => {
      if (filter === 'pending') return !item.isDone;
      if (filter === 'done') return item.isDone;
      return true;
    });
    return [...list].sort((a, b) => Number(a.isDone) - Number(b.isDone));
  }, [enriched, filter]);

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    setConfirmReset(false);
    onResetShift();
  };

  return (
    <section className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-1 p-1 bg-[#E5E7EB] rounded-xl w-full sm:w-auto">
          {(
            [
              { key: 'all', label: `Todo (${counts.all})` },
              { key: 'pending', label: `Pendiente (${counts.pending})` },
              { key: 'done', label: `Listo (${counts.done})` },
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

        {isManagerMode && (
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleResetClick}
              className={`min-h-[42px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 ${
                confirmReset
                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                  : 'border-[#D8DEE6] bg-white text-[#111827] hover:bg-[#F9FAFB]'
              }`}
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{confirmReset ? '¿Confirmar reinicio?' : 'Nuevo turno'}</span>
            </button>

            <button
              type="button"
              onClick={onNewRecipe}
              className="min-h-[42px] px-3.5 py-1.5 rounded-xl bg-[#111827] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-[#1F2937] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Nueva elaboración</span>
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D8DEE6] rounded-2xl p-6 text-center">
          <CheckCircle2 className="w-8 h-8 text-[#15803D] mx-auto mb-2.5" />
          <h2 className="text-lg font-extrabold text-[#111827]">
            {activeRecipes.length === 0
              ? 'Todavía no hay elaboraciones cargadas'
              : filter === 'pending'
                ? 'Toda la producción del turno está lista'
                : 'No hay elaboraciones en esta vista'}
          </h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            {activeRecipes.length === 0
              ? 'Entra en Encargado (PIN 1234) para crear elaboraciones y fichas.'
              : filter === 'pending'
                ? 'Buen trabajo. Puedes revisar las fichas o comprobar las caducidades.'
                : 'Cambia el filtro para ver el resto de elaboraciones.'}
          </p>
        </div>
      ) : viewMode === 'veteran' ? (
        /* VETERAN COMPACT HIGH-DENSITY VIEW */
        <div className="bg-white border border-[#D8DEE6] rounded-xl divide-y divide-[#E5E7EB] overflow-hidden">
          {filtered.map(({ recipe, entry, isDone, isInProgress }) => {
            const rowBg = isDone
              ? 'bg-[#F0FDF4]/60'
              : isInProgress
                ? 'bg-[#FFFBEB]/60'
                : 'bg-white';

            return (
              <div
                key={recipe.id}
                className={`px-3.5 py-3 sm:px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 ${rowBg}`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#15803D]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        LISTO
                      </span>
                    ) : isInProgress ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        EN MARCHA
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#DC2626]">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        PENDIENTE
                      </span>
                    )}
                    <span className="text-xs text-[#6B7280]">
                      {recipe.category} · {recipe.shelfLifeDays}d
                    </span>
                  </div>

                  <div className="mt-0.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe)}
                      className="text-left text-base font-extrabold text-[#111827] leading-snug hover:underline underline-offset-4 active:opacity-75"
                    >
                      {recipe.name}
                    </button>
                    {!recipe.activeInShift && isManagerMode && (
                      <span className="text-[11px] font-semibold text-[#6B7280]">(oculta)</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                  <div className="font-mono tabular-nums text-base sm:text-lg font-extrabold text-[#111827] mr-1">
                    {entry.done}
                    <span className="text-[#9CA3AF] mx-0.5">/</span>
                    {entry.target}{' '}
                    <span className="text-xs font-sans font-semibold text-[#4B5563]">
                      {recipe.unit}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isManagerMode ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onAdjustTarget(recipe.id, -1)}
                          aria-label="Bajar meta diaria"
                          className="min-w-[42px] min-h-[42px] rounded-lg border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97]"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onAdjustTarget(recipe.id, 1)}
                          aria-label="Subir meta diaria"
                          className="min-w-[42px] min-h-[42px] rounded-lg border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97]"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onDecrement(recipe.id)}
                        disabled={entry.done <= 0}
                        aria-label={`Restar 1 ${recipe.unit}`}
                        className="min-w-[42px] min-h-[42px] rounded-lg border border-[#D8DEE6] bg-white text-[#374151] font-mono text-sm font-bold flex items-center justify-center hover:bg-[#F4F5F7] disabled:opacity-35 active:scale-[0.97]"
                      >
                        -1
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onIncrement(recipe.id)}
                      className="min-w-[52px] min-h-[42px] px-2.5 rounded-lg bg-[#111827] text-white font-mono tabular-nums text-sm font-extrabold flex items-center justify-center gap-1 hover:bg-[#1F2937] active:scale-[0.97] whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4 shrink-0" />
                      <span>1</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onMarkDone(recipe.id)}
                      className={`min-h-[42px] px-3 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1 active:scale-[0.97] whitespace-nowrap ${
                        isDone
                          ? 'bg-[#15803D] text-white'
                          : 'bg-[#E5E7EB] text-[#111827] hover:bg-[#D1D5DB]'
                      }`}
                    >
                      <Check className="w-4 h-4 shrink-0" />
                      <span>LISTO</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe)}
                      aria-label={`Ver ficha de ${recipe.name}`}
                      className="min-w-[42px] min-h-[42px] rounded-lg border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97]"
                    >
                      <BookOpen className="w-4 h-4" />
                    </button>

                    {isManagerMode && (
                      <button
                        type="button"
                        onClick={() => onEditRecipe(recipe)}
                        aria-label={`Editar ${recipe.name}`}
                        className="min-w-[42px] min-h-[42px] rounded-lg border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97]"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* GUIDED CARD VIEW (Refined proportions for multi-device clarity) */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filtered.map(({ recipe, entry, isDone, isInProgress }) => {
            const cardStyle = isDone
              ? 'bg-[#F0FDF4] border-[#86EFAC]'
              : isInProgress
                ? 'bg-[#FFFBEB] border-[#FCD34D]'
                : 'bg-white border-[#D8DEE6]';

            return (
              <article
                key={recipe.id}
                className={`rounded-2xl border p-4 flex flex-col justify-between gap-3.5 transition-colors ${cardStyle}`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold whitespace-nowrap">
                      {isDone ? (
                        <span className="inline-flex items-center gap-1.5 text-[#15803D]">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          LISTO
                        </span>
                      ) : isInProgress ? (
                        <span className="inline-flex items-center gap-1.5 text-[#B45309]">
                          <Clock className="w-4 h-4 shrink-0" />
                          EN MARCHA
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#DC2626]">
                          <Clock className="w-4 h-4 shrink-0" />
                          PENDIENTE
                        </span>
                      )}
                    </div>

                    <div className="text-xs font-medium text-[#4B5563] whitespace-nowrap truncate">
                      <span>{recipe.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono tabular-nums">Caduca {recipe.shelfLifeDays}d</span>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe)}
                      className="text-left text-lg font-extrabold text-[#111827] leading-snug hover:underline underline-offset-4 active:opacity-75"
                    >
                      {recipe.name}
                    </button>
                    {isManagerMode && (
                      <button
                        type="button"
                        onClick={() => onEditRecipe(recipe)}
                        aria-label={`Editar ${recipe.name}`}
                        className="min-w-[40px] min-h-[40px] rounded-xl border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97] shrink-0"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {!recipe.activeInShift && isManagerMode && (
                    <p className="text-xs font-semibold text-[#6B7280]">
                      Oculta en turno normal
                    </p>
                  )}
                </div>

                {/* Tabular Counter */}
                <div className="flex items-end justify-between gap-3 py-1.5 border-y border-black/5">
                  <div>
                    <div className="text-xs font-semibold text-[#6B7280]">
                      Hecho / Meta ({recipe.unit})
                    </div>
                    <div className="mt-0.5 font-mono tabular-nums text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
                      <span>{entry.done}</span>
                      <span className="text-[#9CA3AF] mx-1">/</span>
                      <span>{entry.target}</span>
                    </div>
                  </div>

                  {isManagerMode ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onAdjustTarget(recipe.id, -1)}
                        aria-label="Bajar meta diaria"
                        className="min-w-[44px] min-h-[44px] rounded-xl border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97]"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onAdjustTarget(recipe.id, 1)}
                        aria-label="Subir meta diaria"
                        className="min-w-[44px] min-h-[44px] rounded-xl border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97]"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onDecrement(recipe.id)}
                      disabled={entry.done <= 0}
                      aria-label={`Restar 1 ${recipe.unit}`}
                      className="min-w-[46px] min-h-[44px] rounded-xl border border-[#D8DEE6] bg-white text-[#374151] font-mono font-bold text-base flex items-center justify-center hover:bg-[#F4F5F7] disabled:opacity-35 active:scale-[0.97] transition-all"
                    >
                      -1
                    </button>
                  )}
                </div>

                {/* Touch Actions */}
                <div className="grid grid-cols-12 gap-2">
                  <button
                    type="button"
                    onClick={() => onIncrement(recipe.id)}
                    className="col-span-5 min-h-[52px] rounded-xl bg-[#111827] text-white text-lg font-extrabold font-mono tabular-nums flex items-center justify-center gap-1 hover:bg-[#1F2937] active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    <Plus className="w-5 h-5 shrink-0" />
                    <span>1</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onMarkDone(recipe.id)}
                    className={`col-span-4 min-h-[52px] rounded-xl text-sm sm:text-base font-extrabold flex items-center justify-center gap-1 active:scale-[0.98] transition-all whitespace-nowrap ${
                      isDone
                        ? 'bg-[#15803D] text-white hover:bg-[#166534]'
                        : 'bg-[#E5E7EB] text-[#111827] hover:bg-[#D1D5DB]'
                    }`}
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <span>LISTO</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenRecipe(recipe)}
                    aria-label={`Ver ficha de ${recipe.name}`}
                    className="col-span-3 min-h-[52px] rounded-xl border border-[#D8DEE6] bg-white text-[#111827] text-xs font-bold flex flex-col items-center justify-center gap-0.5 hover:bg-[#F4F5F7] active:scale-[0.98] transition-all"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Ficha</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
