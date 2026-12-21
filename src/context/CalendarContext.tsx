import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import {
  Activity,
  AppView,
  BASE_ACTIVITIES,
  DEFAULT_SAVED_IDS,
  INITIAL_SCANNED_EVENTS,
  ScannedEvent,
  compareActivities,
} from '../data/activities';

const STORAGE_SAVED_KEY = 'bluepalms_nov2026_saved_ids';
const STORAGE_MANUAL_KEY = 'bluepalms_nov2026_manual_events';
const STORAGE_SCAN_OVERRIDES_KEY = 'bluepalms_nov2026_scan_overrides';
const STORAGE_HIGH_CONTRAST_KEY = 'bluepalms_high_contrast';

interface AddManualPayload {
  title: string;
  day: number;
  time: string;
  location: string;
  notes?: string;
}

interface CalendarContextValue {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  selectedDay: number;
  setSelectedDay: (day: number) => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  allActivities: Activity[];
  savedActivities: Activity[];
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSave: (id: string) => boolean; // returns new saved state
  removeSaved: (id: string) => void;
  restoreSaved: (id: string) => void;
  addManualActivity: (payload: AddManualPayload) => Activity;
  deleteManualActivity: (id: string) => void;
  scannedEvents: ScannedEvent[];
  updateScannedEvent: (updated: ScannedEvent) => void;
  deleteScannedEvent: (id: string) => void;
  publishScannedEvents: () => number;
  lastSyncedLabel: string;
  setLastSyncedLabel: (label: string) => void;
  activeDetailActivity: Activity | null;
  openDetailModal: (activity: Activity) => void;
  closeDetailModal: () => void;
  isAddModalOpen: boolean;
  openAddModal: () => void;
  closeAddModal: () => void;
  calendarFilter: 'all' | 'saved';
  setCalendarFilter: (filter: 'all' | 'saved') => void;
}

const CalendarContext = createContext<CalendarContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Graceful fallback if storage is unavailable
  }
}

