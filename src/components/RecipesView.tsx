import React, { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckSquare,
  ListChecks,
  Pause,
  Pencil,
  Play,
  Plus,
  Printer,
  RotateCcw,
  Square,
  Timer,
} from 'lucide-react';
import { getTimerRemainingSeconds, KitchenTimer } from '../hooks/useKitchenTimers';
import { RecipeItem, ViewMode } from '../types/kitchen';
import { formatCountdown } from '../utils/dates';
import { tryNativePrint } from '../utils/printRecipe';
import { PrintableRecipeContent, PrintPreviewModal } from './PrintableRecipeSheet';

interface RecipesViewProps {
  recipes: RecipeItem[];
  isManagerMode: boolean;
  viewMode: ViewMode;
  focusedRecipe: RecipeItem | null;
  timers: KitchenTimer[];
  nowMs: number;
  onSelectRecipe: (recipe: RecipeItem | null) => void;
  onIncrementFromRecipe: (recipeId: string) => void;
  onEditRecipe: (recipe: RecipeItem) => void;
  onNewRecipe: () => void;
  onStartTimer: (params: {
    id: string;
    recipeId: string;
    recipeName: string;
    stepIndex: number;
    minutes: number;
  }) => void;
  onPauseTimer: (id: string) => void;
  onResetTimer: (id: string) => void;
}

