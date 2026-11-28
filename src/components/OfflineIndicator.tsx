import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-4 z-40 flex items-center gap-2 rounded-xl border border-[#D97706] bg-[#FFFBEB] px-3.5 py-2 text-sm font-semibold text-[#92400E] shadow-sm"
    >
      <WifiOff className="w-4 h-4 shrink-0 text-[#D97706]" />
      <span>Sin red · Todo se guarda en la tablet</span>
    </div>
  );
};
