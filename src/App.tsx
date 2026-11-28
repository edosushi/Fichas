import { useMemo, useState } from 'react';
import { Eye, LayoutGrid, Rows3, Undo2, X } from 'lucide-react';
import { ActiveTimersBar } from './components/ActiveTimersBar';
import { BottomNav } from './components/BottomNav';
import { ExpiryView } from './components/ExpiryView';
import {
  RecipeEditorModal,
  SettingsModal,
  StockEditorModal,
} from './components/ManagerModals';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PinModal } from './components/PinModal';
import { ProductionView } from './components/ProductionView';
import { RecipesView } from './components/RecipesView';
import { StockView } from './components/StockView';
import { TopBar } from './components/TopBar';
import { useKitchenStore } from './hooks/useKitchenStore';
import { useKitchenTimers } from './hooks/useKitchenTimers';
import { RecipeItem, StockItem, TabKey, ViewMode } from './types/kitchen';
import { formatTodayHeader, getExpiryUrgency } from './utils/dates';

const TAB_TITLES: Record<TabKey, string> = {
  production: 'Producción del turno',
  recipes: 'Fichas técnicas',
  expiry: 'Control de caducidades',
  stock: 'Stock y faltantes',
};

export default function App() {
  const {
    state,
    feedback,
    dismissFeedback,
    undoLastAction,
    incrementProduction,
    decrementProduction,
    markProductionDone,
    addManualLot,
    retireLot,
    cycleStockStatus,
    setDailyTarget,
    saveRecipe,
    deleteRecipe,
    saveStockItem,
    deleteStockItem,
    resetShift,
    updateSettings,
    importState,
    restoreDefaults,
  } = useKitchenStore();

  const {
    timers,
    nowMs,
    startOrResumeTimer,
    pauseTimer,
    resetTimer,
    dismissTimer,
    stopAllFinished,
  } = useKitchenTimers();

  const [activeTab, setActiveTab] = useState<TabKey>('production');
  const [focusedRecipe, setFocusedRecipe] = useState<RecipeItem | null>(null);

  const [isManagerMode, setIsManagerMode] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const [editingRecipe, setEditingRecipe] = useState<RecipeItem | null | undefined>(undefined);
  const [editingStock, setEditingStock] = useState<StockItem | null | undefined>(undefined);

  const viewMode: ViewMode = state.settings.viewMode ?? 'guided';

  const pendingCount = useMemo(() => {
    return state.recipes
      .filter((r) => r.activeInShift)
      .filter((r) => {
        const entry = state.production[r.id];
        const done = entry?.done ?? 0;
        const target = entry?.target ?? r.dailyTarget;
        return done < target;
      }).length;
  }, [state.recipes, state.production]);

  const urgentExpiryCount = useMemo(() => {
    return state.lots
      .filter((l) => l.status === 'activo')
      .filter((l) => {
        const urg = getExpiryUrgency(l.expiresAt);
        return urg === 'expired' || urg === 'today';
      }).length;
  }, [state.lots]);

  const missingStockCount = useMemo(() => {
    return state.stock.filter((s) => s.status === 'falta').length;
  }, [state.stock]);

  const handleOpenRecipeFromProduction = (recipe: RecipeItem) => {
    setFocusedRecipe(recipe);
    setActiveTab('recipes');
  };

  const handleOpenRecipeById = (recipeId: string) => {
    const found = state.recipes.find((r) => r.id === recipeId);
    if (found) {
      setFocusedRecipe(found);
      setActiveTab('recipes');
    }
  };

  const handleSelectTab = (tab: TabKey) => {
    setActiveTab(tab);
    if (tab !== 'recipes') {
      setFocusedRecipe(null);
    }
  };

  const activeFocusedRecipe = useMemo(() => {
    if (!focusedRecipe) return null;
    return state.recipes.find((r) => r.id === focusedRecipe.id) ?? null;
  }, [focusedRecipe, state.recipes]);

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#111827] pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:pb-[calc(5.5rem+env(safe-area-inset-bottom))] print:bg-white print:pb-0 print:min-h-0">
      <div className="print:hidden">
        <TopBar
          kitchenName={state.settings.kitchenName}
          pendingCount={pendingCount}
          urgentExpiryCount={urgentExpiryCount}
          missingStockCount={missingStockCount}
          isManagerMode={isManagerMode}
          onOpenPin={() => setShowPinModal(true)}
          onLockManager={() => setIsManagerMode(false)}
          onOpenSettings={() => setShowSettingsModal(true)}
        />
      </div>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-5 space-y-4 print:p-0 print:max-w-none print:space-y-0">
        {/* Global View Mode Switcher + Mobile Summary */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[#E5E7EB] print:hidden">
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-extrabold text-[#111827] leading-tight">
              {TAB_TITLES[activeTab]}
            </h1>
            <div className="md:hidden mt-0.5 text-xs font-medium text-[#4B5563] tabular-nums flex flex-wrap items-center gap-x-2">
              <span>{formatTodayHeader()}</span>
              <span aria-hidden="true">·</span>
              <span>{pendingCount === 0 ? 'Al día' : `${pendingCount} pend.`}</span>
              {urgentExpiryCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#DC2626] font-bold">{urgentExpiryCount} caducan hoy</span>
                </>
              )}
              {missingStockCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#B45309] font-bold">{missingStockCount} faltan</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#E5E7EB] rounded-xl shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 pl-2 pr-1 text-xs font-semibold text-[#4B5563]">
              <Eye className="w-3.5 h-3.5" />
              Vista:
            </span>
            <button
              type="button"
              onClick={() => updateSettings({ viewMode: 'guided' })}
              className={`min-h-[38px] px-3 py-1 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                viewMode === 'guided'
                  ? 'bg-white text-[#111827] shadow-sm'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
              <span>Guiado</span>
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ viewMode: 'veteran' })}
              className={`min-h-[38px] px-3 py-1 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                viewMode === 'veteran'
                  ? 'bg-[#111827] text-white shadow-sm'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <Rows3 className="w-3.5 h-3.5 shrink-0" />
              <span>Veterano</span>
            </button>
          </div>
        </div>

        {/* Persistent Background Timers & Kitchen Alarms */}
        <div className="print:hidden">
          <ActiveTimersBar
            timers={timers}
            nowMs={nowMs}
            onOpenRecipe={handleOpenRecipeById}
            onPause={pauseTimer}
            onResume={(t) =>
              startOrResumeTimer({
                id: t.id,
                recipeId: t.recipeId,
                recipeName: t.recipeName,
                stepIndex: t.stepIndex,
                minutes: t.durationSeconds / 60,
              })
            }
            onDismiss={dismissTimer}
            onStopAllFinished={stopAllFinished}
          />
        </div>

        {activeTab === 'production' && (
          <ProductionView
            recipes={state.recipes}
            production={state.production}
            isManagerMode={isManagerMode}
            viewMode={viewMode}
            onIncrement={incrementProduction}
            onDecrement={decrementProduction}
            onMarkDone={markProductionDone}
            onOpenRecipe={handleOpenRecipeFromProduction}
            onAdjustTarget={setDailyTarget}
            onEditRecipe={(r) => setEditingRecipe(r)}
            onNewRecipe={() => setEditingRecipe(null)}
            onResetShift={resetShift}
          />
        )}

        {activeTab === 'recipes' && (
          <RecipesView
            recipes={state.recipes}
            isManagerMode={isManagerMode}
            viewMode={viewMode}
            focusedRecipe={activeFocusedRecipe}
            timers={timers}
            nowMs={nowMs}
            onSelectRecipe={setFocusedRecipe}
            onIncrementFromRecipe={incrementProduction}
            onEditRecipe={(r) => setEditingRecipe(r)}
            onNewRecipe={() => setEditingRecipe(null)}
            onStartTimer={startOrResumeTimer}
            onPauseTimer={pauseTimer}
            onResetTimer={resetTimer}
          />
        )}

        {activeTab === 'expiry' && (
          <ExpiryView
            lots={state.lots}
            recipes={state.recipes}
            viewMode={viewMode}
            onRetireLot={retireLot}
            onAddManualLot={addManualLot}
            onOpenRecipeById={handleOpenRecipeById}
          />
        )}

        {activeTab === 'stock' && (
          <StockView
            stock={state.stock}
            isManagerMode={isManagerMode}
            viewMode={viewMode}
            onCycleStatus={cycleStockStatus}
            onEditStock={(item) => setEditingStock(item)}
            onNewStock={() => setEditingStock(null)}
          />
        )}
      </main>

      {/* Action Feedback Toast with Instant Undo */}
      {feedback && (
        <div className="fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] sm:bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md print:hidden">
          <div className="rounded-2xl bg-[#111827] text-white px-4 py-2.5 shadow-lg flex items-center justify-between gap-3">
            <span className="text-xs sm:text-sm font-bold truncate">{feedback.message}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              {feedback.lotId && (
                <button
                  type="button"
                  onClick={undoLastAction}
                  className="min-h-[38px] px-3 rounded-xl bg-[#374151] text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#4B5563] active:scale-[0.97]"
                >
                  <Undo2 className="w-4 h-4" />
                  <span>Deshacer</span>
                </button>
              )}
              <button
                type="button"
                onClick={dismissFeedback}
                aria-label="Cerrar aviso"
                className="min-w-[38px] min-h-[38px] rounded-xl text-[#D1D5DB] hover:text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="print:hidden">
        <OfflineIndicator />

        <BottomNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          pendingCount={pendingCount}
          urgentExpiryCount={urgentExpiryCount}
          missingStockCount={missingStockCount}
        />
      </div>

      {showPinModal && (
        <PinModal
          expectedPin={state.settings.managerPin}
          onSuccess={() => {
            setIsManagerMode(true);
            setShowPinModal(false);
          }}
          onClose={() => setShowPinModal(false)}
        />
      )}

      {editingRecipe !== undefined && (
        <RecipeEditorModal
          initialRecipe={editingRecipe}
          onSave={saveRecipe}
          onDelete={deleteRecipe}
          onClose={() => setEditingRecipe(undefined)}
        />
      )}

      {editingStock !== undefined && (
        <StockEditorModal
          initialItem={editingStock}
          onSave={saveStockItem}
          onDelete={deleteStockItem}
          onClose={() => setEditingStock(undefined)}
        />
      )}

      {showSettingsModal && (
        <SettingsModal
          settings={state.settings}
          fullState={state}
          onUpdateSettings={updateSettings}
          onResetShift={resetShift}
          onImportState={importState}
          onRestoreDefaults={restoreDefaults}
          onClose={() => setShowSettingsModal(false)}
        />
      )}
    </div>
  );
}