export function CalendarProvider({ children }: { children: React.ReactNode }) {
  const [activeView, setActiveView] = useState<AppView>('calendar');
  const [selectedDay, setSelectedDay] = useState<number>(11);
  const [calendarFilter, setCalendarFilter] = useState<'all' | 'saved'>('all');

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    const stored = safeReadStorage<unknown>(STORAGE_SAVED_KEY, DEFAULT_SAVED_IDS);
    return Array.isArray(stored) ? stored.filter((x): x is string => typeof x === 'string') : DEFAULT_SAVED_IDS;
  });

  const [manualActivities, setManualActivities] = useState<Activity[]>(() => {
    const stored = safeReadStorage<unknown>(STORAGE_MANUAL_KEY, []);
    return Array.isArray(stored) ? (stored as Activity[]) : [];
  });

  const [scanOverrides, setScanOverrides] = useState<Record<string, Partial<Activity>>>(() => {
    const stored = safeReadStorage<unknown>(STORAGE_SCAN_OVERRIDES_KEY, {});
    return stored && typeof stored === 'object' ? (stored as Record<string, Partial<Activity>>) : {};
  });

  const [scannedEvents, setScannedEvents] = useState<ScannedEvent[]>(INITIAL_SCANNED_EVENTS);

  const [highContrast, setHighContrast] = useState<boolean>(() => {
    return safeReadStorage<boolean>(STORAGE_HIGH_CONTRAST_KEY, false);
  });

  const [lastSyncedLabel, setLastSyncedLabel] = useState<string>('Synced today · 9:15 AM');
  const [activeDetailId, setActiveDetailId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    safeWriteStorage(STORAGE_HIGH_CONTRAST_KEY, highContrast);
  }, [highContrast]);

  useEffect(() => {
    safeWriteStorage(STORAGE_SAVED_KEY, savedIds);
  }, [savedIds]);

  useEffect(() => {
    safeWriteStorage(STORAGE_MANUAL_KEY, manualActivities);
  }, [manualActivities]);

  useEffect(() => {
    safeWriteStorage(STORAGE_SCAN_OVERRIDES_KEY, scanOverrides);
  }, [scanOverrides]);

  const allActivities = useMemo(() => {
    const mergedBase = BASE_ACTIVITIES.map((ev) => {
      const override = scanOverrides[ev.id];
      return override ? { ...ev, ...override } : ev;
    });
    return [...mergedBase, ...manualActivities].sort(compareActivities);
  }, [manualActivities, scanOverrides]);

  const savedActivities = useMemo(() => {
    const idSet = new Set(savedIds);
    return allActivities.filter((ev) => idSet.has(ev.id)).sort(compareActivities);
  }, [allActivities, savedIds]);

  const activeDetailActivity = useMemo(() => {
    if (!activeDetailId) return null;
    return allActivities.find((ev) => ev.id === activeDetailId) ?? null;
  }, [activeDetailId, allActivities]);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const toggleSave = useCallback((id: string) => {
    let added = false;
    setSavedIds((prev) => {
      if (prev.includes(id)) {
        added = false;
        return prev.filter((item) => item !== id);
      }
      added = true;
      return [...prev, id];
    });
    return added;
  }, []);

  const removeSaved = useCallback((id: string) => {
    setSavedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const restoreSaved = useCallback((id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const addManualActivity = useCallback((payload: AddManualPayload): Activity => {
    const newEvent: Activity = {
      id: `manual-${Date.now()}`,
      day: Math.min(30, Math.max(1, payload.day)),
      title: payload.title.trim(),
      time: payload.time.trim() || '3:30 PM',
      location: payload.location.trim(),
      host: 'Added manually on your phone',
      notes: payload.notes?.trim() || '',
      isManual: true,
    };
    setManualActivities((prev) => [...prev, newEvent]);
    setSavedIds((prev) => (prev.includes(newEvent.id) ? prev : [...prev, newEvent.id]));
    setSelectedDay(newEvent.day);
    return newEvent;
  }, []);

  const deleteManualActivity = useCallback((id: string) => {
    setManualActivities((prev) => prev.filter((ev) => ev.id !== id));
    setSavedIds((prev) => prev.filter((item) => item !== id));
    setActiveDetailId((current) => (current === id ? null : current));
  }, []);

  const updateScannedEvent = useCallback((updated: ScannedEvent) => {
    setScannedEvents((prev) => prev.map((ev) => (ev.id === updated.id ? updated : ev)));
  }, []);

  const deleteScannedEvent = useCallback((id: string) => {
    setScannedEvents((prev) => prev.filter((ev) => ev.id !== id));
  }, []);

  const publishScannedEvents = useCallback((): number => {
    const nextOverrides: Record<string, Partial<Activity>> = { ...scanOverrides };
    scannedEvents.forEach((ev) => {
      if (ev.sourceActivityId) {
        nextOverrides[ev.sourceActivityId] = {
          day: Math.min(30, Math.max(1, ev.day)),
          time: ev.time,
          title: ev.title,
          location: ev.location,
        };
      }
    });
    setScanOverrides(nextOverrides);
    return scannedEvents.length;
  }, [scanOverrides, scannedEvents]);

  const toggleHighContrast = useCallback(() => {
    setHighContrast((prev) => !prev);
  }, []);

  const openDetailModal = useCallback((activity: Activity) => {
    setActiveDetailId(activity.id);
  }, []);

  const closeDetailModal = useCallback(() => {
    setActiveDetailId(null);
  }, []);

  const openAddModal = useCallback(() => setIsAddModalOpen(true), []);
  const closeAddModal = useCallback(() => setIsAddModalOpen(false), []);

  const value: CalendarContextValue = {
    activeView,
    setActiveView,
    selectedDay,
    setSelectedDay,
    highContrast,
    toggleHighContrast,
    allActivities,
    savedActivities,
    savedIds,
    isSaved,
    toggleSave,
    removeSaved,
    restoreSaved,
    addManualActivity,
    deleteManualActivity,
    scannedEvents,
    updateScannedEvent,
    deleteScannedEvent,
    publishScannedEvents,
    lastSyncedLabel,
    setLastSyncedLabel,
    activeDetailActivity,
    openDetailModal,
    closeDetailModal,
    isAddModalOpen,
    openAddModal,
    closeAddModal,
    calendarFilter,
    setCalendarFilter,
  };

  return <CalendarContext.Provider value={value}>{children}</CalendarContext.Provider>;
}

export function useCalendar(): CalendarContextValue {
  const ctx = useContext(CalendarContext);
  if (!ctx) {
    throw new Error('useCalendar must be used inside CalendarProvider');
  }
  return ctx;
}