export const RecipesView: React.FC<RecipesViewProps> = ({
  recipes,
  isManagerMode,
  viewMode,
  focusedRecipe,
  timers,
  nowMs,
  onSelectRecipe,
  onIncrementFromRecipe,
  onEditRecipe,
  onNewRecipe,
  onStartTimer,
  onPauseTimer,
  onResetTimer,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [printPreviewRecipe, setPrintPreviewRecipe] = useState<RecipeItem | null>(null);

  const handlePrintRecipe = (recipe: RecipeItem) => {
    if (focusedRecipe?.id !== recipe.id) {
      flushSync(() => {
        onSelectRecipe(recipe);
      });
    }
    const openedNative = tryNativePrint();
    if (!openedNative) {
      setPrintPreviewRecipe(recipe);
    }
  };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(recipes.map((r) => r.category)));
    return ['Todas', ...unique];
  }, [recipes]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'Todas') return recipes;
    return recipes.filter((r) => r.category === selectedCategory);
  }, [recipes, selectedCategory]);

  if (focusedRecipe) {
    return (
      <>
        <RecipeFocusScreen
          recipe={focusedRecipe}
          isManagerMode={isManagerMode}
          viewMode={viewMode}
          timers={timers}
          nowMs={nowMs}
          onBack={() => onSelectRecipe(null)}
          onCompleteBatch={() => onIncrementFromRecipe(focusedRecipe.id)}
          onEdit={() => onEditRecipe(focusedRecipe)}
          onPrint={() => handlePrintRecipe(focusedRecipe)}
          onStartTimer={onStartTimer}
          onPauseTimer={onPauseTimer}
          onResetTimer={onResetTimer}
        />
        {printPreviewRecipe && (
          <PrintPreviewModal
            recipe={printPreviewRecipe}
            onClose={() => setPrintPreviewRecipe(null)}
          />
        )}
      </>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-1 p-1 bg-[#E5E7EB] rounded-xl overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[42px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#111827] text-white shadow-sm'
                  : 'text-[#374151] hover:text-[#111827]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {isManagerMode && (
          <button
            type="button"
            onClick={onNewRecipe}
            className="min-h-[42px] px-3.5 py-1.5 rounded-xl bg-[#111827] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-[#1F2937] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>Nueva ficha</span>
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D8DEE6] rounded-2xl p-6 text-center">
          <h2 className="text-lg font-extrabold text-[#111827]">No hay fichas todavía</h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            Crea la primera ficha paso a paso desde el Modo Encargado.
          </p>
        </div>
      ) : viewMode === 'veteran' ? (
        /* VETERAN COMPACT RECIPES LIST */
        <div className="bg-white border border-[#D8DEE6] rounded-xl divide-y divide-[#E5E7EB] overflow-hidden">
          {filtered.map((recipe) => (
            <div
              key={recipe.id}
              className="px-3.5 py-3 sm:px-4 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-xs font-medium text-[#4B5563]">
                  <span>{recipe.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono tabular-nums">
                    {recipe.ingredients.length} ingr. · {recipe.steps.length} pasos · {recipe.shelfLifeDays}d
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectRecipe(recipe)}
                  className="mt-0.5 text-left text-base font-extrabold text-[#111827] leading-snug hover:underline underline-offset-4 active:opacity-75"
                >
                  {recipe.name}
                </button>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handlePrintRecipe(recipe)}
                  aria-label={`Imprimir ficha de ${recipe.name}`}
                  className="min-w-[42px] min-h-[42px] rounded-lg border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97]"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectRecipe(recipe)}
                  className="min-h-[42px] px-3.5 rounded-lg bg-[#111827] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-[#1F2937] active:scale-[0.97] whitespace-nowrap"
                >
                  <span>Ficha</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                {isManagerMode && (
                  <button
                    type="button"
                    onClick={() => onEditRecipe(recipe)}
                    aria-label={`Editar ${recipe.name}`}
                    className="min-w-[42px] min-h-[42px] rounded-lg border border-[#D8DEE6] bg-[#F9FAFB] text-[#111827] flex items-center justify-center hover:bg-[#EEF2F6]"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* GUIDED RECIPE CARDS */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white border border-[#D8DEE6] rounded-2xl p-4 flex flex-col justify-between gap-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#4B5563]">
                  <span className="truncate">{recipe.category}</span>
                  <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                    {recipe.steps.length} pasos · {recipe.shelfLifeDays}d
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectRecipe(recipe)}
                  className="mt-1.5 text-left text-lg font-extrabold text-[#111827] leading-snug hover:underline underline-offset-4 active:opacity-75"
                >
                  {recipe.name}
                </button>
                <p className="mt-1 text-xs sm:text-sm text-[#4B5563]">
                  {recipe.ingredients.length} ingredientes · Unidad: {recipe.unit}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectRecipe(recipe)}
                  className="flex-1 min-h-[48px] px-4 rounded-xl bg-[#111827] text-white text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 hover:bg-[#1F2937] active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <span>Abrir guía</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                {isManagerMode && (
                  <button
                    type="button"
                    onClick={() => onEditRecipe(recipe)}
                    aria-label={`Editar ${recipe.name}`}
                    className="min-w-[48px] min-h-[48px] rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-[#111827] flex items-center justify-center hover:bg-[#EEF2F6] active:scale-[0.98]"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

interface RecipeFocusScreenProps {
  recipe: RecipeItem;
  isManagerMode: boolean;
  viewMode: ViewMode;
  timers: KitchenTimer[];
  nowMs: number;
  onBack: () => void;
  onCompleteBatch: () => void;
  onEdit: () => void;
  onPrint: () => void;
  onStartTimer: (params: {
    id: string;
    recipeId: string;
    recipeName: string;
    stepIndex: number;
    minutes: number;
  }) => void;
  onPauseTimer: (id: string) => void;
  onResetTimer: (id: string) => void;
}

const RecipeFocusScreen: React.FC<RecipeFocusScreenProps> = ({
  recipe,
  isManagerMode,
  viewMode,
  timers,
  nowMs,
  onBack,
  onCompleteBatch,
  onEdit,
  onPrint,
  onStartTimer,
  onPauseTimer,
  onResetTimer,
}) => {
  const [mode, setMode] = useState<'sheet' | 'ingredients' | 'steps'>(
    viewMode === 'veteran' ? 'sheet' : 'ingredients'
  );
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setMode(viewMode === 'veteran' ? 'sheet' : 'ingredients');
  }, [viewMode]);

  const toggleIngredient = (id: string) => {
    setCheckedIngredients((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentStep = recipe.steps[stepIndex];
  const totalSteps = recipe.steps.length;
  const isLastStep = stepIndex >= totalSteps - 1;

  const getStepTimer = (stepId: string, minutes?: number) => {
    const id = `${recipe.id}__${stepId}`;
    const existing = timers.find((t) => t.id === id);
    const defaultSecs = (minutes ?? 0) * 60;
    if (!existing) {
      return {
        id,
        secondsLeft: defaultSecs,
        isRunning: false,
        isDone: false,
      };
    }
    return {
      id,
      secondsLeft: getTimerRemainingSeconds(existing, nowMs),
      isRunning: existing.status === 'running',
      isDone: existing.status === 'finished',
    };
  };

  const currentStepTimer = currentStep
    ? getStepTimer(currentStep.id, currentStep.timerMinutes)
    : null;

  return (
    <section className="space-y-4 print:space-y-0">
      {/* Screen-only Interactive View */}
      <div className="space-y-4 print:hidden">
      {/* Top Focus Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#D8DEE6] bg-white text-[#111827] text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#F4F5F7] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Volver</span>
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 p-1 bg-[#E5E7EB] rounded-xl">
            {viewMode === 'veteran' && (
              <button
                type="button"
                onClick={() => setMode('sheet')}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  mode === 'sheet' ? 'bg-[#111827] text-white' : 'text-[#374151]'
                }`}
              >
                Ficha completa
              </button>
            )}
            <button
              type="button"
              onClick={() => setMode('ingredients')}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                mode === 'ingredients' ? 'bg-[#111827] text-white' : 'text-[#374151]'
              }`}
            >
              <ListChecks className="w-4 h-4 shrink-0" />
              <span>Ingredientes</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('steps')}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                mode === 'steps' ? 'bg-[#111827] text-white' : 'text-[#374151]'
              }`}
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>Paso a paso</span>
            </button>
          </div>

          {viewMode === 'veteran' && (
            <button
              type="button"
              onClick={onPrint}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8DEE6] bg-white text-[#111827] text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#F4F5F7] active:scale-[0.98] whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Imprimir ficha</span>
            </button>
          )}

          {isManagerMode && (
            <button
              type="button"
              onClick={onEdit}
              aria-label="Editar ficha"
              className="min-w-[44px] min-h-[44px] rounded-xl border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.98]"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Title Header */}
      <div className="bg-white border border-[#D8DEE6] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="text-xs sm:text-sm font-medium text-[#4B5563]">
            <span>{recipe.category}</span>
            <span aria-hidden="true"> · </span>
            <span>Unidad: {recipe.unit}</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono tabular-nums">Caduca en {recipe.shelfLifeDays} días</span>
          </div>
          <h1 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#111827]">
            {recipe.name}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            onCompleteBatch();
            onBack();
          }}
          className="min-h-[48px] px-4 rounded-xl bg-[#15803D] text-white text-sm font-extrabold flex items-center justify-center gap-1.5 hover:bg-[#166534] active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>Registrar +1 {recipe.unit}</span>
        </button>
      </div>

      {/* Mode 0 (Veteran): Glanceable One-Page Technical Sheet */}
      {mode === 'sheet' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 bg-white border border-[#D8DEE6] rounded-2xl p-4 sm:p-5">
            <h2 className="text-base font-extrabold text-[#111827] pb-2.5 border-b border-[#E5E7EB]">
              Ingredientes ({recipe.ingredients.length})
            </h2>
            <div className="divide-y divide-[#F3F4F6] mt-1">
              {recipe.ingredients.map((ing) => (
                <div
                  key={ing.id}
                  className="py-2.5 flex items-baseline justify-between gap-3 text-sm sm:text-base"
                >
                  <span className="font-semibold text-[#111827]">{ing.name}</span>
                  <span className="font-mono tabular-nums font-extrabold text-[#111827] whitespace-nowrap shrink-0">
                    {ing.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#D8DEE6] rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#E5E7EB]">
              <h2 className="text-base font-extrabold text-[#111827]">
                Elaboración ({recipe.steps.length} pasos)
              </h2>
            </div>

            <ol className="space-y-3">
              {recipe.steps.map((step, idx) => {
                const st = getStepTimer(step.id, step.timerMinutes);
                return (
                  <li
                    key={step.id}
                    className="flex items-start justify-between gap-3 pb-3 border-b border-[#F3F4F6] last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="font-mono tabular-nums text-sm font-extrabold text-[#4B5563] mt-0.5 shrink-0">
                        {idx + 1}.
                      </span>
                      <p className="text-sm sm:text-base font-semibold text-[#111827] leading-snug">
                        {step.instruction}
                      </p>
                    </div>

                    {typeof step.timerMinutes === 'number' && step.timerMinutes > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (st.isRunning) {
                            onPauseTimer(st.id);
                          } else {
                            onStartTimer({
                              id: st.id,
                              recipeId: recipe.id,
                              recipeName: recipe.name,
                              stepIndex: idx,
                              minutes: step.timerMinutes!,
                            });
                          }
                        }}
                        className={`min-h-[38px] px-2.5 rounded-lg border font-mono tabular-nums text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 ${
                          st.isDone
                            ? 'bg-[#DC2626] border-[#DC2626] text-white'
                            : st.isRunning
                              ? 'bg-[#111827] border-[#111827] text-white'
                              : 'bg-[#F9FAFB] border-[#D8DEE6] text-[#111827] hover:bg-[#EEF2F6]'
                        }`}
                      >
                        <Timer className="w-3.5 h-3.5" />
                        <span>
                          {st.isDone
                            ? '00:00'
                            : st.isRunning
                              ? formatCountdown(st.secondsLeft)
                              : `${step.timerMinutes} min`}
                        </span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}

      {/* Mode 1: Guided Ingredients Checklist */}
      {mode === 'ingredients' && (
        <div className="bg-white border border-[#D8DEE6] rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-[#111827]">
              Toca cada ingrediente al pesarlo
            </h2>
            <span className="font-mono tabular-nums text-sm font-bold text-[#4B5563]">
              {Object.values(checkedIngredients).filter(Boolean).length} / {recipe.ingredients.length}
            </span>
          </div>

          <div className="divide-y divide-[#E5E7EB]">
            {recipe.ingredients.map((ing) => {
              const checked = !!checkedIngredients[ing.id];
              return (
                <button
                  key={ing.id}
                  type="button"
                  onClick={() => toggleIngredient(ing.id)}
                  className={`w-full min-h-[54px] py-2.5 px-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors active:scale-[0.99] ${
                    checked ? 'bg-[#F0FDF4]' : 'hover:bg-[#F9FAFB]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {checked ? (
                      <CheckSquare className="w-6 h-6 text-[#15803D] shrink-0" />
                    ) : (
                      <Square className="w-6 h-6 text-[#9CA3AF] shrink-0" />
                    )}
                    <span
                      className={`text-base sm:text-lg font-bold leading-snug ${
                        checked ? 'line-through text-[#6B7280]' : 'text-[#111827]'
                      }`}
                    >
                      {ing.name}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums text-base sm:text-lg font-extrabold text-[#111827] whitespace-nowrap shrink-0">
                    {ing.amount}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setStepIndex(0);
              setMode('steps');
            }}
            className="w-full min-h-[56px] rounded-xl bg-[#111827] text-white text-base sm:text-lg font-extrabold flex items-center justify-center gap-2 hover:bg-[#1F2937] active:scale-[0.98] transition-all"
          >
            <span>Empezar paso a paso</span>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </div>
      )}

      {/* Mode 2: Guided Single-Step View */}
      {mode === 'steps' && totalSteps > 0 && currentStep && (
        <div className="bg-white border border-[#D8DEE6] rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono tabular-nums text-sm sm:text-base font-extrabold text-[#111827]">
              Paso {stepIndex + 1} de {totalSteps}
            </span>
            <div className="flex items-center gap-1.5">
              {recipe.steps.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Ir al paso ${idx + 1}`}
                  onClick={() => setStepIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === stepIndex
                      ? 'w-7 bg-[#111827]'
                      : idx < stepIndex
                        ? 'w-2.5 bg-[#15803D]'
                        : 'w-2.5 bg-[#D1D5DB]'
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="text-xl sm:text-2xl font-bold text-[#111827] leading-relaxed min-h-[84px]">
            {currentStep.instruction}
          </p>

          {/* Background-persistent Built-in Timer */}
          {typeof currentStep.timerMinutes === 'number' &&
            currentStep.timerMinutes > 0 &&
            currentStepTimer && (
              <div
                className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                  currentStepTimer.isDone
                    ? 'bg-[#FEF2F2] border-[#DC2626]'
                    : 'bg-[#F9FAFB] border-[#D8DEE6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Timer
                    className={`w-6 h-6 shrink-0 ${
                      currentStepTimer.isDone ? 'text-[#DC2626]' : 'text-[#111827]'
                    }`}
                  />
                  <div>
                    <div className="text-xs font-bold text-[#4B5563]">
                      {currentStepTimer.isDone
                        ? 'TIEMPO CUMPLIDO'
                        : `Temporizador (${currentStep.timerMinutes} min · sigue en segundo plano)`}
                    </div>
                    <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#111827]">
                      {formatCountdown(currentStepTimer.secondsLeft)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (currentStepTimer.isRunning) {
                        onPauseTimer(currentStepTimer.id);
                      } else {
                        onStartTimer({
                          id: currentStepTimer.id,
                          recipeId: recipe.id,
                          recipeName: recipe.name,
                          stepIndex,
                          minutes: currentStep.timerMinutes!,
                        });
                      }
                    }}
                    className="min-h-[48px] px-5 rounded-xl bg-[#111827] text-white text-sm font-extrabold flex items-center gap-2 hover:bg-[#1F2937] active:scale-[0.98]"
                  >
                    {currentStepTimer.isRunning ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                    <span>
                      {currentStepTimer.isRunning
                        ? 'Pausar'
                        : currentStepTimer.isDone
                          ? 'Repetir'
                          : 'Iniciar'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onResetTimer(currentStepTimer.id)}
                    aria-label="Reiniciar temporizador"
                    className="min-w-[48px] min-h-[48px] rounded-xl border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.98]"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

          {/* Navigation Controls */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="min-h-[56px] rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-[#111827] text-base font-extrabold flex items-center justify-center gap-2 hover:bg-[#EEF2F6] disabled:opacity-35 active:scale-[0.98] transition-all"
            >
              <ArrowLeft className="w-5 h-5 shrink-0" />
              <span>Anterior</span>
            </button>

            {isLastStep ? (
              <button
                type="button"
                onClick={() => {
                  onCompleteBatch();
                  onBack();
                }}
                className="min-h-[56px] rounded-xl bg-[#15803D] text-white text-base font-extrabold flex items-center justify-center gap-2 hover:bg-[#166534] active:scale-[0.98] transition-all"
              >
                <Check className="w-5 h-5 shrink-0" />
                <span>Terminar (+1)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.min(totalSteps - 1, i + 1))}
                className="min-h-[56px] rounded-xl bg-[#111827] text-white text-base font-extrabold flex items-center justify-center gap-2 hover:bg-[#1F2937] active:scale-[0.98] transition-all"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            )}
          </div>
        </div>
      )}
      </div>

      {/* Print-Only Full Technical Sheet Layout */}
      <div className="hidden print:block">
        <PrintableRecipeContent recipe={recipe} />
      </div>
    </section>
  );
};
