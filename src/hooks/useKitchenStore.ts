import { useCallback, useEffect, useState } from 'react';
import {
  CATALOG_RECIPES,
  CURRENT_CATALOG_REV,
  DEPRECATED_RECIPE_IDS,
  REFRESH_CATALOG_RECIPE_IDS,
  createSeedKitchenState,
} from '../data/seedKitchenData';
import {
  BatchLot,
  KitchenSettings,
  KitchenState,
  RecipeItem,
  StockItem,
  StockStatus,
} from '../types/kitchen';
import { addDaysToDateKey } from '../utils/dates';

const STORAGE_KEY = 'mise_cocina_state_v2';
const CATALOG_REV_KEY = 'mise_cocina_catalog_rev';

function loadInitialState(): KitchenState {
  try {
    localStorage.removeItem('mise_cocina_state_v1');
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(CATALOG_REV_KEY, CURRENT_CATALOG_REV);
      return createSeedKitchenState();
    }
    const parsed = JSON.parse(raw) as Partial<KitchenState>;
    if (
      !parsed ||
      !Array.isArray(parsed.recipes) ||
      !parsed.production ||
      !Array.isArray(parsed.lots) ||
      !Array.isArray(parsed.stock) ||
      !parsed.settings
    ) {
      localStorage.setItem(CATALOG_REV_KEY, CURRENT_CATALOG_REV);
      return createSeedKitchenState();
    }

    const savedRev = localStorage.getItem(CATALOG_REV_KEY);
    if (savedRev !== CURRENT_CATALOG_REV) {
      const catalogById = new Map(CATALOG_RECIPES.map((r) => [r.id, r]));
      const cleanedRecipes = parsed.recipes
        .filter((r) => !DEPRECATED_RECIPE_IDS.has(r.id))
        .map((r) => {
          if (REFRESH_CATALOG_RECIPE_IDS.has(r.id)) {
            const latest = catalogById.get(r.id);
            if (latest) {
              return {
                ...latest,
                dailyTarget: r.dailyTarget,
                activeInShift: r.activeInShift,
              };
            }
          }
          return r;
        });

      const existingIds = new Set(cleanedRecipes.map((r) => r.id));
      const newRecipes = CATALOG_RECIPES.filter((r) => !existingIds.has(r.id));
      const mergedProduction = { ...parsed.production };
      for (const depId of DEPRECATED_RECIPE_IDS) {
        delete mergedProduction[depId];
      }
      const nowIso = new Date().toISOString();
      for (const r of newRecipes) {
        mergedProduction[r.id] = {
          recipeId: r.id,
          done: 0,
          target: r.dailyTarget,
          updatedAt: nowIso,
        };
      }
      localStorage.setItem(CATALOG_REV_KEY, CURRENT_CATALOG_REV);
      return {
        ...(parsed as KitchenState),
        recipes: [...cleanedRecipes, ...newRecipes],
        production: mergedProduction,
      };
    }

    return parsed as KitchenState;
  } catch {
    return createSeedKitchenState();
  }
}

export interface ActionFeedback {
  id: string;
  message: string;
  lotId?: string;
  recipeId?: string;
  previousDone?: number;
}

