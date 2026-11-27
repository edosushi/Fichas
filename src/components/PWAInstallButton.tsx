import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#111827] text-white text-sm font-semibold flex items-center gap-2 hover:bg-[#1F2937] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">Instalar app</span>
        <span className="sm:hidden">Instalar</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8DEE6] bg-white text-[#111827] text-sm font-semibold hover:bg-[#F4F5F7] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          Instalar
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#D8DEE6] shadow-xl">
              <h3 className="text-lg font-bold text-[#111827]">Instalar en iPad / iPhone</h3>
              <p className="mt-3 text-base text-[#374151] leading-relaxed">
                1. Toca el botón <strong>Compartir</strong> de Safari.
                <br />
                2. Baja y elige <strong>Añadir a pantalla de inicio</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[52px] rounded-xl bg-[#111827] text-white text-base font-semibold hover:bg-[#1F2937] active:scale-[0.98] transition-all"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
