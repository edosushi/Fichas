import React, { useRef, useState } from 'react';
import {
  Check,
  ClipboardPaste,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Save,
  Share2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  IngredientLine,
  KitchenSettings,
  KitchenState,
  RecipeItem,
  RecipeStep,
  StockItem,
} from '../types/kitchen';

/* ============================================================================
 * 1. Recipe & Ficha Editor Modal (Manager Mode)
 * ========================================================================== */

interface RecipeEditorModalProps {
  initialRecipe: RecipeItem | null;
  onSave: (recipe: RecipeItem) => void;
  onDelete?: (recipeId: string) => void;
  onClose: () => void;
}

export const RecipeEditorModal: React.FC<RecipeEditorModalProps> = ({
  initialRecipe,
  onSave,
  onDelete,
  onClose,
}) => {
  const isNew = !initialRecipe;
  const [name, setName] = useState(initialRecipe?.name ?? '');
  const [category, setCategory] = useState(initialRecipe?.category ?? 'Bases');
  const [unit, setUnit] = useState(initialRecipe?.unit ?? 'Lotes');
  const [dailyTarget, setDailyTarget] = useState(initialRecipe?.dailyTarget ?? 2);
  const [shelfLifeDays, setShelfLifeDays] = useState(initialRecipe?.shelfLifeDays ?? 3);
  const [activeInShift, setActiveInShift] = useState(initialRecipe?.activeInShift ?? true);
  const [ingredients, setIngredients] = useState<IngredientLine[]>(
    initialRecipe?.ingredients.length
      ? initialRecipe.ingredients
      : [{ id: `ing-${Date.now()}`, name: '', amount: '' }]
  );
  const [steps, setSteps] = useState<RecipeStep[]>(
    initialRecipe?.steps.length
      ? initialRecipe.steps
      : [{ id: `st-${Date.now()}`, instruction: '' }]
  );
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Escribe el nombre de la elaboración.');
      return;
    }

    const cleanIngredients = ingredients
      .map((i) => ({ ...i, name: i.name.trim(), amount: i.amount.trim() }))
      .filter((i) => i.name.length > 0);

    const cleanSteps = steps
      .map((s) => ({
        ...s,
        instruction: s.instruction.trim(),
        timerMinutes:
          s.timerMinutes && s.timerMinutes > 0 ? Math.round(s.timerMinutes) : undefined,
      }))
      .filter((s) => s.instruction.length > 0);

    onSave({
      id: initialRecipe?.id ?? `rec-${Date.now()}`,
      name: name.trim(),
      category: category.trim() || 'General',
      unit: unit.trim() || 'Lotes',
      dailyTarget: Math.max(1, dailyTarget),
      shelfLifeDays: Math.max(0, shelfLifeDays),
      activeInShift,
      ingredients: cleanIngredients,
      steps:
        cleanSteps.length > 0
          ? cleanSteps
          : [{ id: `st-${Date.now()}`, instruction: 'Preparar según estándar de cocina.' }],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-5">
      <form
        onSubmit={handleSave}
        className="w-full max-w-3xl max-h-[92vh] bg-white rounded-2xl border border-[#D8DEE6] flex flex-col overflow-hidden shadow-xl"
      >
        <div className="p-4 sm:p-5 border-b border-[#D8DEE6] flex items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold text-[#111827]">
            {isNew ? 'Nueva elaboración y ficha' : `Editar: ${initialRecipe.name}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor"
            className="min-w-[48px] min-h-[48px] rounded-xl border border-[#D8DEE6] flex items-center justify-center text-[#4B5563] hover:bg-[#F4F5F7]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {formError && (
            <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-sm font-bold text-[#DC2626]">
              {formError}
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-[#374151] mb-1.5">
                Nombre de la elaboración
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Salsa Teriyaki"
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] text-base font-semibold text-[#111827] focus:outline-none focus:border-[#111827]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#374151] mb-1.5">
                Categoría / Partida
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Ej. Salsas, Bases, Verduras"
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] text-base font-semibold text-[#111827] focus:outline-none focus:border-[#111827]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#374151] mb-1.5">
                Unidad de medida
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Ej. Lotes, Cubetas, Kg"
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] text-base font-semibold text-[#111827] focus:outline-none focus:border-[#111827]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#374151] mb-1.5">
                Meta diaria por turno
              </label>
              <input
                type="number"
                min={1}
                max={999}
                value={dailyTarget}
                onChange={(e) => setDailyTarget(Number(e.target.value) || 1)}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] font-mono tabular-nums text-base font-bold text-[#111827] focus:outline-none focus:border-[#111827]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#374151] mb-1.5">
                Caducidad (días desde elaboración)
              </label>
              <input
                type="number"
                min={0}
                max={365}
                value={shelfLifeDays}
                onChange={(e) => setShelfLifeDays(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] font-mono tabular-nums text-base font-bold text-[#111827] focus:outline-none focus:border-[#111827]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="button"
                onClick={() => setActiveInShift((v) => !v)}
                className={`w-full min-h-[48px] px-4 rounded-xl border text-left text-sm font-bold flex items-center justify-between transition-colors ${
                  activeInShift
                    ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#15803D]'
                    : 'bg-[#F9FAFB] border-[#D8DEE6] text-[#4B5563]'
                }`}
              >
                <span>Mostrar en la lista diaria de Producción</span>
                <span>{activeInShift ? 'SÍ, ACTIVA' : 'OCULTA EN TURNO'}</span>
              </button>
            </div>
          </div>

          {/* Ingredients */}
          <div className="space-y-3 pt-2 border-t border-[#E5E7EB]">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#111827]">Ingredientes y gramajes</h3>
              <button
                type="button"
                onClick={() =>
                  setIngredients((prev) => [
                    ...prev,
                    { id: `ing-${Date.now()}-${prev.length}`, name: '', amount: '' },
                  ])
                }
                className="min-h-[44px] px-3.5 rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-sm font-bold text-[#111827] flex items-center gap-1.5 hover:bg-[#EEF2F6]"
              >
                <Plus className="w-4 h-4" />
                <span>Añadir ingrediente</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {ingredients.map((ing, idx) => (
                <div key={ing.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={ing.name}
                    onChange={(e) =>
                      setIngredients((prev) =>
                        prev.map((row, i) => (i === idx ? { ...row, name: e.target.value } : row))
                      )
                    }
                    placeholder="Ingrediente"
                    className="col-span-7 min-h-[46px] px-3 rounded-xl border border-[#D8DEE6] text-sm font-semibold text-[#111827]"
                  />
                  <input
                    type="text"
                    value={ing.amount}
                    onChange={(e) =>
                      setIngredients((prev) =>
                        prev.map((row, i) => (i === idx ? { ...row, amount: e.target.value } : row))
                      )
                    }
                    placeholder="Ej. 500 g"
                    className="col-span-3 min-h-[46px] px-3 rounded-xl border border-[#D8DEE6] font-mono text-sm font-bold text-[#111827]"
                  />
                  <button
                    type="button"
                    aria-label="Eliminar ingrediente"
                    onClick={() =>
                      setIngredients((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="col-span-2 min-h-[46px] rounded-xl border border-[#D8DEE6] text-[#DC2626] flex items-center justify-center hover:bg-[#FEF2F2]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-3 pt-2 border-t border-[#E5E7EB]">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#111827]">
                Pasos de elaboración (en lenguaje simple)
              </h3>
              <button
                type="button"
                onClick={() =>
                  setSteps((prev) => [
                    ...prev,
                    { id: `st-${Date.now()}-${prev.length}`, instruction: '' },
                  ])
                }
                className="min-h-[44px] px-3.5 rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-sm font-bold text-[#111827] flex items-center gap-1.5 hover:bg-[#EEF2F6]"
              >
                <Plus className="w-4 h-4" />
                <span>Añadir paso</span>
              </button>
            </div>

            <div className="space-y-3">
              {steps.map((step, idx) => (
                <div
                  key={step.id}
                  className="p-3 rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-[#4B5563]">
                      PASO {idx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-semibold text-[#4B5563]">
                        Timer (min):
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={240}
                        value={step.timerMinutes ?? ''}
                        onChange={(e) => {
                          const val = e.target.value ? Number(e.target.value) : undefined;
                          setSteps((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, timerMinutes: val } : row
                            )
                          );
                        }}
                        placeholder="0"
                        className="w-20 min-h-[38px] px-2.5 rounded-lg border border-[#D8DEE6] bg-white font-mono text-sm font-bold text-[#111827]"
                      />
                      <button
                        type="button"
                        aria-label="Eliminar paso"
                        onClick={() => setSteps((prev) => prev.filter((_, i) => i !== idx))}
                        className="min-w-[38px] min-h-[38px] rounded-lg border border-[#D8DEE6] bg-white text-[#DC2626] flex items-center justify-center hover:bg-[#FEF2F2]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={step.instruction}
                    onChange={(e) =>
                      setSteps((prev) =>
                        prev.map((row, i) =>
                          i === idx ? { ...row, instruction: e.target.value } : row
                        )
                      )
                    }
                    placeholder="Instrucción clara y directa para cualquier persona de cocina..."
                    className="w-full p-2.5 rounded-xl border border-[#D8DEE6] bg-white text-sm font-semibold text-[#111827]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-[#D8DEE6] bg-[#F9FAFB] flex flex-wrap items-center justify-between gap-3">
          {!isNew && onDelete ? (
            <button
              type="button"
              onClick={() => {
                if (!confirmDelete) {
                  setConfirmDelete(true);
                  return;
                }
                onDelete(initialRecipe.id);
                onClose();
              }}
              className={`min-h-[52px] px-4 rounded-xl text-sm font-extrabold flex items-center gap-2 ${
                confirmDelete
                  ? 'bg-[#DC2626] text-white'
                  : 'border border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626]'
              }`}
            >
              <Trash2 className="w-4 h-4" />
              <span>{confirmDelete ? 'Confirmar borrado' : 'Eliminar'}</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[52px] px-5 rounded-xl border border-[#D8DEE6] bg-white text-sm font-bold text-[#374151]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[52px] px-6 rounded-xl bg-[#111827] text-white text-sm font-extrabold flex items-center gap-2 hover:bg-[#1F2937]"
            >
              <Save className="w-4 h-4" />
              <span>Guardar cambios</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

/* ============================================================================
 * 2. Stock Item Editor Modal (Manager Mode)
 * ========================================================================== */

interface StockEditorModalProps {
  initialItem: StockItem | null;
  onSave: (item: StockItem) => void;
  onDelete?: (stockId: string) => void;
  onClose: () => void;
}

export const StockEditorModal: React.FC<StockEditorModalProps> = ({
  initialItem,
  onSave,
  onDelete,
  onClose,
}) => {
  const isNew = !initialItem;
  const [name, setName] = useState(initialItem?.name ?? '');
  const [category, setCategory] = useState(initialItem?.category ?? 'Secos');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      id: initialItem?.id ?? `stk-${Date.now()}`,
      name: name.trim(),
      category: category.trim() || 'General',
      status: initialItem?.status ?? 'ok',
      updatedAt: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl border border-[#D8DEE6] p-6 space-y-5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#111827]">
            {isNew ? 'Nuevo insumo' : 'Editar insumo'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#D8DEE6] flex items-center justify-center text-[#4B5563]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-[#374151] mb-1.5">Nombre</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Aceite de sésamo"
              className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] text-base font-semibold text-[#111827]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#374151] mb-1.5">Categoría</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Ej. Frescos, Secos, Envases"
              className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] text-base font-semibold text-[#111827]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {!isNew && onDelete ? (
            <button
              type="button"
              onClick={() => {
                if (!confirmDelete) {
                  setConfirmDelete(true);
                  return;
                }
                onDelete(initialItem.id);
                onClose();
              }}
              className={`min-h-[48px] px-4 rounded-xl text-sm font-extrabold ${
                confirmDelete
                  ? 'bg-[#DC2626] text-white'
                  : 'border border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626]'
              }`}
            >
              {confirmDelete ? 'Confirmar' : 'Eliminar'}
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] px-4 rounded-xl border border-[#D8DEE6] text-sm font-bold text-[#374151]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[48px] px-5 rounded-xl bg-[#111827] text-white text-sm font-extrabold"
            >
              Guardar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

/* ============================================================================
 * 3. Settings & Backup Modal (Manager Mode)
 * ========================================================================== */

interface SettingsModalProps {
  settings: KitchenSettings;
  fullState: KitchenState;
  onUpdateSettings: (partial: Partial<KitchenSettings>) => void;
  onResetShift: () => void;
  onImportState: (json: string) => boolean;
  onRestoreDefaults: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  fullState,
  onUpdateSettings,
  onResetShift,
  onImportState,
  onRestoreDefaults,
  onClose,
}) => {
  const [kitchenName, setKitchenName] = useState(settings.kitchenName);
  const [pin, setPin] = useState(settings.managerPin);
  const [statusMsg, setStatusMsg] = useState('');
  const [statusError, setStatusError] = useState(false);
  const [copiedBackup, setCopiedBackup] = useState(false);
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pastedJson, setPastedJson] = useState('');
  const [confirmSeed, setConfirmSeed] = useState(false);
  const [confirmShift, setConfirmShift] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeLotsCount = fullState.lots.filter((l) => l.status === 'activo').length;
  const backupFileName = `mise-cocina-copia-${new Date().toISOString().slice(0, 10)}.json`;
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const setStatus = (msg: string, isError = false) => {
    setStatusMsg(msg);
    setStatusError(isError);
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pin.replace(/\D/g, '').slice(0, 6);
    if (cleanPin.length !== 4) {
      setStatus('El PIN debe tener exactamente 4 números.', true);
      return;
    }
    onUpdateSettings({
      kitchenName: kitchenName.trim() || 'Cocina Central',
      managerPin: cleanPin,
    });
    setStatus('Configuración guardada.');
  };

  const buildBackupJson = () => JSON.stringify(fullState, null, 2);

  const handleExport = () => {
    const blob = new Blob([buildBackupJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = backupFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Copia de seguridad (.json) descargada.');
  };

  const handleShareBackup = async () => {
    const json = buildBackupJson();
    try {
      const file = new File([json], backupFileName, { type: 'application/json' });
      const navWithShare = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };
      if (navWithShare.canShare?.({ files: [file] })) {
        await navigator.share({
          title: `Copia ${settings.kitchenName}`,
          files: [file],
        });
      } else {
        await navigator.share({
          title: `Copia ${settings.kitchenName}`,
          text: json,
        });
      }
      setStatus('Copia enviada para compartir.');
    } catch {
      // User cancelled share or share not allowed
    }
  };

  const handleCopyBackup = async () => {
    try {
      await navigator.clipboard.writeText(buildBackupJson());
      setCopiedBackup(true);
      setStatus('Copia de seguridad copiada al portapapeles.');
      window.setTimeout(() => setCopiedBackup(false), 2200);
    } catch {
      setStatus('No se pudo acceder al portapapeles. Usa Exportar archivo.', true);
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = onImportState(text);
    setStatus(
      ok ? 'Copia restaurada correctamente.' : 'El archivo seleccionado no es una copia válida.',
      !ok
    );
    e.target.value = '';
  };

  const handleImportPasted = () => {
    const ok = onImportState(pastedJson);
    if (ok) {
      setPastedJson('');
      setShowPasteBox(false);
      setStatus('Copia restaurada desde el texto pegado.');
    } else {
      setStatus('El texto pegado no es una copia válida.', true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="w-full max-w-lg max-h-[90vh] bg-white rounded-2xl border border-[#D8DEE6] flex flex-col overflow-hidden shadow-xl">
        <div className="p-5 border-b border-[#D8DEE6] flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#111827]">Ajustes y copias de seguridad</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ajustes"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#D8DEE6] flex items-center justify-center text-[#4B5563]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-6">
          {statusMsg && (
            <div
              className={`p-3 rounded-xl border text-sm font-bold ${
                statusError
                  ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#DC2626]'
                  : 'bg-[#F0FDF4] border-[#86EFAC] text-[#15803D]'
              }`}
            >
              {statusMsg}
            </div>
          )}

          {/* Backups Section (First for immediate multi-device sync) */}
          <div className="space-y-3">
            <div>
              <h3 className="text-base font-extrabold text-[#111827]">Copias de seguridad</h3>
              <p className="mt-0.5 text-xs sm:text-sm text-[#4B5563] tabular-nums">
                Incluye {fullState.recipes.length} fichas, {activeLotsCount} lotes activos y{' '}
                {fullState.stock.length} productos de stock.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="min-h-[50px] px-4 rounded-xl bg-[#111827] text-white text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#1F2937] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Descargar copia (.json)</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[50px] px-4 rounded-xl border border-[#D8DEE6] bg-white text-sm font-extrabold text-[#111827] flex items-center justify-center gap-2 hover:bg-[#F4F5F7] active:scale-[0.98]"
              >
                <Upload className="w-4 h-4 shrink-0" />
                <span>Cargar archivo (.json)</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopyBackup}
                className="min-h-[46px] px-3.5 rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-xs sm:text-sm font-bold text-[#111827] flex items-center justify-center gap-1.5 hover:bg-[#EEF2F6]"
              >
                {copiedBackup ? (
                  <Check className="w-4 h-4 text-[#15803D] shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" />
                )}
                <span>{copiedBackup ? 'Copiado' : 'Copiar código'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPasteBox((v) => !v)}
                className="min-h-[46px] px-3.5 rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-xs sm:text-sm font-bold text-[#111827] flex items-center justify-center gap-1.5 hover:bg-[#EEF2F6]"
              >
                <ClipboardPaste className="w-4 h-4 shrink-0" />
                <span>Pegar copia</span>
              </button>
            </div>

            {canShare && (
              <button
                type="button"
                onClick={handleShareBackup}
                className="w-full min-h-[46px] px-4 rounded-xl border border-[#D8DEE6] bg-white text-xs sm:text-sm font-bold text-[#111827] flex items-center justify-center gap-2 hover:bg-[#F4F5F7]"
              >
                <Share2 className="w-4 h-4 shrink-0" />
                <span>Compartir copia a otro dispositivo</span>
              </button>
            )}

            {showPasteBox && (
              <div className="p-3 rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] space-y-2.5">
                <textarea
                  rows={4}
                  value={pastedJson}
                  onChange={(e) => setPastedJson(e.target.value)}
                  placeholder="Pega aquí el texto de la copia de seguridad..."
                  className="w-full p-2.5 rounded-xl border border-[#D8DEE6] bg-white font-mono text-xs text-[#111827]"
                />
                <button
                  type="button"
                  onClick={handleImportPasted}
                  disabled={!pastedJson.trim()}
                  className="w-full min-h-[44px] rounded-xl bg-[#111827] text-white text-xs sm:text-sm font-extrabold disabled:opacity-40"
                >
                  Restaurar desde texto pegado
                </button>
              </div>
            )}
          </div>

          {/* Kitchen Name & PIN */}
          <form onSubmit={handleSaveGeneral} className="pt-4 border-t border-[#E5E7EB] space-y-4">
            <div>
              <label className="block text-sm font-bold text-[#374151] mb-1.5">
                Nombre de la cocina o partida
              </label>
              <input
                type="text"
                value={kitchenName}
                onChange={(e) => setKitchenName(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] text-base font-semibold text-[#111827]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#374151] mb-1.5">
                PIN de Encargado (4 dígitos)
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#D8DEE6] font-mono text-lg font-bold tracking-widest text-[#111827]"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] rounded-xl bg-[#111827] text-white text-sm font-extrabold hover:bg-[#1F2937]"
            >
              Guardar nombre y PIN
            </button>
          </form>

          {/* Shift Reset & Reset Defaults */}
          <div className="pt-4 border-t border-[#E5E7EB] space-y-3">
            <h3 className="text-sm font-extrabold text-[#111827]">Turno y reinicio</h3>

            <button
              type="button"
              onClick={() => {
                if (!confirmShift) {
                  setConfirmShift(true);
                  return;
                }
                setConfirmShift(false);
                onResetShift();
                setStatus('Contadores de producción reiniciados a 0.');
              }}
              className={`w-full min-h-[52px] px-4 rounded-xl border text-sm font-extrabold flex items-center justify-center gap-2 ${
                confirmShift
                  ? 'bg-[#D97706] border-[#D97706] text-white'
                  : 'border-[#D8DEE6] bg-[#F9FAFB] text-[#111827]'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>
                {confirmShift
                  ? 'Toca otra vez para reiniciar turno a 0'
                  : 'Iniciar nuevo turno (poner producción a 0)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!confirmSeed) {
                  setConfirmSeed(true);
                  return;
                }
                setConfirmSeed(false);
                onRestoreDefaults();
                setStatus('Catálogo restablecido a los valores iniciales.');
              }}
              className={`w-full min-h-[48px] px-4 rounded-xl border text-xs font-bold ${
                confirmSeed
                  ? 'bg-[#DC2626] border-[#DC2626] text-white'
                  : 'border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626]'
              }`}
            >
              {confirmSeed
                ? '¿Seguro? Se perderán lotes, stock y cambios propios'
                : 'Restablecer catálogo inicial'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
