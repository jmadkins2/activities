/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CalendarProvider, useCalendar } from './context/CalendarContext';
import { AppHeader } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import { MonthlyCalendarView } from './components/MonthlyCalendarView';
import { PersonalizedScheduleView } from './components/PersonalizedScheduleView';
import { MySavedView } from './components/MySavedView';
import { ScanCalendarView } from './components/ScanCalendarView';
import { PortalSyncView } from './components/PortalSyncView';
import { ActivityDetailsModal } from './components/ActivityDetailsModal';
import { AddActivityModal } from './components/AddActivityModal';

function AppShell() {
  const { activeView, highContrast } = useCalendar();

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors ${
        highContrast
          ? 'bg-hc-surface text-white'
          : 'bg-light-surface text-light-on-surface'
      }`}
    >
      <AppHeader />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 lg:px-8 py-6 pb-24 lg:pb-12">
        {activeView === 'calendar' && <MonthlyCalendarView />}
        {activeView === 'schedule' && <PersonalizedScheduleView />}
        {activeView === 'saved' && <MySavedView />}
        {activeView === 'scan' && <ScanCalendarView />}
        {activeView === 'sync' && <PortalSyncView />}
      </main>

      <BottomNav />
      <ActivityDetailsModal />
      <AddActivityModal />
    </div>
  );
}

export default function App() {
  return (
    <CalendarProvider>
      <AppShell />
    </CalendarProvider>
  );
}
