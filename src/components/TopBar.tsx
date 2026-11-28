import React from 'react';
import { Lock, Settings, ShieldCheck } from 'lucide-react';
import { formatTodayHeader } from '../utils/dates';
import { PWAInstallButton } from './PWAInstallButton';

interface TopBarProps {
  kitchenName: string;
  pendingCount: number;
  urgentExpiryCount: number;
  missingStockCount: number;
  isManagerMode: boolean;
  onOpenPin: () => void;
  onLockManager: () => void;
  onOpenSettings: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  kitchenName,
  pendingCount,
  urgentExpiryCount,
  missingStockCount,
  isManagerMode,
  onOpenPin,
  onLockManager,
  onOpenSettings,
}) => {
  const todayLabel = formatTodayHeader();

  return (
    <header
      className={`sticky top-0 z-30 border-b pt-[env(safe-area-inset-top)] transition-colors ${
        isManagerMode
          ? 'bg-[#111827] border-[#1F2937] text-white'
          : 'bg-white border-[#D8DEE6] text-[#111827]'
      }`}
    >
      <div className="max-w-7xl mx-auto h-12 sm:h-14 px-3 sm:px-6 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand Title */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap truncate">
            {kitchenName}
          </span>
        </div>

        {/* Zone 2: Unboxed Summary Metadata */}
        <div
          className={`hidden md:flex items-center gap-2.5 text-sm font-medium tabular-nums whitespace-nowrap shrink-0 ${
            isManagerMode ? 'text-[#D1D5DB]' : 'text-[#4B5563]'
          }`}
        >
          <span>{todayLabel}</span>
          <span aria-hidden="true">·</span>
          <span>
            {pendingCount === 0
              ? 'Producción al día'
              : `${pendingCount} ${pendingCount === 1 ? 'pendiente' : 'pendientes'}`}
          </span>
          {urgentExpiryCount > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className={isManagerMode ? 'text-[#FBBF24] font-semibold' : 'text-[#DC2626] font-semibold'}>
                {urgentExpiryCount} por caducar
              </span>
            </>
          )}
          {missingStockCount > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className={isManagerMode ? 'text-[#FCD34D] font-semibold' : 'text-[#D97706] font-semibold'}>
                {missingStockCount} en falta
              </span>
            </>
          )}
        </div>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton />

          {isManagerMode ? (
            <>
              <button
                type="button"
                onClick={onOpenSettings}
                className="min-h-[40px] sm:min-h-[44px] px-3 py-1.5 rounded-xl bg-[#1F2937] border border-[#374151] text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 hover:bg-[#374151] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <Settings className="w-4 h-4 shrink-0" />
                <span>Ajustes</span>
              </button>
              <button
                type="button"
                onClick={onLockManager}
                className="min-h-[40px] sm:min-h-[44px] px-3 py-1.5 rounded-xl bg-[#D97706] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-[#B45309] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Bloquear</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenPin}
              className="min-h-[40px] sm:min-h-[44px] px-3 py-1.5 rounded-xl border border-[#D8DEE6] bg-[#F9FAFB] text-[#111827] text-xs sm:text-sm font-semibold flex items-center gap-1.5 hover:bg-[#EEF2F6] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <Lock className="w-4 h-4 shrink-0 text-[#4B5563]" />
              <span>Encargado</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
