import { RecipeItem } from '../types/kitchen';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugifyFileName(name: string): string {
  const normalized = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return normalized || 'ficha-cocina';
}

export function tryNativePrint(): boolean {
  if (typeof window === 'undefined' || typeof window.print !== 'function') {
    return false;
  }

  let beforePrintFired = false;
  const handleBeforePrint = () => {
    beforePrintFired = true;
  };

  window.addEventListener('beforeprint', handleBeforePrint);
  const startedAt = Date.now();

  try {
    window.print();
  } catch {
    window.removeEventListener('beforeprint', handleBeforePrint);
    return false;
  }

  const elapsed = Date.now() - startedAt;
  window.removeEventListener('beforeprint', handleBeforePrint);

  return beforePrintFired || elapsed >= 50;
}

export function buildPlainTextRecipe(recipe: RecipeItem): string {
  const lines: string[] = [
    `FICHA TÉCNICA — ${recipe.name.toUpperCase()}`,
    `Partida: ${recipe.category} | Unidad: ${recipe.unit} | Caducidad: ${recipe.shelfLifeDays} días`,
    '',
    `INGREDIENTES (${recipe.ingredients.length}):`,
    ...recipe.ingredients.map((ing) => `- ${ing.name}: ${ing.amount}`),
    '',
    `ELABORACIÓN (${recipe.steps.length} pasos):`,
    ...recipe.steps.map((step, idx) => {
      const timer =
        typeof step.timerMinutes === 'number' && step.timerMinutes > 0
          ? ` [Tiempo: ${step.timerMinutes} min]`
          : '';
      return `${idx + 1}. ${step.instruction}${timer}`;
    }),
    '',
    'Fecha elab.: ____/____/____   Caducidad: ____/____/____   Responsable: ____________',
  ];

  return lines.join('\n');
}

export function buildPrintableRecipeHtml(recipe: RecipeItem): string {
  const ingredientRows = recipe.ingredients
    .map(
      (ing) => `
      <tr>
        <td class="ing-name">${escapeHtml(ing.name)}</td>
        <td class="ing-amount">${escapeHtml(ing.amount)}</td>
      </tr>`
    )
    .join('');

  const stepItems = recipe.steps
    .map((step, idx) => {
      const timerBadge =
        typeof step.timerMinutes === 'number' && step.timerMinutes > 0
          ? `<span class="step-timer">[Tiempo: ${step.timerMinutes} min]</span>`
          : '';
      return `
      <li>
        <span class="step-num">${idx + 1}.</span>
        <div class="step-text">${escapeHtml(step.instruction)}${timerBadge}</div>
      </li>`;
    })
    .join('');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Ficha — ${escapeHtml(recipe.name)}</title>
  <style>
    @page { margin: 12mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #111827;
      background: #ffffff;
      line-height: 1.45;
    }
    .sheet { max-width: 780px; margin: 0 auto; }
    .toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      margin-bottom: 20px;
      background: #f3f4f6;
      border: 1px solid #d1d5db;
      border-radius: 10px;
    }
    .toolbar-note { font-size: 13px; color: #374151; font-weight: 600; }
    .print-btn {
      padding: 10px 18px;
      border: 0;
      border-radius: 8px;
      background: #111827;
      color: #ffffff;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      border-bottom: 2px solid #000000;
      padding-bottom: 12px;
      margin-bottom: 20px;
    }
    .kicker {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #4b5563;
    }
    h1 { margin: 4px 0 0; font-size: 28px; line-height: 1.15; }
    .meta {
      text-align: right;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 13px;
      white-space: nowrap;
    }
    .meta-bold { font-weight: 700; }
    h2 {
      font-size: 14px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      border-bottom: 1px solid #000000;
      padding-bottom: 4px;
      margin: 0 0 10px;
    }
    section { margin-bottom: 22px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    tr { border-bottom: 1px solid #d1d5db; }
    td { padding: 6px 0; }
    .ing-name { font-weight: 600; padding-right: 12px; }
    .ing-amount {
      text-align: right;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700;
      white-space: nowrap;
    }
    ol { list-style: none; padding: 0; margin: 0; }
    li { display: flex; gap: 10px; margin-bottom: 10px; font-size: 14px; }
    .step-num {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 800;
      flex-shrink: 0;
    }
    .step-timer {
      margin-left: 8px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700;
    }
    .footer {
      border-top: 1px solid #9ca3af;
      padding-top: 14px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
    }
    @media print {
      body { padding: 0; }
      .toolbar { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="toolbar">
      <span class="toolbar-note">Ficha técnica lista para imprimir o guardar como PDF</span>
      <button class="print-btn" type="button" onclick="window.print()">Imprimir / Guardar PDF</button>
    </div>
    <div class="header">
      <div>
        <div class="kicker">Ficha Técnica de Cocina · ${escapeHtml(recipe.category)}</div>
        <h1>${escapeHtml(recipe.name)}</h1>
      </div>
      <div class="meta">
        <div>Unidad: ${escapeHtml(recipe.unit)}</div>
        <div class="meta-bold">Caducidad: ${recipe.shelfLifeDays} días</div>
      </div>
    </div>
    <section>
      <h2>Ingredientes (${recipe.ingredients.length})</h2>
      <table><tbody>${ingredientRows}</tbody></table>
    </section>
    <section>
      <h2>Elaboración paso a paso</h2>
      <ol>${stepItems}</ol>
    </section>
    <div class="footer">
      <div>Fecha elab.: ____ / ____ / ____</div>
      <div>Caducidad: ____ / ____ / ____</div>
      <div>Responsable: _________________</div>
    </div>
  </div>
</body>
</html>`;
}

export function downloadPrintableRecipeHtml(recipe: RecipeItem): void {
  const html = buildPrintableRecipeHtml(recipe);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ficha-${slugifyFileName(recipe.name)}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
