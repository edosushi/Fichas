import React from 'react';
import { BookOpen, CalendarClock, ClipboardCheck, PackageMinus } from 'lucide-react';
import { TabKey } from '../types/kitchen';

interface BottomNavProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  pendingCount: number;
  urgentExpiryCount: number;
  missingStockCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  pendingCount,
  urgentExpiryCount,
  missingStockCount,
}) => {
  const items: Array<{
    key: TabKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    alertCount?: number;
    urgent?: boolean;
  }> = [
    {
      key: 'production',
      label: 'Producción',
      icon: ClipboardCheck,
      alertCount: pendingCount,
    },
    {
      key: 'recipes',
      label: 'Fichas',
      icon: BookOpen,
    },
    {
      key: 'expiry',
      label: 'Caducidades',
      icon: CalendarClock,
      alertCount: urgentExpiryCount,
      urgent: urgentExpiryCount > 0,
    },
    {
      key: 'stock',
      label: 'Faltantes',
      icon: PackageMinus,
      alertCount: missingStockCount,
      urgent: missingStockCount > 0,
    },
  ];

  return (
    <nav
      aria-label="Navegación principal de cocina"
      className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#D8DEE6] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-4 h-14 sm:h-16">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectTab(item.key)}
              className={`relative flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 px-1 sm:px-2 transition-colors active:scale-[0.98] min-w-0 ${
                isActive
                  ? 'bg-[#111827] text-white'
                  : 'bg-white text-[#4B5563] hover:bg-[#F4F5F7] hover:text-[#111827]'
              }`}
            >
              <div className="flex items-center gap-1">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                {typeof item.alertCount === 'number' && item.alertCount > 0 && (
                  <span
                    className={`sm:hidden font-mono tabular-nums text-[11px] font-extrabold ${
                      isActive
                        ? item.urgent
                          ? 'text-[#FBBF24]'
                          : 'text-[#D1D5DB]'
                        : item.urgent
                          ? 'text-[#DC2626]'
                          : 'text-[#6B7280]'
                    }`}
                  >
                    {item.alertCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] sm:text-sm font-bold tracking-tight whitespace-nowrap truncate max-w-full">
                {item.label}
              </span>
              {typeof item.alertCount === 'number' && item.alertCount > 0 && (
                <span
                  className={`hidden sm:inline font-mono tabular-nums text-xs font-bold whitespace-nowrap ${
                    isActive
                      ? item.urgent
                        ? 'text-[#FBBF24]'
                        : 'text-[#D1D5DB]'
                      : item.urgent
                        ? 'text-[#DC2626]'
                        : 'text-[#6B7280]'
                  }`}
                >
                  ({item.alertCount})
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
