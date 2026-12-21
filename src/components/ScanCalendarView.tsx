import React, { useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  CalendarDays,
  Camera,
  CheckCircle2,
  FileUp,
  Upload,
  X,
} from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { PRINTED_CALENDAR_IMAGE_URL, ScannedEvent } from '../data/activities';

type WeekFilter = 'all' | '1' | '2' | '3';

const WEEK_CHIPS: { id: WeekFilter; label: string }[] = [
  { id: 'all', label: 'All Weeks' },
  { id: '1', label: 'Nov 1–7' },
  { id: '2', label: 'Nov 8–14' },
  { id: '3', label: 'Nov 15–30' },
];

export function ScanCalendarView() {
  const {
    scannedEvents,
    updateScannedEvent,
    deleteScannedEvent,
    publishScannedEvents,
    highContrast,
  } = useCalendar();

  const [previewSrc, setPreviewSrc] = useState<string>(PRINTED_CALENDAR_IMAGE_URL);
  const [imgFailed, setImgFailed] = useState<boolean>(false);
  const [weekFilter, setWeekFilter] = useState<WeekFilter>('all');
  const [publishedCount, setPublishedCount] = useState<number | null>(null);

  const [editing, setEditing] = useState<ScannedEvent | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDay, setEditDay] = useState(11);
  const [editTime, setEditTime] = useState('');
  const [editLocation, setEditLocation] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredEvents = useMemo(() => {
    if (weekFilter === 'all') return scannedEvents;
    if (weekFilter === '1') return scannedEvents.filter((e) => e.day >= 1 && e.day <= 7);
    if (weekFilter === '2') return scannedEvents.filter((e) => e.day >= 8 && e.day <= 14);
    return scannedEvents.filter((e) => e.day >= 15);
  }, [scannedEvents, weekFilter]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setPreviewSrc(ev.target.result);
        setImgFailed(false);
        setPublishedCount(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const openEdit = (ev: ScannedEvent) => {
    setEditing(ev);
    setEditTitle(ev.title);
    setEditDay(ev.day);
    setEditTime(ev.time);
    setEditLocation(ev.location);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateScannedEvent({
      ...editing,
      title: editTitle.trim() || editing.title,
      day: Math.min(30, Math.max(1, editDay || editing.day)),
      time: editTime.trim() || editing.time,
      location: editLocation.trim() || editing.location,
    });
    setEditing(null);
  };

  const handleDeleteEdit = () => {
    if (!editing) return;
    deleteScannedEvent(editing.id);
    setEditing(null);
  };

  const handlePublish = () => {
    const count = publishScannedEvents();
    setPublishedCount(count);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const inputClass = highContrast
    ? 'min-h-[48px] px-3.5 py-2.5 rounded-xl bg-hc-surface-low border-2 border-hc-outline text-white font-body text-[15px] font-semibold focus:border-hc-primary focus:outline-none'
    : 'min-h-[44px] px-3.5 py-2 rounded-xl bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-[15px] focus:border-light-primary focus:outline-none';

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full">
      {/* Publish Confirmation Banner */}
      {publishedCount !== null && (
        <div
          role="status"
          className={`rounded-2xl p-4 sm:p-5 flex items-start gap-3 ${
            highContrast
              ? 'bg-hc-surface-lowest border-2 border-hc-primary text-white'
              : 'bg-light-surface-variant border border-light-primary text-light-on-surface'
          }`}
        >
          <CheckCircle2
            className={`w-6 h-6 shrink-0 ${highContrast ? 'text-hc-primary' : 'text-light-primary'}`}
            aria-hidden="true"
          />
          <div className="flex flex-col gap-0.5">
            <h2 className="font-title text-[16px] font-bold">
              November 2026 Calendar Published
            </h2>
            <p
              className={`font-body text-[15px] ${
                highContrast ? 'text-hc-on-surface font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              All {publishedCount} reviewed activities are now live on the resident calendar.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Step 1: Capture or Upload Photo */}
        <section
          aria-label="Calendar photo capture"
          className={`lg:col-span-5 rounded-2xl p-5 flex flex-col gap-4 ${
            highContrast
              ? 'bg-hc-surface-lowest border-2 border-hc-outline'
              : 'bg-white border border-light-outline-variant shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              className={`font-title text-[18px] font-bold ${
                highContrast ? 'text-white' : 'text-light-on-surface'
              }`}
            >
              1. Printed Calendar Photo
            </h2>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-[12px] shrink-0 ${
                highContrast
                  ? 'bg-hc-surface-low text-hc-primary border-2 border-hc-primary font-bold'
                  : 'bg-light-surface-variant text-light-on-surface font-semibold'
              }`}
            >
              <BadgeCheck
                className={`w-3.5 h-3.5 ${highContrast ? 'text-hc-primary' : 'text-light-primary'}`}
                aria-hidden="true"
              />
              <span>Nov 2026 Read</span>
            </span>
          </div>

          <div
            className={`rounded-xl overflow-hidden ${
              highContrast
                ? 'border-2 border-hc-outline bg-hc-surface-low'
                : 'border border-light-outline-variant bg-light-surface-container-low'
            }`}
          >
            {imgFailed ? (
              <div className="w-full h-56 sm:h-64 flex flex-col items-center justify-center gap-2 p-6 text-center">
                <CalendarDays
                  className={`w-10 h-10 ${highContrast ? 'text-hc-primary' : 'text-light-primary'}`}
                  aria-hidden="true"
                />
                <span className="font-headline text-[18px] font-bold">
                  November 2026 Printed Sheet
                </span>
                <span
                  className={`font-body text-[14px] ${
                    highContrast ? 'text-hc-on-surface' : 'text-light-on-surface-variant'
                  }`}
                >
                  Blue Palms Village at Fletcher · Upload a new photo to preview
                </span>
              </div>
            ) : (
              <img
                src={previewSrc}
                alt="Printed November 2026 activities calendar for Blue Palms Village at Fletcher"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-56 sm:h-64 object-cover"
              />
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Choose printed calendar photo"
          />

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[48px] px-3 rounded-xl font-label text-[15px] transition-colors ${
                highContrast
                  ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
                  : 'bg-white text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container-low'
              }`}
            >
              <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Take Photo</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[48px] px-3 rounded-xl font-label text-[15px] transition-colors ${
                highContrast
                  ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
                  : 'bg-white text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container-low'
              }`}
            >
              <FileUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Upload Photo</span>
            </button>
          </div>
        </section>

        {/* Step 2: Review Extracted Events */}
        <section
          aria-label="Review extracted activities"
          className="lg:col-span-7 flex flex-col gap-4"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h2
              className={`font-title text-[18px] font-bold ${
                highContrast ? 'text-white' : 'text-light-on-surface'
              }`}
            >
              2. Review Extracted Events
            </h2>
            <span
              className={`font-label text-[13px] tabular-nums ${
                highContrast
                  ? 'font-bold text-hc-primary'
                  : 'font-semibold text-light-on-surface-variant'
              }`}
            >
              {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} · Nov 2026
            </span>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter extracted week"
          >
            {WEEK_CHIPS.map((chip) => {
              const active = weekFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setWeekFilter(chip.id)}
                  className={`inline-flex items-center justify-center min-h-[38px] px-4 rounded-full font-label text-[13px] whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? highContrast
                        ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold'
                        : 'bg-light-primary text-white font-semibold'
                      : highContrast
                      ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
                      : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3">
            {filteredEvents.map((ev) => (
              <article
                key={ev.id}
                className={`rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 ${
                  highContrast
                    ? 'bg-hc-surface-lowest border-2 border-hc-outline'
                    : 'bg-white border border-light-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <span
                    className={`font-mono text-[14px] tabular-nums ${
                      highContrast
                        ? 'text-hc-primary font-bold'
                        : 'text-light-primary font-medium'
                    }`}
                  >
                    Nov {ev.day} · {ev.time}
                  </span>
                  <h3
                    className={`font-title text-[16px] font-bold text-balance ${
                      highContrast ? 'text-white' : 'text-light-on-surface'
                    }`}
                  >
                    {ev.title}
                  </h3>
                  <span
                    className={`font-body text-[14px] ${
                      highContrast
                        ? 'text-hc-on-surface font-semibold'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {ev.location}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openEdit(ev)}
                  className={`inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl font-label text-[14px] shrink-0 transition-colors ${
                    highContrast
                      ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
                      : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container'
                  }`}
                >
                  Edit
                </button>
              </article>
            ))}
          </div>

          {/* Publish Action */}
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handlePublish}
              className={`w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-xl font-label text-[15px] transition-colors ${
                highContrast
                  ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold hover:bg-white hover:text-light-primary'
                  : 'bg-light-primary text-white font-semibold hover:bg-light-primary-container'
              }`}
            >
              <Upload className="w-5 h-5" aria-hidden="true" />
              <span>Publish to Resident Calendar</span>
            </button>
            <p
              className={`font-body text-[14px] text-center text-pretty ${
                highContrast ? 'text-hc-on-surface font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              Residents can still add mid-month announcements manually on their phone.
            </p>
          </div>
        </section>
      </div>

      {/* Edit Extracted Event Modal */}
      {editing && (
        <div
          className={`fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4 ${
            highContrast ? 'bg-hc-surface-lowest/85' : 'bg-light-on-surface/50 backdrop-blur-[2px]'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <div
            className={`w-full max-w-md rounded-3xl p-6 flex flex-col gap-5 ${
              highContrast
                ? 'bg-hc-surface-lowest border-2 border-hc-primary text-white'
                : 'bg-white border border-light-outline-variant text-light-on-surface shadow-xl'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 id="edit-modal-title" className="font-headline text-[20px] font-bold">
                Fix Scanned Activity
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close edit dialog"
                className={`inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0 ${
                  highContrast
                    ? 'bg-hc-surface-low text-white border-2 border-hc-outline hover:border-hc-primary'
                    : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="scan-edit-title"
                  className={`font-label text-[13px] ${highContrast ? 'font-bold' : 'font-semibold'}`}
                >
                  Activity Name
                </label>
                <input
                  id="scan-edit-title"
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="scan-edit-day"
                    className={`font-label text-[13px] ${highContrast ? 'font-bold' : 'font-semibold'}`}
                  >
                    Day (Nov)
                  </label>
                  <input
                    id="scan-edit-day"
                    type="number"
                    min={1}
                    max={30}
                    required
                    value={editDay}
                    onChange={(e) => setEditDay(Number(e.target.value))}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="scan-edit-time"
                    className={`font-label text-[13px] ${highContrast ? 'font-bold' : 'font-semibold'}`}
                  >
                    Time
                  </label>
                  <input
                    id="scan-edit-time"
                    type="text"
                    required
                    value={editTime}
                    onChange={(e) => setEditTime(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="scan-edit-location"
                  className={`font-label text-[13px] ${highContrast ? 'font-bold' : 'font-semibold'}`}
                >
                  Location
                </label>
                <input
                  id="scan-edit-location"
                  type="text"
                  required
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDeleteEdit}
                  className={`inline-flex items-center justify-center min-h-[48px] px-4 rounded-xl font-label text-[15px] ${
                    highContrast
                      ? 'bg-hc-error-container text-white border-2 border-hc-error font-bold'
                      : 'bg-white text-light-error border border-light-outline-variant font-semibold hover:bg-light-error-container'
                  }`}
                >
                  Remove
                </button>
                <button
                  type="submit"
                  className={`inline-flex items-center justify-center min-h-[48px] px-4 rounded-xl font-label text-[15px] ${
                    highContrast
                      ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold'
                      : 'bg-light-primary text-white font-semibold hover:bg-light-primary-container'
                  }`}
                >
                  Save Fix
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
