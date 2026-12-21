import React from 'react';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CalendarCheck2,
  Contrast,
  Plus,
  RefreshCw,
  ScanLine,
} from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { AppView } from '../data/activities';

const NAV_ITEMS: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'schedule', label: 'Schedule', icon: CalendarCheck2 },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'scan', label: 'Scan', icon: ScanLine },
  { id: 'sync', label: 'Portal Sync', icon: RefreshCw },
];

const VIEW_TITLES: Record<AppView, string> = {
  calendar: 'November 2026',
  schedule: 'Personalized Schedule',
  saved: 'My Saved Activities',
  scan: 'Scan Printed Calendar',
  sync: 'Community Portal Sync',
};

export function AppHeader() {
  const {
    activeView,
    setActiveView,
    savedIds,
    highContrast,
    toggleHighContrast,
    openAddModal,
    calendarFilter,
    setCalendarFilter,
  } = useCalendar();

  const isHome = activeView === 'calendar';

  return (
    <header
      className={
        highContrast
          ? 'sticky top-0 z-20 bg-light-primary text-white border-b-2 border-hc-primary'
          : 'sticky top-0 z-20 bg-light-primary text-white shadow-sm'
      }
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-3.5 pb-3 flex flex-col gap-3">
        {/* Top Row */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {!isHome && (
              <button
                type="button"
                onClick={() => setActiveView('calendar')}
                aria-label="Back to Monthly Activities Calendar"
                className={
                  highContrast
                    ? 'inline-flex items-center justify-center w-11 h-11 rounded-xl bg-hc-surface-lowest text-white border-2 border-hc-primary shrink-0 transition-colors hover:bg-hc-primary hover:text-hc-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                    : 'inline-flex items-center justify-center w-11 h-11 rounded-xl bg-light-primary-container text-white border border-white/25 shrink-0 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                }
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
            <div className="flex flex-col min-w-0">
              <span
                className={
                  highContrast
                    ? 'font-label text-[13px] leading-[18px] font-bold text-hc-primary truncate'
                    : 'font-label text-[13px] leading-[18px] font-semibold text-light-inverse-primary truncate'
                }
              >
                Blue Palms Village at Fletcher
              </span>
              <h1
                className={
                  highContrast
                    ? 'font-display text-[22px] sm:text-[28px] leading-tight font-bold text-white truncate'
                    : 'font-display text-[22px] sm:text-[28px] leading-tight font-bold text-white truncate'
                }
              >
                {VIEW_TITLES[activeView]}
              </h1>
            </div>
          </div>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-6 text-[15px] font-semibold"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    active
                      ? highContrast
                        ? 'text-hc-primary border-hc-primary font-bold'
                        : 'text-white border-light-inverse-primary'
                      : highContrast
                      ? 'text-white/90 border-transparent hover:text-hc-primary hover:border-hc-primary/60'
                      : 'text-white/80 border-transparent hover:text-white hover:border-white/50'
                  }`}
                >
                  {item.label}
                  {item.id === 'saved' ? ` (${savedIds.length})` : ''}
                </button>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              aria-label={highContrast ? 'Switch to standard theme' : 'Switch to high contrast theme'}
              title={highContrast ? 'Standard Contrast' : 'High Contrast'}
              className={
                highContrast
                  ? 'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl bg-hc-surface-lowest text-hc-primary border-2 border-hc-primary font-label text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors hover:bg-hc-primary hover:text-hc-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                  : 'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl bg-light-primary-container text-white border border-white/25 font-label text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
              }
            >
              <Contrast className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{highContrast ? 'High Contrast' : 'Contrast'}</span>
            </button>

            {isHome ? (
              <button
                type="button"
                onClick={openAddModal}
                className={
                  highContrast
                    ? 'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-hc-primary text-hc-on-primary border-2 border-white font-label text-[15px] font-bold whitespace-nowrap shrink-0 transition-colors hover:bg-white hover:text-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                    : 'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-white text-light-primary font-label text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                }
              >
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Add Activity</span>
              </button>
            ) : activeView === 'sync' ? (
              <span
                className={
                  highContrast
                    ? 'inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-hc-surface-lowest text-hc-primary border-2 border-hc-primary font-label text-[13px] font-bold whitespace-nowrap shrink-0'
                    : 'inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-light-primary-container text-white border border-white/25 font-label text-[13px] font-semibold whitespace-nowrap shrink-0'
                }
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Auto</span>
              </span>
            ) : (activeView === 'saved' || activeView === 'schedule') ? (
              <span
                className={
                  highContrast
                    ? 'inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-hc-surface-lowest text-white border-2 border-hc-primary font-label text-[13px] font-bold tabular-nums whitespace-nowrap shrink-0'
                    : 'inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-light-primary-container text-white font-label text-[13px] font-semibold tabular-nums whitespace-nowrap shrink-0'
                }
              >
                <Bookmark className={`w-3.5 h-3.5 ${highContrast ? 'text-hc-primary fill-hc-primary' : 'text-light-inverse-primary fill-light-inverse-primary'}`} aria-hidden="true" />
                <span>{savedIds.length}</span>
              </span>
            ) : null}
          </div>
        </div>

        {/* Filter Chips Row on Calendar View (matches Stitch mobile header) */}
        {isHome && (
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5" role="tablist" aria-label="Calendar view filter">
            <button
              type="button"
              role="tab"
              aria-selected={calendarFilter === 'all'}
              onClick={() => setCalendarFilter('all')}
              className={`inline-flex items-center justify-center min-h-[40px] px-4 py-1.5 rounded-full font-label text-[13px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                calendarFilter === 'all'
                  ? highContrast
                    ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold'
                    : 'bg-white text-light-primary font-semibold'
                  : highContrast
                  ? 'bg-hc-surface-lowest text-white border-2 border-hc-primary font-bold hover:bg-hc-surface-container'
                  : 'bg-light-primary-container text-white border border-white/25 font-semibold hover:bg-white/15'
              }`}
            >
              All Activities
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={calendarFilter === 'saved'}
              onClick={() => setCalendarFilter('saved')}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full font-label text-[13px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                calendarFilter === 'saved'
                  ? highContrast
                    ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold'
                    : 'bg-white text-light-primary font-semibold'
                  : highContrast
                  ? 'bg-hc-surface-lowest text-white border-2 border-hc-primary font-bold hover:bg-hc-surface-container'
                  : 'bg-light-primary-container text-white border border-white/25 font-semibold hover:bg-white/15'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${
                  calendarFilter === 'saved'
                    ? highContrast
                      ? 'text-hc-on-primary fill-hc-on-primary'
                      : 'text-light-primary fill-light-primary'
                    : highContrast
                    ? 'text-hc-primary fill-hc-primary'
                    : 'text-light-inverse-primary fill-light-inverse-primary'
                }`}
                aria-hidden="true"
              />
              <span>My Saved ({savedIds.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView('schedule')}
              className={`hidden sm:inline-flex lg:hidden items-center justify-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full font-label text-[13px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                highContrast
                  ? 'bg-hc-surface-lowest text-white border-2 border-hc-primary font-bold hover:bg-hc-surface-container'
                  : 'bg-light-primary-container text-white border border-white/25 font-semibold hover:bg-white/15'
              }`}
            >
              <CalendarCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Schedule View</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
