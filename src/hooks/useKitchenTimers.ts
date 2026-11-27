import { useCallback, useEffect, useRef, useState } from 'react';
import { playKitchenAlarmBurst, unlockAudioContext } from '../utils/sound';

const TIMERS_STORAGE_KEY = 'mise_cocina_timers_v1';

export type TimerStatus = 'running' | 'paused' | 'finished';

export interface KitchenTimer {
  id: string;
  recipeId: string;
  recipeName: string;
  stepIndex: number;
  stepLabel: string;
  durationSeconds: number;
  endAt: number | null;
  pausedSeconds: number;
  status: TimerStatus;
}

function loadTimers(): KitchenTimer[] {
  try {
    const raw = localStorage.getItem(TIMERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as KitchenTimer[];
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    return parsed.map((t) => {
      if (t.status === 'running' && t.endAt && t.endAt <= now) {
        return { ...t, status: 'finished', endAt: null, pausedSeconds: 0 };
      }
      return t;
    });
  } catch {
    return [];
  }
}

export function getTimerRemainingSeconds(timer: KitchenTimer, nowMs: number = Date.now()): number {
  if (timer.status === 'finished') return 0;
  if (timer.status === 'paused') return Math.max(0, timer.pausedSeconds);
  if (!timer.endAt) return Math.max(0, timer.pausedSeconds);
  return Math.max(0, Math.ceil((timer.endAt - nowMs) / 1000));
}

export function useKitchenTimers() {
  const [timers, setTimers] = useState<KitchenTimer[]>(loadTimers);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TIMERS_STORAGE_KEY, JSON.stringify(timers));
    } catch {
      // Ignore storage errors
    }
  }, [timers]);

  const hasRunningOrFinished = timers.some(
    (t) => t.status === 'running' || t.status === 'finished'
  );
  const hasRunning = timers.some((t) => t.status === 'running');
  const hasFinished = timers.some((t) => t.status === 'finished');

  // Tick every 500ms while any timer is running
  useEffect(() => {
    if (!hasRunning) return;
    const interval = window.setInterval(() => {
      const currentNow = Date.now();
      setNowMs(currentNow);
      setTimers((prev) => {
        let changed = false;
        const next = prev.map((t) => {
          if (t.status === 'running' && t.endAt && t.endAt <= currentNow) {
            changed = true;
            return { ...t, status: 'finished' as const, endAt: null, pausedSeconds: 0 };
          }
          return t;
        });
        return changed ? next : prev;
      });
    }, 500);

    return () => window.clearInterval(interval);
  }, [hasRunning]);

  // Audible alarm loop while any timer is finished
  useEffect(() => {
    if (!hasFinished) return;
    playKitchenAlarmBurst();
    const alarmInterval = window.setInterval(() => {
      playKitchenAlarmBurst();
    }, 2200);
    return () => window.clearInterval(alarmInterval);
  }, [hasFinished]);

  // Keep Android tablet awake while a timer is active or ringing
  useEffect(() => {
    let cancelled = false;
    const manageWakeLock = async () => {
      try {
        const nav = navigator as unknown as {
          wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
        };
        if (!nav.wakeLock) return;

        if (hasRunningOrFinished && !wakeLockRef.current) {
          const lock = await nav.wakeLock.request('screen');
          if (!cancelled) {
            wakeLockRef.current = lock;
          } else {
            await lock.release();
          }
        } else if (!hasRunningOrFinished && wakeLockRef.current) {
          await wakeLockRef.current.release();
          wakeLockRef.current = null;
        }
      } catch {
        // WakeLock may not be supported or allowed
      }
    };
    void manageWakeLock();

    return () => {
      cancelled = true;
    };
  }, [hasRunningOrFinished]);

  const startOrResumeTimer = useCallback(
    (params: {
      id: string;
      recipeId: string;
      recipeName: string;
      stepIndex: number;
      minutes: number;
    }) => {
      unlockAudioContext();
      const now = Date.now();
      setNowMs(now);
      const durationSeconds = Math.max(1, Math.round(params.minutes * 60));

      setTimers((prev) => {
        const existing = prev.find((t) => t.id === params.id);
        if (existing) {
          const secs =
            existing.status === 'finished' || existing.pausedSeconds <= 0
              ? durationSeconds
              : existing.pausedSeconds;
          return prev.map((t) =>
            t.id === params.id
              ? {
                  ...t,
                  status: 'running',
                  endAt: now + secs * 1000,
                  pausedSeconds: secs,
                }
              : t
          );
        }

        const newTimer: KitchenTimer = {
          id: params.id,
          recipeId: params.recipeId,
          recipeName: params.recipeName,
          stepIndex: params.stepIndex,
          stepLabel: `Paso ${params.stepIndex + 1}`,
          durationSeconds,
          endAt: now + durationSeconds * 1000,
          pausedSeconds: durationSeconds,
          status: 'running',
        };
        return [newTimer, ...prev];
      });
    },
    []
  );

  const pauseTimer = useCallback((id: string) => {
    const now = Date.now();
    setNowMs(now);
    setTimers((prev) =>
      prev.map((t) => {
        if (t.id !== id || t.status !== 'running') return t;
        const left = getTimerRemainingSeconds(t, now);
        return {
          ...t,
          status: 'paused',
          endAt: null,
          pausedSeconds: left,
        };
      })
    );
  }, []);

  const resetTimer = useCallback((id: string) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: 'paused',
              endAt: null,
              pausedSeconds: t.durationSeconds,
            }
          : t
      )
    );
  }, []);

  const dismissTimer = useCallback((id: string) => {
    setTimers((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const stopAllFinished = useCallback(() => {
    setTimers((prev) => prev.filter((t) => t.status !== 'finished'));
  }, []);

  return {
    timers,
    nowMs,
    startOrResumeTimer,
    pauseTimer,
    resetTimer,
    dismissTimer,
    stopAllFinished,
  };
}
