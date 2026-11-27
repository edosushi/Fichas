export type TabKey = 'production' | 'recipes' | 'expiry' | 'stock';

export type ViewMode = 'guided' | 'veteran';

export type StockStatus = 'ok' | 'poco' | 'falta';

export type LotStatus = 'activo' | 'retirado';

export type ExpiryUrgency = 'expired' | 'today' | 'soon' | 'ok';

export interface IngredientLine {
  id: string;
  name: string;
  amount: string;
}

export interface RecipeStep {
  id: string;
  instruction: string;
  timerMinutes?: number;
}

export interface RecipeItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  dailyTarget: number;
  shelfLifeDays: number;
  activeInShift: boolean;
  ingredients: IngredientLine[];
  steps: RecipeStep[];
}

export interface ProductionEntry {
  recipeId: string;
  done: number;
  target: number;
  updatedAt: string;
}

export interface BatchLot {
  id: string;
  recipeId: string;
  recipeName: string;
  unitLabel: string;
  producedAt: string; // ISO string
  expiresAt: string; // YYYY-MM-DD
  status: LotStatus;
}

export interface StockItem {
  id: string;
  name: string;
  category: string;
  status: StockStatus;
  updatedAt: string;
}

export interface KitchenSettings {
  kitchenName: string;
  managerPin: string;
  lastShiftResetAt: string;
  viewMode?: ViewMode;
}

export interface KitchenState {
  recipes: RecipeItem[];
  production: Record<string, ProductionEntry>;
  lots: BatchLot[];
  stock: StockItem[];
  settings: KitchenSettings;
}