export function useKitchenStore() {
  const [state, setState] = useState<KitchenState>(loadInitialState);
  const [feedback, setFeedback] = useState<ActionFeedback | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [state]);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => {
      setFeedback(null);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const dismissFeedback = useCallback(() => {
    setFeedback(null);
  }, []);

  const incrementProduction = useCallback((recipeId: string) => {
    const now = new Date();
    const lotId = `lot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    let toastMessage = '';
    let prevDone = 0;

    setState((prev) => {
      const recipe = prev.recipes.find((r) => r.id === recipeId);
      if (!recipe) return prev;
      const currentEntry = prev.production[recipeId] ?? {
        recipeId,
        done: 0,
        target: recipe.dailyTarget,
        updatedAt: now.toISOString(),
      };
      prevDone = currentEntry.done;
      const nextDone = currentEntry.done + 1;
      const expiresAt = addDaysToDateKey(now, recipe.shelfLifeDays);

      const newLot: BatchLot = {
        id: lotId,
        recipeId: recipe.id,
        recipeName: recipe.name,
        unitLabel: recipe.unit,
        producedAt: now.toISOString(),
        expiresAt,
        status: 'activo',
      };

      const [, month, day] = expiresAt.split('-');
      toastMessage = `+1 ${recipe.name} · Caduca ${day}/${month}`;

      return {
        ...prev,
        production: {
          ...prev.production,
          [recipeId]: {
            ...currentEntry,
            done: nextDone,
            updatedAt: now.toISOString(),
          },
        },
        lots: [newLot, ...prev.lots],
      };
    });

    if (toastMessage) {
      setFeedback({
        id: lotId,
        message: toastMessage,
        lotId,
        recipeId,
        previousDone: prevDone,
      });
    }
  }, []);

  const decrementProduction = useCallback((recipeId: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const recipe = prev.recipes.find((r) => r.id === recipeId);
      if (!recipe) return prev;
      const currentEntry = prev.production[recipeId] ?? {
        recipeId,
        done: 0,
        target: recipe.dailyTarget,
        updatedAt: now,
      };
      if (currentEntry.done <= 0) return prev;
      return {
        ...prev,
        production: {
          ...prev.production,
          [recipeId]: {
            ...currentEntry,
            done: currentEntry.done - 1,
            updatedAt: now,
          },
        },
      };
    });
  }, []);

  const markProductionDone = useCallback((recipeId: string) => {
    const now = new Date();
    const lotId = `lot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    let toastMessage = '';
    let prevDone = 0;

    setState((prev) => {
      const recipe = prev.recipes.find((r) => r.id === recipeId);
      if (!recipe) return prev;
      const currentEntry = prev.production[recipeId] ?? {
        recipeId,
        done: 0,
        target: recipe.dailyTarget,
        updatedAt: now.toISOString(),
      };
      prevDone = currentEntry.done;
      const nextDone = Math.max(currentEntry.target, currentEntry.done);
      const expiresAt = addDaysToDateKey(now, recipe.shelfLifeDays);

      const newLot: BatchLot = {
        id: lotId,
        recipeId: recipe.id,
        recipeName: recipe.name,
        unitLabel: recipe.unit,
        producedAt: now.toISOString(),
        expiresAt,
        status: 'activo',
      };

      const [, month, day] = expiresAt.split('-');
      toastMessage = `${recipe.name} listo · Caduca ${day}/${month}`;

      return {
        ...prev,
        production: {
          ...prev.production,
          [recipeId]: {
            ...currentEntry,
            done: nextDone,
            updatedAt: now.toISOString(),
          },
        },
        lots: [newLot, ...prev.lots],
      };
    });

    if (toastMessage) {
      setFeedback({
        id: lotId,
        message: toastMessage,
        lotId,
        recipeId,
        previousDone: prevDone,
      });
    }
  }, []);

  const undoLastAction = useCallback(() => {
    if (!feedback) return;
    const { lotId, recipeId, previousDone } = feedback;
    setState((prev) => {
      const nextLots = lotId ? prev.lots.filter((l) => l.id !== lotId) : prev.lots;
      if (!recipeId || previousDone === undefined) {
        return { ...prev, lots: nextLots };
      }
      const entry = prev.production[recipeId];
      if (!entry) return { ...prev, lots: nextLots };
      return {
        ...prev,
        lots: nextLots,
        production: {
          ...prev.production,
          [recipeId]: {
            ...entry,
            done: previousDone,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
    setFeedback(null);
  }, [feedback]);

  const addManualLot = useCallback((recipeId: string) => {
    const now = new Date();
    const lotId = `lot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    let toastMessage = '';

    setState((prev) => {
      const recipe = prev.recipes.find((r) => r.id === recipeId);
      if (!recipe) return prev;
      const expiresAt = addDaysToDateKey(now, recipe.shelfLifeDays);
      const newLot: BatchLot = {
        id: lotId,
        recipeId: recipe.id,
        recipeName: recipe.name,
        unitLabel: recipe.unit,
        producedAt: now.toISOString(),
        expiresAt,
        status: 'activo',
      };
      const [, month, day] = expiresAt.split('-');
      toastMessage = `Lote registrado · Caduca ${day}/${month}`;
      return {
        ...prev,
        lots: [newLot, ...prev.lots],
      };
    });

    if (toastMessage) {
      setFeedback({ id: lotId, message: toastMessage, lotId });
    }
  }, []);

  const retireLot = useCallback((lotId: string) => {
    setState((prev) => ({
      ...prev,
      lots: prev.lots.map((l) => (l.id === lotId ? { ...l, status: 'retirado' } : l)),
    }));
  }, []);

  const cycleStockStatus = useCallback((stockId: string) => {
    const order: StockStatus[] = ['ok', 'poco', 'falta'];
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      stock: prev.stock.map((item) => {
        if (item.id !== stockId) return item;
        const nextStatus = order[(order.indexOf(item.status) + 1) % order.length];
        return { ...item, status: nextStatus, updatedAt: now };
      }),
    }));
  }, []);

  // Manager operations
  const setDailyTarget = useCallback((recipeId: string, delta: number) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const recipe = prev.recipes.find((r) => r.id === recipeId);
      if (!recipe) return prev;
      const current = prev.production[recipeId] ?? {
        recipeId,
        done: 0,
        target: recipe.dailyTarget,
        updatedAt: now,
      };
      const nextTarget = Math.max(1, current.target + delta);
      return {
        ...prev,
        recipes: prev.recipes.map((r) =>
          r.id === recipeId ? { ...r, dailyTarget: nextTarget } : r
        ),
        production: {
          ...prev.production,
          [recipeId]: {
            ...current,
            target: nextTarget,
            updatedAt: now,
          },
        },
      };
    });
  }, []);

  const saveRecipe = useCallback((recipe: RecipeItem) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const exists = prev.recipes.some((r) => r.id === recipe.id);
      const nextRecipes = exists
        ? prev.recipes.map((r) => (r.id === recipe.id ? recipe : r))
        : [recipe, ...prev.recipes];
      const currentEntry = prev.production[recipe.id];
      return {
        ...prev,
        recipes: nextRecipes,
        production: {
          ...prev.production,
          [recipe.id]: currentEntry
            ? { ...currentEntry, target: recipe.dailyTarget, updatedAt: now }
            : { recipeId: recipe.id, done: 0, target: recipe.dailyTarget, updatedAt: now },
        },
      };
    });
  }, []);

  const deleteRecipe = useCallback((recipeId: string) => {
    setState((prev) => {
      const nextProd = { ...prev.production };
      delete nextProd[recipeId];
      return {
        ...prev,
        recipes: prev.recipes.filter((r) => r.id !== recipeId),
        production: nextProd,
      };
    });
  }, []);

  const saveStockItem = useCallback((item: StockItem) => {
    setState((prev) => {
      const exists = prev.stock.some((s) => s.id === item.id);
      return {
        ...prev,
        stock: exists
          ? prev.stock.map((s) => (s.id === item.id ? item : s))
          : [item, ...prev.stock],
      };
    });
  }, []);

  const deleteStockItem = useCallback((stockId: string) => {
    setState((prev) => ({
      ...prev,
      stock: prev.stock.filter((s) => s.id !== stockId),
    }));
  }, []);

  const resetShift = useCallback(() => {
    const now = new Date().toISOString();
    setState((prev) => {
      const nextProd: Record<string, { recipeId: string; done: number; target: number; updatedAt: string }> = {};
      for (const r of prev.recipes) {
        nextProd[r.id] = {
          recipeId: r.id,
          done: 0,
          target: r.dailyTarget,
          updatedAt: now,
        };
      }
      return {
        ...prev,
        production: nextProd,
        settings: {
          ...prev.settings,
          lastShiftResetAt: now,
        },
      };
    });
    setFeedback({ id: `shift-${Date.now()}`, message: 'Turno reiniciado a cero' });
  }, []);

  const updateSettings = useCallback((partial: Partial<KitchenSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...partial,
      },
    }));
  }, []);

  const importState = useCallback((rawJson: string): boolean => {
    try {
      const cleaned = rawJson.trim();
      if (!cleaned) return false;
      const parsed = JSON.parse(cleaned) as Partial<KitchenState>;
      if (
        !parsed ||
        !Array.isArray(parsed.recipes) ||
        !parsed.production ||
        typeof parsed.production !== 'object' ||
        !Array.isArray(parsed.lots) ||
        !Array.isArray(parsed.stock) ||
        !parsed.settings ||
        typeof parsed.settings !== 'object'
      ) {
        return false;
      }
      const normalized: KitchenState = {
        recipes: parsed.recipes,
        production: parsed.production,
        lots: parsed.lots,
        stock: parsed.stock,
        settings: {
          kitchenName: parsed.settings.kitchenName || 'Cocina Central',
          managerPin: parsed.settings.managerPin || '1234',
          lastShiftResetAt: parsed.settings.lastShiftResetAt || new Date().toISOString(),
          viewMode: parsed.settings.viewMode === 'veteran' ? 'veteran' : 'guided',
        },
      };
      localStorage.setItem(CATALOG_REV_KEY, CURRENT_CATALOG_REV);
      setState(normalized);
      setFeedback({ id: `imp-${Date.now()}`, message: 'Copia de seguridad restaurada' });
      return true;
    } catch {
      return false;
    }
  }, []);

  const restoreDefaults = useCallback(() => {
    setState(createSeedKitchenState());
    setFeedback({ id: `seed-${Date.now()}`, message: 'Todos los datos han sido vaciados' });
  }, []);

  return {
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
  };
}
