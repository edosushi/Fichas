import { ExpiryUrgency } from '../types/kitchen';

export function toLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToDateKey(baseDate: Date, days: number): string {
  const copy = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  copy.setDate(copy.getDate() + days);
  return toLocalDateKey(copy);
}

export function formatShortDate(dateKeyOrIso: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateKeyOrIso)) {
    const [, month, day] = dateKeyOrIso.split('-');
    return `${day}/${month}`;
  }
  const d = new Date(dateKeyOrIso);
  if (Number.isNaN(d.getTime())) return dateKeyOrIso;
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${day}/${month}`;
}

export function formatDateTimeCompact(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const mins = String(d.getMinutes()).padStart(2, '0');
  return `${day}/${month} · ${hours}:${mins}`;
}

export function getDaysUntilExpiry(expiresAtKey: string, now: Date = new Date()): number {
  const [y, m, d] = expiresAtKey.split('-').map(Number);
  const expDate = new Date(y, m - 1, d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = expDate.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function getExpiryUrgency(expiresAtKey: string, now: Date = new Date()): ExpiryUrgency {
  const diff = getDaysUntilExpiry(expiresAtKey, now);
  if (diff < 0) return 'expired';
  if (diff === 0) return 'today';
  if (diff <= 2) return 'soon';
  return 'ok';
}

export function formatTodayHeader(now: Date = new Date()): string {
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${days[now.getDay()]} ${now.getDate()} ${months[now.getMonth()]}`;
}

export function formatCountdown(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
