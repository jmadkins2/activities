import React, { useMemo } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  CalendarCheck,
  ChevronRight,
  Edit3,
} from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { getDayLabel } from '../data/activities';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function MonthlyCalendarView() {
  const {
    allActivities,
    savedIds,
    isSaved,
    toggleSave,
    selectedDay,
    setSelectedDay,
    calendarFilter,
    setCalendarFilter,
    openDetailModal,
    highContrast,
  } = useCalendar();

  const dayStats = useMemo(() => {
    const map = new Map<number, { count: number; hasSaved: boolean }>();
    for (let d = 1; d <= 30; d++) {
      map.set(d, { count: 0, hasSaved: false });
    }
    const savedSet = new Set(savedIds);
    allActivities.forEach((ev) => {
      const entry = map.get(ev.day);
      if (entry) {
        entry.count += 1;
        if (savedSet.has(ev.id)) entry.hasSaved = true;
      }
    });
    return map;
  }, [allActivities, savedIds]);

  const dayActivities = useMemo(() => {
    const list = allActivities.filter((ev) => ev.day === selectedDay);
    if (calendarFilter === 'saved') {
      return list.filter((ev) => savedIds.includes(ev.id));
    }
    return list;
  }, [allActivities, selectedDay, calendarFilter, savedIds]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Month Overview Grid */}
      <section
        aria-label="November 2026 calendar grid"
        className={`lg:col-span-5 lg:sticky lg:top-[152px] rounded-2xl p-4 sm:p-5 flex flex-col gap-3 ${
          highContrast
            ? 'bg-hc-surface-lowest border-2 border-hc-outline'
            : 'bg-white border border-light-outline-variant shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-1">
          <span
            className={`font-label text-[13px] ${
              highContrast ? 'font-bold text-white' : 'font-semibold text-light-on-surface-variant'
            }`}
          >
            Tap any day to see activities
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 font-label text-[12px] ${
                highContrast
                  ? 'font-bold text-hc-primary'
                  : 'font-semibold text-light-on-surface-variant'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-block rounded-full ${
                  highContrast
                    ? 'w-2.5 h-2.5 bg-hc-primary border border-white'
                    : 'w-2 h-2 bg-light-primary'
                }`}
              />
              Saved
            </span>
            <span
              className={`inline-flex items-center gap-1.5 font-label text-[12px] ${
                highContrast
                  ? 'font-bold text-hc-secondary'
                  : 'font-semibold text-light-on-surface-variant'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-block rounded-full ${
                  highContrast
                    ? 'w-2.5 h-2.5 bg-hc-secondary border border-white'
                    : 'w-2 h-2 bg-light-secondary'
                }`}
              />
              Events
            </span>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 text-center pt-1">
          {WEEKDAYS.map((w) => (
            <span
              key={w}
              className={`font-label text-[12px] ${
                highContrast
                  ? 'font-bold text-hc-primary'
                  : 'font-semibold text-light-on-surface-variant'
              }`}
            >
              {w}
            </span>
          ))}
        </div>

        {/* Nov 1, 2026 is Sunday — 0 leading blanks */}
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
            const stat = dayStats.get(day) ?? { count: 0, hasSaved: false };
            const isSelected = day === selectedDay;
            const hasAny = stat.count > 0;

            let btnClasses =
              'min-h-[48px] sm:min-h-[52px] rounded-xl flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 ';

            if (highContrast) {
              btnClasses += 'focus-visible:outline-hc-primary ';
              if (isSelected) {
                btnClasses += 'bg-hc-primary text-hc-on-primary border-2 border-white';
              } else if (stat.hasSaved) {
                btnClasses +=
                  'bg-light-primary text-white border-2 border-hc-primary hover:bg-light-primary-container';
              } else {
                btnClasses +=
                  'bg-hc-surface-low text-white border-2 border-hc-outline-variant hover:border-hc-primary';
              }
            } else {
              btnClasses += 'focus-visible:outline-light-primary ';
              if (isSelected) {
                btnClasses += 'bg-light-primary text-white shadow-sm';
              } else if (stat.hasSaved) {
                btnClasses +=
                  'bg-light-surface-variant text-light-on-surface hover:bg-light-outline-variant/45';
              } else {
                btnClasses +=
                  'bg-white text-light-on-surface hover:bg-light-surface-container-low';
              }
            }

            return (
              <button
                key={day}
                type="button"
                aria-label={`${getDayLabel(day)}${
                  stat.count ? `, ${stat.count} activities` : ', no activities'
                }${stat.hasSaved ? ', has saved activities' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedDay(day)}
                className={btnClasses}
              >
                <span
                  className={`font-label text-[14px] leading-none tabular-nums ${
                    isSelected || highContrast ? 'font-bold' : 'font-semibold'
                  }`}
                >
                  {day}
                </span>
                <span className="flex items-center justify-center h-2" aria-hidden="true">
                  {stat.hasSaved ? (
                    <span
                      className={`rounded-full ${highContrast ? 'w-2 h-2' : 'w-1.5 h-1.5'} ${
                        isSelected
                          ? highContrast
                            ? 'bg-hc-on-primary'
                            : 'bg-white'
                          : highContrast
                          ? 'bg-hc-primary'
                          : 'bg-light-primary'
                      }`}
                    />
                  ) : hasAny ? (
                    <span
                      className={`rounded-full ${highContrast ? 'w-2 h-2' : 'w-1.5 h-1.5'} ${
                        isSelected
                          ? highContrast
                            ? 'bg-hc-on-primary'
                            : 'bg-white'
                          : highContrast
                          ? 'bg-hc-secondary'
                          : 'bg-light-secondary'
                      }`}
                    />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Day Agenda */}
      <section aria-label="Selected day activities" className="lg:col-span-7 flex flex-col gap-4">
        <div
          className={`flex items-baseline justify-between gap-3 ${
            highContrast ? 'border-b-2 border-hc-outline-variant pb-2' : 'pb-0.5'
          }`}
        >
          <h2
            className={`font-headline text-[22px] sm:text-[24px] font-bold text-balance ${
              highContrast ? 'text-white' : 'text-light-on-surface'
            }`}
          >
            {getDayLabel(selectedDay)}
          </h2>
          <span
            className={`font-label text-[13px] tabular-nums whitespace-nowrap shrink-0 ${
              highContrast
                ? 'font-bold text-hc-primary'
                : 'font-semibold text-light-on-surface-variant'
            }`}
          >
            {dayActivities.length} {dayActivities.length === 1 ? 'activity' : 'activities'}
          </span>
        </div>

        {dayActivities.length === 0 ? (
          <div
            className={`rounded-2xl p-8 flex flex-col items-center text-center gap-4 ${
              highContrast
                ? 'bg-hc-surface-lowest border-2 border-hc-outline'
                : 'bg-light-surface-container-low border border-light-outline-variant'
            }`}
          >
            <CalendarCheck
              className={`w-10 h-10 ${
                highContrast ? 'text-hc-primary' : 'text-light-on-surface-variant'
              }`}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1 max-w-sm">
              <h3
                className={`font-title text-[18px] font-bold ${
                  highContrast ? 'text-white' : 'text-light-on-surface'
                }`}
              >
                {calendarFilter === 'saved'
                  ? 'No saved activities on this day'
                  : 'No scheduled activities on this day'}
              </h3>
              <p
                className={`font-body text-[15px] text-pretty ${
                  highContrast
                    ? 'text-hc-on-surface font-semibold'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {calendarFilter === 'saved'
                  ? 'Switch to All Activities to pick events for this day, or add a new activity manually.'
                  : 'Tap another day on the calendar, or use Add Activity to post an event.'}
              </p>
            </div>
            {calendarFilter === 'saved' && (
              <button
                type="button"
                onClick={() => setCalendarFilter('all')}
                className={`inline-flex items-center justify-center min-h-[48px] px-5 rounded-xl font-label text-[15px] transition-colors ${
                  highContrast
                    ? 'bg-hc-surface-low text-white border-2 border-hc-primary font-bold hover:bg-hc-surface-container'
                    : 'bg-white text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container-low'
                }`}
              >
                Show All Activities
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {dayActivities.map((ev) => {
              const saved = isSaved(ev.id);
              return (
                <article
                  key={ev.id}
                  className={`w-full rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 transition-colors ${
                    highContrast
                      ? saved
                        ? 'bg-hc-surface-lowest border-2 border-hc-primary'
                        : 'bg-hc-surface-lowest border-2 border-hc-outline'
                      : saved
                      ? 'bg-white border border-light-primary shadow-sm'
                      : 'bg-white border border-light-outline-variant'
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
                    className="flex flex-col gap-1.5 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-lg"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3
                        className={`font-title text-[18px] leading-[24px] font-bold text-balance ${
                          highContrast ? 'text-white' : 'text-light-on-surface'
                        }`}
                      >
                        {ev.title}
                      </h3>
                      <div className="flex items-center gap-2 shrink-0">
                        {ev.isManual && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-[12px] whitespace-nowrap ${
                              highContrast
                                ? 'bg-hc-secondary text-hc-on-secondary border-2 border-white font-bold'
                                : 'bg-light-secondary-container text-light-on-secondary-container font-semibold'
                            }`}
                          >
                            <Edit3 className="w-3 h-3" aria-hidden="true" />
                            <span>Added</span>
                          </span>
                        )}
                        <span
                          aria-hidden="true"
                          className={`inline-flex items-center justify-center w-9 h-9 rounded-full ${
                            highContrast
                              ? 'bg-hc-surface-low text-hc-primary border-2 border-hc-outline'
                              : 'bg-light-surface-container-low text-light-primary'
                          }`}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    <p
                      className={`font-mono text-[14px] tabular-nums ${
                        highContrast
                          ? 'font-bold text-hc-primary'
                          : 'font-medium text-light-primary'
                      }`}
                    >
                      {ev.time} · {ev.location}
                    </p>

                    {ev.notes && (
                      <p
                        className={`font-body text-[15px] leading-[22px] line-clamp-2 text-pretty ${
                          highContrast
                            ? 'text-hc-on-surface font-semibold'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {ev.notes}
                      </p>
                    )}
                  </div>

                  {/* Action Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => toggleSave(ev.id)}
                      aria-pressed={saved}
                      className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl font-label text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        highContrast
                          ? saved
                            ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold hover:bg-white hover:text-light-primary focus-visible:outline-hc-primary'
                            : 'bg-hc-surface-low text-white border-2 border-hc-primary font-bold hover:bg-hc-primary hover:text-hc-on-primary focus-visible:outline-hc-primary'
                          : saved
                          ? 'bg-light-primary text-white font-semibold hover:bg-light-primary-container focus-visible:outline-light-primary'
                          : 'bg-light-surface-container-low text-light-primary border border-light-primary/30 font-semibold hover:bg-light-surface-variant focus-visible:outline-light-primary'
                      }`}
                    >
                      {saved ? (
                        <>
                          <BookmarkCheck className="w-5 h-5" aria-hidden="true" />
                          <span>Saved to My Calendar</span>
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-5 h-5" aria-hidden="true" />
                          <span>Save to My Calendar</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => openDetailModal(ev)}
                      className={`inline-flex items-center justify-center min-h-[48px] px-5 rounded-xl font-label text-[15px] transition-colors whitespace-nowrap ${
                        highContrast
                          ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
                          : 'bg-white text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container-low'
                      }`}
                    >
                      Details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
