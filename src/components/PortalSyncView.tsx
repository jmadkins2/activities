import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  CloudCheck,
  CloudDownload,
  Globe,
  RefreshCw,
} from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { PORTAL_HIGHLIGHT_IDS } from '../data/activities';

export function PortalSyncView() {
  const {
    allActivities,
    lastSyncedLabel,
    setLastSyncedLabel,
    openDetailModal,
    setActiveView,
    highContrast,
  } = useCalendar();

  const [isSyncing, setIsSyncing] = useState(false);
  const [progress, setProgress] = useState(100);

  const highlights = useMemo(() => {
    return PORTAL_HIGHLIGHT_IDS.map((id) => allActivities.find((ev) => ev.id === id)).filter(
      (ev): ev is NonNullable<typeof ev> => Boolean(ev)
    );
  }, [allActivities]);

  const handleCheckUpdates = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setProgress(35);
    window.setTimeout(() => {
      setProgress(100);
      setIsSyncing(false);
      setLastSyncedLabel('Synced just now');
    }, 650);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Auto-Sync Visual Indicator Card */}
        <section
          aria-label="Automatic portal download status"
          className={`lg:col-span-7 rounded-2xl p-5 sm:p-6 flex flex-col gap-5 ${
            highContrast
              ? 'bg-hc-surface-lowest border-2 border-hc-primary'
              : 'bg-white border border-light-outline-variant shadow-sm'
          }`}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                highContrast
                  ? 'bg-hc-surface-low border-2 border-hc-primary text-hc-primary'
                  : 'bg-light-surface-variant text-light-primary'
              }`}
            >
              {isSyncing ? (
                <CloudDownload className="w-6 h-6" aria-hidden="true" />
              ) : (
                <CloudCheck className="w-6 h-6" aria-hidden="true" />
              )}
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span
                className={`font-label text-[13px] ${
                  highContrast ? 'text-hc-primary font-bold' : 'text-light-primary font-semibold'
                }`}
              >
                Automatic Launch Sync
              </span>
              <h2
                className={`font-headline text-[22px] font-bold text-balance ${
                  highContrast ? 'text-white' : 'text-light-on-surface'
                }`}
              >
                {isSyncing ? 'Downloading Latest Calendar...' : 'Calendar Up to Date'}
              </h2>
            </div>
          </div>

          {/* Portal Source Bar */}
          <div
            className={`rounded-xl px-4 py-3 flex items-center justify-between gap-3 ${
              highContrast
                ? 'bg-hc-surface-low border-2 border-hc-outline'
                : 'bg-light-surface-container-low border border-light-outline-variant'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Globe
                className={`w-4 h-4 shrink-0 ${
                  highContrast ? 'text-hc-primary' : 'text-light-primary'
                }`}
                aria-hidden="true"
              />
              <span
                className={`font-mono text-[14px] truncate ${
                  highContrast ? 'text-white font-bold' : 'text-light-on-surface'
                }`}
              >
                bluepalmsvillage.com/calendar
              </span>
            </div>
            <span
              className={`font-label text-[12px] shrink-0 ${
                highContrast ? 'text-hc-primary font-bold' : 'text-light-primary font-semibold'
              }`}
            >
              Connected
            </span>
          </div>

          {/* Progress Bar */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-body text-[15px] ${
                  highContrast ? 'text-hc-on-surface font-semibold' : 'text-light-on-surface-variant'
                }`}
              >
                {isSyncing
                  ? 'Fetching November 2026 from community portal...'
                  : 'Downloaded November 2026 on app launch'}
              </span>
              <span
                className={`font-mono text-[14px] tabular-nums shrink-0 ${
                  highContrast ? 'text-hc-primary font-bold' : 'text-light-primary font-medium'
                }`}
              >
                {progress}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Calendar download progress"
              className={`w-full h-2.5 rounded-full overflow-hidden ${
                highContrast ? 'bg-hc-surface-high border border-hc-outline' : 'bg-light-surface-container'
              }`}
            >
              <div
                style={{ width: `${progress}%` }}
                className={`h-full rounded-full transition-all duration-300 ${
                  highContrast ? 'bg-hc-primary' : 'bg-light-primary'
                }`}
              />
            </div>
          </div>

          {/* Checklist */}
          <div
            className={`flex flex-col gap-2.5 pt-4 border-t ${
              highContrast ? 'border-hc-outline-variant' : 'border-light-outline-variant'
            }`}
          >
            {[
              'Connected to Blue Palms community website',
              `Downloaded ${allActivities.length} November 2026 activities`,
              'Saved on your phone — no manual scanning needed',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 ${
                    highContrast ? 'text-hc-primary' : 'text-light-primary'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`font-body text-[15px] ${
                    highContrast ? 'text-white font-semibold' : 'text-light-on-surface'
                  }`}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Check for Updates Button */}
          <button
            type="button"
            disabled={isSyncing}
            onClick={handleCheckUpdates}
            className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl font-label text-[15px] transition-colors disabled:opacity-60 ${
              highContrast
                ? 'bg-hc-surface-low text-white border-2 border-hc-primary font-bold hover:bg-hc-primary hover:text-hc-on-primary'
                : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container'
            }`}
          >
            <RefreshCw
              className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''} ${
                highContrast ? 'text-hc-primary' : 'text-light-primary'
              }`}
              aria-hidden="true"
            />
            <span>{isSyncing ? 'Checking Portal...' : 'Check Portal for Updates'}</span>
          </button>
        </section>

        {/* Synced Schedule Summary & Highlights */}
        <section
          aria-label="Synced schedule overview"
          className="lg:col-span-5 flex flex-col gap-4"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h2
              className={`font-headline text-[20px] font-bold ${
                highContrast ? 'text-white' : 'text-light-on-surface'
              }`}
            >
              Latest Portal Highlights
            </h2>
            <span
              className={`font-label text-[13px] tabular-nums ${
                highContrast
                  ? 'text-hc-primary font-bold'
                  : 'text-light-on-surface-variant font-semibold'
              }`}
            >
              {lastSyncedLabel}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div
              className={`rounded-2xl p-4 flex flex-col gap-1 ${
                highContrast
                  ? 'bg-hc-surface-lowest border-2 border-hc-outline'
                  : 'bg-light-surface-container-low border border-light-outline-variant'
              }`}
            >
              <span
                className={`font-label text-[13px] ${
                  highContrast
                    ? 'text-hc-on-surface font-bold'
                    : 'text-light-on-surface-variant font-semibold'
                }`}
              >
                Activities Synced
              </span>
              <span
                className={`font-display text-[28px] leading-tight font-bold tabular-nums ${
                  highContrast ? 'text-hc-primary' : 'text-light-primary'
                }`}
              >
                {allActivities.length}
              </span>
            </div>
            <div
              className={`rounded-2xl p-4 flex flex-col gap-1 ${
                highContrast
                  ? 'bg-hc-surface-lowest border-2 border-hc-outline'
                  : 'bg-light-surface-container-low border border-light-outline-variant'
              }`}
            >
              <span
                className={`font-label text-[13px] ${
                  highContrast
                    ? 'text-hc-on-surface font-bold'
                    : 'text-light-on-surface-variant font-semibold'
                }`}
              >
                Schedule Month
              </span>
              <span
                className={`font-headline text-[22px] leading-tight font-bold ${
                  highContrast ? 'text-white' : 'text-light-on-surface'
                }`}
              >
                Nov 2026
              </span>
            </div>
          </div>

          <div
            className={`rounded-2xl p-4 flex flex-col ${
              highContrast
                ? 'bg-hc-surface-lowest border-2 border-hc-outline'
                : 'bg-white border border-light-outline-variant'
            }`}
          >
            {highlights.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => openDetailModal(ev)}
                className={`w-full flex items-center justify-between gap-3 py-3 text-left transition-colors ${
                  idx > 0
                    ? highContrast
                      ? 'border-t-2 border-hc-outline-variant'
                      : 'border-t border-light-outline-variant'
                    : ''
                } ${highContrast ? 'hover:text-hc-primary' : 'hover:opacity-80'}`}
              >
                <span
                  className={`font-title text-[16px] font-bold truncate ${
                    highContrast ? 'text-white' : 'text-light-on-surface'
                  }`}
                >
                  {ev.title.replace(' - Channel 16', '')}
                </span>
                <span
                  className={`font-mono text-[13px] tabular-nums whitespace-nowrap shrink-0 ${
                    highContrast
                      ? 'text-hc-primary font-bold'
                      : 'text-light-primary font-medium'
                  }`}
                >
                  Nov {ev.day} · {ev.time}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() => setActiveView('calendar')}
              className={`w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-xl font-label text-[15px] transition-colors ${
                highContrast
                  ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold hover:bg-white hover:text-light-primary'
                  : 'bg-light-primary text-white font-semibold hover:bg-light-primary-container'
              }`}
            >
              <Calendar className="w-5 h-5" aria-hidden="true" />
              <span>Open Monthly Calendar</span>
            </button>
            <p
              className={`font-body text-[14px] text-center text-pretty ${
                highContrast ? 'text-hc-on-surface font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              Your calendar updates automatically whenever you open the app.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
