import React, { useState } from 'react';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import { RecipeItem } from '../types/kitchen';
import {
  buildPlainTextRecipe,
  downloadPrintableRecipeHtml,
  tryNativePrint,
} from '../utils/printRecipe';

interface PrintableRecipeContentProps {
  recipe: RecipeItem;
}

export const PrintableRecipeContent: React.FC<PrintableRecipeContentProps> = ({ recipe }) => {
  return (
    <div className="text-black space-y-6">
      <div className="border-b-2 border-black pb-3 flex items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-neutral-600">
            Ficha Técnica de Cocina · {recipe.category}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">{recipe.name}</h1>
        </div>
        <div className="text-right font-mono tabular-nums text-xs sm:text-sm shrink-0">
          <div>Unidad: {recipe.unit}</div>
          <div className="font-bold">Caducidad: {recipe.shelfLifeDays} días</div>
        </div>
      </div>

      <div>
        <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wide border-b border-black pb-1 mb-2">
          Ingredientes ({recipe.ingredients.length})
        </h2>
        <table className="w-full text-sm border-collapse">
          <tbody>
            {recipe.ingredients.map((ing) => (
              <tr key={ing.id} className="border-b border-neutral-300">
                <td className="py-1.5 pr-3 font-semibold">{ing.name}</td>
                <td className="py-1.5 text-right font-mono tabular-nums font-bold whitespace-nowrap">
                  {ing.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wide border-b border-black pb-1 mb-2.5">
          Elaboración paso a paso
        </h2>
        <ol className="space-y-2.5 text-sm leading-relaxed">
          {recipe.steps.map((step, idx) => (
            <li key={step.id} className="flex items-start gap-2.5">
              <span className="font-mono tabular-nums font-extrabold shrink-0">
                {idx + 1}.
              </span>
              <div>
                <span>{step.instruction}</span>
                {typeof step.timerMinutes === 'number' && step.timerMinutes > 0 && (
                  <span className="ml-2 font-mono font-bold">
                    [Tiempo: {step.timerMinutes} min]
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="pt-4 border-t border-neutral-400 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-xs font-mono">
        <div>Fecha elab.: ____ / ____ / ____</div>
        <div>Caducidad: ____ / ____ / ____</div>
        <div>Responsable: _________________</div>
      </div>
    </div>
  );
};

interface PrintPreviewModalProps {
  recipe: RecipeItem;
  onClose: () => void;
}

export const PrintPreviewModal: React.FC<PrintPreviewModalProps> = ({ recipe, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextRecipe(recipe));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 sm:p-5 print:hidden">
      <div className="bg-[#F4F5F7] rounded-2xl border border-[#D8DEE6] w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-xl">
        <div className="bg-white border-b border-[#D8DEE6] px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-extrabold text-[#111827] truncate">
              Vista de impresión · {recipe.name}
            </h2>
            <p className="text-xs text-[#4B5563]">
              Este visor bloquea el diálogo directo de impresión. Descarga la ficha HTML para imprimirla o guardarla en PDF desde Chrome.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista de impresión"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white border-b border-[#E5E7EB] px-4 py-2.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => downloadPrintableRecipeHtml(recipe)}
            className="min-h-[44px] px-4 rounded-xl bg-[#111827] text-white text-sm font-extrabold flex items-center gap-2 hover:bg-[#1F2937] active:scale-[0.98]"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Descargar ficha (.html)</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-4 rounded-xl border border-[#D8DEE6] bg-white text-[#111827] text-sm font-bold flex items-center gap-2 hover:bg-[#F4F5F7] active:scale-[0.98]"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#15803D] shrink-0" />
            ) : (
              <Copy className="w-4 h-4 shrink-0" />
            )}
            <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
          </button>

          <button
            type="button"
            onClick={() => tryNativePrint()}
            className="min-h-[44px] px-4 rounded-xl border border-[#D8DEE6] bg-white text-[#111827] text-sm font-bold flex items-center gap-2 hover:bg-[#F4F5F7] active:scale-[0.98]"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>Reintentar imprimir</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="bg-white border border-[#D8DEE6] rounded-xl p-5 sm:p-8 shadow-sm">
            <PrintableRecipeContent recipe={recipe} />
          </div>
        </div>
      </div>
    </div>
  );
};
