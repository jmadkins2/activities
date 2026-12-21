import React from 'react';
import { Bookmark, Calendar, CalendarCheck2, RefreshCw, ScanLine } from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { AppView } from '../data/activities';

const TABS: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'schedule', label: 'Schedule', icon: CalendarCheck2 },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'scan', label: 'Scan', icon: ScanLine },
  { id: 'sync', label: 'Sync', icon: RefreshCw },
];

export function BottomNav() {
  const { activeView, setActiveView, savedIds, highContrast } = useCalendar();

  return (
    <nav
      aria-label="Mobile navigation"
      className={
        highContrast
          ? 'lg:hidden fixed bottom-0 left-0 right-0 z-20 bg-hc-surface-lowest border-t-2 border-hc-primary'
          : 'lg:hidden fixed bottom-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-md border-t border-light-outline-variant shadow-[0_-2px_10px_rgba(0,0,0,0.04)]'
      }
    >
      <div className="grid grid-cols-5 h-16 max-w-xl mx-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors focus-visible:outline-2 focus-visible:outline-inset ${
                highContrast
                  ? active
                    ? 'text-hc-primary bg-hc-surface-low focus-visible:outline-hc-primary'
                    : 'text-white/80 hover:text-hc-primary focus-visible:outline-hc-primary'
                  : active
                  ? 'text-light-primary focus-visible:outline-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary focus-visible:outline-light-primary'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <Icon
                  className={`w-5 h-5 ${
                    active && tab.id === 'saved'
                      ? highContrast
                        ? 'fill-hc-primary'
                        : 'fill-light-primary'
                      : ''
                  }`}
                />
                {tab.id === 'saved' && savedIds.length > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full text-[10px] leading-4 font-bold tabular-nums text-center ${
                      highContrast
                        ? 'bg-hc-primary text-hc-on-primary'
                        : 'bg-light-primary text-white'
                    }`}
                  >
                    {savedIds.length}
                  </span>
                )}
              </div>
              <span
                className={`font-label text-[11px] leading-tight tracking-tight whitespace-nowrap ${
                  active || highContrast ? 'font-bold' : 'font-semibold'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
