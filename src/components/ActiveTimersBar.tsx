import React from 'react';
import { BellRing, Pause, Play, Timer, X } from 'lucide-react';
import { getTimerRemainingSeconds, KitchenTimer } from '../hooks/useKitchenTimers';
import { formatCountdown } from '../utils/dates';

interface ActiveTimersBarProps {
  timers: KitchenTimer[];
  nowMs: number;
  onOpenRecipe: (recipeId: string) => void;
  onPause: (id: string) => void;
  onResume: (timer: KitchenTimer) => void;
  onDismiss: (id: string) => void;
  onStopAllFinished: () => void;
}

export const ActiveTimersBar: React.FC<ActiveTimersBarProps> = ({
  timers,
  nowMs,
  onOpenRecipe,
  onPause,
  onResume,
  onDismiss,
  onStopAllFinished,
}) => {
  if (timers.length === 0) return null;

  const finishedTimers = timers.filter((t) => t.status === 'finished');
  const activeTimers = timers.filter((t) => t.status !== 'finished');

  return (
    <div className="space-y-2 mb-4">
      {/* Urgent Finished Alarms */}
      {finishedTimers.length > 0 && (
        <div
          role="alert"
          className="rounded-2xl bg-[#DC2626] text-white p-3.5 sm:p-4 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <BellRing className="w-6 h-6 shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-bold uppercase tracking-wide text-[#FEE2E2]">
                ¡Tiempo cumplido!
              </div>
              <div className="text-base sm:text-lg font-extrabold truncate">
                {finishedTimers.map((t) => `${t.recipeName} (${t.stepLabel})`).join(' · ')}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onStopAllFinished}
            className="min-h-[48px] px-5 rounded-xl bg-white text-[#DC2626] text-sm sm:text-base font-extrabold hover:bg-[#FEF2F2] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            PARAR ALARMA
          </button>
        </div>
      )}

      {/* Running / Paused Background Timers */}
      {activeTimers.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeTimers.map((timer) => {
            const left = getTimerRemainingSeconds(timer, nowMs);
            const isRunning = timer.status === 'running';
            return (
              <div
                key={timer.id}
                className="flex items-center gap-2 rounded-xl border border-[#D8DEE6] bg-white px-3 py-2 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => onOpenRecipe(timer.recipeId)}
                  className="flex items-center gap-2 text-left min-w-0 hover:opacity-80"
                >
                  <Timer
                    className={`w-4 h-4 shrink-0 ${
                      isRunning ? 'text-[#D97706]' : 'text-[#6B7280]'
                    }`}
                  />
                  <span className="text-xs sm:text-sm font-bold text-[#111827] truncate max-w-[140px] sm:max-w-[200px]">
                    {timer.recipeName}
                  </span>
                  <span className="font-mono tabular-nums text-sm sm:text-base font-extrabold text-[#111827]">
                    {formatCountdown(left)}
                  </span>
                </button>

                <div className="flex items-center gap-1 pl-1 border-l border-[#E5E7EB]">
                  <button
                    type="button"
                    aria-label={isRunning ? 'Pausar temporizador' : 'Reanudar temporizador'}
                    onClick={() => (isRunning ? onPause(timer.id) : onResume(timer))}
                    className="min-w-[36px] min-h-[36px] rounded-lg bg-[#F4F5F7] text-[#111827] flex items-center justify-center hover:bg-[#E5E7EB]"
                  >
                    {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Cerrar temporizador"
                    onClick={() => onDismiss(timer.id)}
                    className="min-w-[36px] min-h-[36px] rounded-lg text-[#6B7280] hover:bg-[#F4F5F7] hover:text-[#111827] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
