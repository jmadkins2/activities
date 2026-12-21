import React, { useMemo, useState } from 'react';
import {
  BookmarkMinus,
  Calendar as CalendarIcon,
  CalendarDays,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MapPin,
} from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { Activity, getDayLabel, isInWeek } from '../data/activities';

const WEEKS: { id: 1 | 2 | 3 | 4; label: string }[] = [
  { id: 1, label: 'Nov 1–7' },
  { id: 2, label: 'Nov 8–14' },
  { id: 3, label: 'Nov 15–21' },
  { id: 4, label: 'Nov 22–30' },
];

export function PersonalizedScheduleView() {
  const {
    savedActivities,
    removeSaved,
    restoreSaved,
    openDetailModal,
    setActiveView,
    highContrast,
  } = useCalendar();

  const [viewMode, setViewMode] = useState<'weekly' | 'daily'>('weekly');
  const [selectedWeek, setSelectedWeek] = useState<1 | 2 | 3 | 4>(2);
  const [selectedDay, setSelectedDay] = useState<number>(11);
  const [lastRemoved, setLastRemoved] = useState<Activity | null>(null);

  const visibleActivities = useMemo(() => {
    if (viewMode === 'weekly') {
      return savedActivities.filter((ev) => isInWeek(ev.day, selectedWeek));
    }
    return savedActivities.filter((ev) => ev.day === selectedDay);
  }, [savedActivities, viewMode, selectedWeek, selectedDay]);

  const handleRemove = (ev: Activity) => {
    removeSaved(ev.id);
    setLastRemoved(ev);
  };

  const handleUndo = () => {
    if (!lastRemoved) return;
    restoreSaved(lastRemoved.id);
    setLastRemoved(null);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      {/* Daily / Weekly View Switcher */}
      <section
        aria-label="Schedule view mode"
        role="tablist"
        className={`rounded-2xl p-2 grid grid-cols-2 gap-2 ${
          highContrast
            ? 'bg-hc-surface-lowest border-2 border-hc-outline'
            : 'bg-light-surface-container-low border border-light-outline-variant'
        }`}
      >
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'weekly'}
          onClick={() => setViewMode('weekly')}
          className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl font-label text-[15px] transition-colors ${
            viewMode === 'weekly'
              ? highContrast
                ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold'
                : 'bg-light-primary text-white font-semibold'
              : highContrast
              ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
              : 'bg-white text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container'
          }`}
        >
          <CalendarRange className="w-4 h-4" aria-hidden="true" />
          <span>Weekly View</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'daily'}
          onClick={() => setViewMode('daily')}
          className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl font-label text-[15px] transition-colors ${
            viewMode === 'daily'
              ? highContrast
                ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold'
                : 'bg-light-primary text-white font-semibold'
              : highContrast
              ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
              : 'bg-white text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container'
          }`}
        >
          <CalendarDays className="w-4 h-4" aria-hidden="true" />
          <span>Daily View</span>
        </button>
      </section>

      {/* Week Selector or Daily Stepper */}
      {viewMode === 'weekly' ? (
        <section aria-label="Select week in November 2026" className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2
              className={`font-headline text-[20px] font-bold ${
                highContrast ? 'text-white' : 'text-light-on-surface'
              }`}
            >
              November 2026
            </h2>
            <span
              className={`font-label text-[13px] tabular-nums ${
                highContrast
                  ? 'font-bold text-hc-primary'
                  : 'font-semibold text-light-on-surface-variant'
              }`}
            >
              {visibleActivities.length} saved this week
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {WEEKS.map((w) => {
              const active = selectedWeek === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setSelectedWeek(w.id)}
                  className={`min-h-[52px] px-4 py-2 rounded-xl font-headline text-[18px] font-bold transition-colors ${
                    active
                      ? highContrast
                        ? 'bg-hc-primary text-hc-on-primary border-2 border-white'
                        : 'bg-light-primary text-white'
                      : highContrast
                      ? 'bg-hc-surface-lowest text-white border-2 border-hc-outline hover:border-hc-primary'
                      : 'bg-white text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                  }`}
                >
                  {w.label}
                </button>
              );
            })}
          </div>
        </section>
      ) : (
        <section
          aria-label="Select day in November 2026"
          className={`rounded-2xl p-4 flex items-center justify-between gap-3 ${
            highContrast
              ? 'bg-hc-surface-lowest border-2 border-hc-primary'
              : 'bg-white border border-light-outline-variant'
          }`}
        >
          <button
            type="button"
            aria-label="Previous day"
            onClick={() => setSelectedDay((d) => (d > 1 ? d - 1 : 30))}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0 transition-colors ${
              highContrast
                ? 'bg-hc-surface-low text-white border-2 border-hc-outline hover:border-hc-primary'
                : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
            }`}
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex flex-col items-center text-center min-w-0">
            <span
              className={`font-display text-[22px] sm:text-[26px] font-bold leading-tight ${
                highContrast ? 'text-white' : 'text-light-on-surface'
              }`}
            >
              {getDayLabel(selectedDay)}
            </span>
            <span
              className={`font-label text-[13px] tabular-nums ${
                highContrast
                  ? 'font-bold text-hc-primary'
                  : 'font-semibold text-light-on-surface-variant'
              }`}
            >
              {visibleActivities.length} saved{' '}
              {visibleActivities.length === 1 ? 'activity' : 'activities'}
            </span>
          </div>

          <button
            type="button"
            aria-label="Next day"
            onClick={() => setSelectedDay((d) => (d < 30 ? d + 1 : 1))}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0 transition-colors ${
              highContrast
                ? 'bg-hc-surface-low text-white border-2 border-hc-outline hover:border-hc-primary'
                : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
            }`}
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </section>
      )}

      {/* Undo Banner */}
      {lastRemoved && (
        <div
          role="status"
          className={`rounded-2xl p-3.5 flex items-center justify-between gap-3 ${
            highContrast
              ? 'bg-hc-surface-lowest text-white border-2 border-hc-secondary'
              : 'bg-light-inverse-surface text-light-inverse-on-surface'
          }`}
        >
          <span className={`font-body text-[15px] truncate ${highContrast ? 'font-bold' : ''}`}>
            Removed &ldquo;{lastRemoved.title}&rdquo;
          </span>
          <button
            type="button"
            onClick={handleUndo}
            className={`inline-flex items-center justify-center min-h-[40px] px-4 rounded-xl font-label text-[14px] shrink-0 ${
              highContrast
                ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold'
                : 'bg-light-inverse-primary text-light-on-surface font-semibold'
            }`}
          >
            Undo
          </button>
        </div>
      )}

      {/* Schedule List */}
      <section aria-label="Saved activities schedule" className="flex flex-col gap-4">
        {visibleActivities.length === 0 ? (
          <div
            className={`rounded-2xl p-8 flex flex-col items-center text-center gap-4 ${
              highContrast
                ? 'bg-hc-surface-lowest border-2 border-hc-outline'
                : 'bg-light-surface-container-low border border-light-outline-variant'
            }`}
          >
            <CalendarIcon
              className={`w-10 h-10 ${
                highContrast ? 'text-hc-primary' : 'text-light-on-surface-variant'
              }`}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1 max-w-md">
              <h2
                className={`font-title text-[18px] font-bold ${
                  highContrast ? 'text-white' : 'text-light-on-surface'
                }`}
              >
                {viewMode === 'weekly'
                  ? 'No saved activities for this week'
                  : `No saved activities on ${getDayLabel(selectedDay)}`}
              </h2>
              <p
                className={`font-body text-[15px] text-pretty ${
                  highContrast
                    ? 'text-hc-on-surface font-semibold'
                    : 'text-light-on-surface-variant'
                }`}
              >
                Try another period above, or browse the November calendar to save activities you want
                to attend.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('calendar')}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl font-label text-[15px] transition-colors ${
                highContrast
                  ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold'
                  : 'bg-light-primary text-white font-semibold hover:bg-light-primary-container'
              }`}
            >
              <CalendarIcon className="w-5 h-5" aria-hidden="true" />
              <span>Browse November Calendar</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleActivities.map((ev) => (
              <article
                key={ev.id}
                className={`rounded-2xl p-5 flex flex-col gap-4 justify-between ${
                  highContrast
                    ? 'bg-hc-surface-lowest border-2 border-hc-primary'
                    : 'bg-white border border-light-outline-variant shadow-sm'
                }`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openDetailModal(ev)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openDetailModal(ev);
                    }
                  }}
                  className="flex flex-col gap-3 cursor-pointer text-left"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div
                      className={`inline-flex items-center gap-1.5 ${
                        highContrast ? 'text-hc-primary' : 'text-light-primary'
                      }`}
                    >
                      <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="font-mono text-[15px] font-semibold tabular-nums">
                        {ev.time}
                      </span>
                    </div>
                    <span
                      className={`font-headline text-[16px] font-bold ${
                        highContrast ? 'text-white' : 'text-light-on-surface'
                      }`}
                    >
                      {getDayLabel(ev.day)}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3
                      className={`font-headline text-[20px] leading-[26px] font-bold text-balance ${
                        highContrast ? 'text-white' : 'text-light-on-surface'
                      }`}
                    >
                      {ev.title}
                    </h3>
                    <div
                      className={`inline-flex items-center gap-1.5 ${
                        highContrast
                          ? 'text-hc-on-surface font-semibold'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      <MapPin
                        className={`w-4 h-4 shrink-0 ${
                          highContrast ? 'text-hc-primary' : 'text-light-primary'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-body text-[15px]">{ev.location}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-2 gap-2.5 pt-3 border-t ${
                    highContrast ? 'border-hc-outline-variant' : 'border-light-outline-variant'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => openDetailModal(ev)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl font-label text-[14px] transition-colors ${
                      highContrast
                        ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
                        : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container'
                    }`}
                  >
                    <Info className="w-4 h-4" aria-hidden="true" />
                    <span>Details</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(ev)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl font-label text-[14px] transition-colors ${
                      highContrast
                        ? 'bg-hc-error-container text-white border-2 border-hc-error font-bold hover:opacity-90'
                        : 'bg-light-surface-container-low text-light-error border border-light-outline-variant font-semibold hover:bg-light-error-container'
                    }`}
                  >
                    <BookmarkMinus className="w-4 h-4" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
