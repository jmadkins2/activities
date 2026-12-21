import React, { useState } from 'react';
import {
  BookmarkMinus,
  Calendar as CalendarIcon,
  CalendarX,
  Edit3,
  Info,
  Smartphone,
} from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { Activity, getShortDayLabel } from '../data/activities';
import { ConfirmRemoveModal } from './ConfirmRemoveModal';

export function MySavedView() {
  const {
    savedActivities,
    removeSaved,
    restoreSaved,
    openDetailModal,
    setActiveView,
    highContrast,
  } = useCalendar();

  const [pendingRemove, setPendingRemove] = useState<Activity | null>(null);
  const [lastRemoved, setLastRemoved] = useState<Activity | null>(null);

  const handleConfirmRemove = (activity: Activity) => {
    removeSaved(activity.id);
    setLastRemoved(activity);
    setPendingRemove(null);
  };

  const handleUndo = () => {
    if (!lastRemoved) return;
    restoreSaved(lastRemoved.id);
    setLastRemoved(null);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      {/* Offline / Phone Storage Summary Card */}
      <section
        aria-label="Saved schedule summary"
        className={`rounded-2xl p-5 flex items-center gap-3.5 ${
          highContrast
            ? 'bg-hc-surface-lowest border-2 border-hc-outline'
            : 'bg-light-surface-container-low border border-light-outline-variant'
        }`}
      >
        <Smartphone
          className={`w-6 h-6 shrink-0 ${highContrast ? 'text-hc-primary' : 'text-light-primary'}`}
          aria-hidden="true"
        />
        <div className="flex flex-col gap-0.5">
          <h2
            className={`font-title text-[16px] font-bold ${
              highContrast ? 'text-white' : 'text-light-on-surface'
            }`}
          >
            Saved on Your Phone
          </h2>
          <p
            className={`font-body text-[15px] text-pretty ${
              highContrast ? 'text-hc-on-surface font-semibold' : 'text-light-on-surface-variant'
            }`}
          >
            November 2026 · View anytime without re-selecting.
          </p>
        </div>
      </section>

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

      {/* Chronological Saved List */}
      <section aria-label="Your saved activities" className="flex flex-col gap-4">
        <div
          className={`flex items-baseline justify-between gap-2 ${
            highContrast ? 'border-b-2 border-hc-outline-variant pb-2' : ''
          }`}
        >
          <h2
            className={`font-headline text-[22px] font-bold ${
              highContrast ? 'text-white' : 'text-light-on-surface'
            }`}
          >
            Upcoming Schedule
          </h2>
          <span
            className={`font-label text-[13px] tabular-nums ${
              highContrast
                ? 'font-bold text-hc-primary'
                : 'font-semibold text-light-on-surface-variant'
            }`}
          >
            {savedActivities.length} {savedActivities.length === 1 ? 'activity' : 'activities'}
          </span>
        </div>

        {savedActivities.length === 0 ? (
          <div
            className={`rounded-2xl p-8 flex flex-col items-center text-center gap-4 ${
              highContrast
                ? 'bg-hc-surface-lowest border-2 border-hc-outline'
                : 'bg-light-surface-container-low border border-light-outline-variant'
            }`}
          >
            <CalendarX
              className={`w-10 h-10 ${
                highContrast ? 'text-hc-primary' : 'text-light-on-surface-variant'
              }`}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1 max-w-md">
              <h3
                className={`font-title text-[18px] font-bold ${
                  highContrast ? 'text-white' : 'text-light-on-surface'
                }`}
              >
                No saved activities yet
              </h3>
              <p
                className={`font-body text-[15px] text-pretty ${
                  highContrast
                    ? 'text-hc-on-surface font-semibold'
                    : 'text-light-on-surface-variant'
                }`}
              >
                Open the monthly calendar to pick activities you want to attend, or add a new one
                manually.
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
            {savedActivities.map((ev) => (
              <article
                key={ev.id}
                className={`rounded-2xl p-5 flex flex-col gap-4 justify-between ${
                  highContrast
                    ? 'bg-hc-surface-lowest border-2 border-hc-primary'
                    : 'bg-white border border-light-primary shadow-sm'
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
                  className="flex flex-col gap-1.5 cursor-pointer text-left"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`font-mono text-[14px] tabular-nums ${
                        highContrast
                          ? 'text-hc-primary font-bold'
                          : 'text-light-primary font-medium'
                      }`}
                    >
                      {getShortDayLabel(ev.day)} · {ev.time}
                    </span>
                    {ev.isManual && (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-[12px] shrink-0 ${
                          highContrast
                            ? 'bg-hc-secondary text-hc-on-secondary border-2 border-white font-bold'
                            : 'bg-light-secondary-container text-light-on-secondary-container font-semibold'
                        }`}
                      >
                        <Edit3 className="w-3 h-3" aria-hidden="true" />
                        <span>Added</span>
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-title text-[18px] font-bold text-balance ${
                      highContrast ? 'text-white' : 'text-light-on-surface'
                    }`}
                  >
                    {ev.title}
                  </h3>
                  <p
                    className={`font-body text-[15px] ${
                      highContrast
                        ? 'text-hc-on-surface font-semibold'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {ev.location}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => openDetailModal(ev)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl font-label text-[15px] transition-colors ${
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
                    onClick={() => setPendingRemove(ev)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl font-label text-[15px] transition-colors ${
                      highContrast
                        ? 'bg-hc-error-container text-white border-2 border-hc-error font-bold hover:opacity-90'
                        : 'bg-white text-light-error border border-light-outline-variant font-semibold hover:bg-light-error-container'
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

      <ConfirmRemoveModal
        activity={pendingRemove}
        onCancel={() => setPendingRemove(null)}
        onConfirm={handleConfirmRemove}
      />
    </div>
  );
}
