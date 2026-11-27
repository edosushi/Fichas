import React, { useEffect, useState } from 'react';
import { Delete, Lock, X } from 'lucide-react';

interface PinModalProps {
  expectedPin: string;
  onSuccess: () => void;
  onClose: () => void;
}

export const PinModal: React.FC<PinModalProps> = ({ expectedPin, onSuccess, onClose }) => {
  const [digits, setDigits] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (digits.length === expectedPin.length) {
      if (digits === expectedPin) {
        onSuccess();
      } else {
        setError(true);
        const t = window.setTimeout(() => {
          setDigits('');
          setError(false);
        }, 550);
        return () => window.clearTimeout(t);
      }
    }
  }, [digits, expectedPin, onSuccess]);

  const handlePress = (val: string) => {
    if (error) return;
    if (digits.length >= expectedPin.length) return;
    setDigits((prev) => prev + val);
  };

  const handleBackspace = () => {
    if (error) return;
    setDigits((prev) => prev.slice(0, -1));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-[#D8DEE6] p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-[#111827]" />
            <h2 className="text-xl font-extrabold text-[#111827]">Modo Encargado</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar teclado de PIN"
            className="min-w-[48px] min-h-[48px] rounded-xl border border-[#D8DEE6] flex items-center justify-center text-[#4B5563] hover:bg-[#F4F5F7] active:scale-[0.98]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <p className="text-sm text-[#4B5563] mb-4">
          Introduce el PIN para editar elaboraciones, metas, recetas o reiniciar el turno.
        </p>

        {/* PIN visual slots */}
        <div className="flex items-center justify-center gap-3 mb-6">
          {Array.from({ length: expectedPin.length }).map((_, idx) => {
            const filled = idx < digits.length;
            return (
              <div
                key={idx}
                className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center font-mono text-2xl font-bold transition-colors ${
                  error
                    ? 'border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]'
                    : filled
                      ? 'border-[#111827] bg-[#111827] text-white'
                      : 'border-[#D8DEE6] bg-[#F9FAFB] text-[#9CA3AF]'
                }`}
              >
                {filled ? '•' : ''}
              </div>
            );
          })}
        </div>

        {error && (
          <p className="text-center text-sm font-bold text-[#DC2626] mb-3">
            PIN incorrecto
          </p>
        )}

        {/* Giant Touch Keypad */}
        <div className="grid grid-cols-3 gap-3">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => handlePress(num)}
              className="min-h-[64px] rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-2xl font-mono font-bold text-[#111827] hover:bg-[#EEF2F6] active:scale-[0.97] transition-all"
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[64px] rounded-xl border border-[#D8DEE6] bg-white text-sm font-bold text-[#4B5563] hover:bg-[#F4F5F7] active:scale-[0.97] transition-all"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => handlePress('0')}
            className="min-h-[64px] rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-2xl font-mono font-bold text-[#111827] hover:bg-[#EEF2F6] active:scale-[0.97] transition-all"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            aria-label="Borrar dígito"
            className="min-h-[64px] rounded-xl border border-[#D8DEE6] bg-white text-[#111827] flex items-center justify-center hover:bg-[#F4F5F7] active:scale-[0.97] transition-all"
          >
            <Delete className="w-6 h-6" />
          </button>
        </div>

        {expectedPin === '1234' && (
          <p className="mt-4 text-center text-xs text-[#6B7280] font-mono">
            PIN inicial por defecto: 1234
          </p>
        )}
      </div>
    </div>
  );
};
