import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { getDayLabel } from '../data/activities';

export function AddActivityModal() {
  const { isAddModalOpen, closeAddModal, selectedDay, addManualActivity, highContrast } =
    useCalendar();

  const [title, setTitle] = useState('');
  const [day, setDay] = useState(selectedDay);
  const [time, setTime] = useState('3:30 PM');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isAddModalOpen) {
      setTitle('');
      setDay(selectedDay);
      setTime('3:30 PM');
      setLocation('');
      setNotes('');
      setTimeout(() => titleInputRef.current?.focus(), 20);
    }
  }, [isAddModalOpen, selectedDay]);

  useEffect(() => {
    if (!isAddModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAddModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAddModalOpen, closeAddModal]);

  if (!isAddModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;
    addManualActivity({ title, day, time, location, notes });
    closeAddModal();
  };

  const inputClass = highContrast
    ? 'min-h-[48px] px-3.5 py-2.5 rounded-xl bg-hc-surface-low border-2 border-hc-outline text-white placeholder:text-hc-on-surface-variant font-body text-[15px] font-semibold focus:border-hc-primary focus:outline-none'
    : 'min-h-[44px] px-3.5 py-2 rounded-xl bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/70 font-body text-[15px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none';

  const labelClass = highContrast
    ? 'font-label text-[13px] font-bold text-white'
    : 'font-label text-[13px] font-semibold text-light-on-surface';

  return (
    <div
      className={`fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4 ${
        highContrast ? 'bg-hc-surface-lowest/85' : 'bg-light-on-surface/50 backdrop-blur-[2px]'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAddModal();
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
          <h2
            id="add-modal-title"
            className={`font-headline text-[22px] font-bold ${
              highContrast ? 'text-white' : 'text-light-on-surface'
            }`}
          >
            Add a New Activity
          </h2>
          <button
            type="button"
            onClick={closeAddModal}
            aria-label="Close add activity form"
            className={`inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
              highContrast
                ? 'bg-hc-surface-low text-white border-2 border-hc-outline hover:border-hc-primary focus-visible:outline-hc-primary'
                : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container focus-visible:outline-light-primary'
            }`}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="add-input-title" className={labelClass}>
              Activity Name
            </label>
            <input
              ref={titleInputRef}
              id="add-input-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Afternoon Tea in the Courtyard"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="add-input-day" className={labelClass}>
                Day in November
              </label>
              <select
                id="add-input-day"
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className={inputClass}
              >
                {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    {getDayLabel(d)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="add-input-time" className={labelClass}>
                Time
              </label>
              <input
                id="add-input-time"
                type="text"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="e.g., 3:30 PM"
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="add-input-location" className={labelClass}>
              Location
            </label>
            <input
              id="add-input-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Garden Courtyard"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="add-input-notes" className={labelClass}>
              Notes (optional)
            </label>
            <input
              id="add-input-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Bring a sweater"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={closeAddModal}
              className={`inline-flex items-center justify-center min-h-[48px] px-4 rounded-xl font-label text-[15px] transition-colors ${
                highContrast
                  ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
                  : 'bg-white text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container-low'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`inline-flex items-center justify-center min-h-[48px] px-4 rounded-xl font-label text-[15px] transition-colors ${
                highContrast
                  ? 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold hover:bg-white hover:text-light-primary'
                  : 'bg-light-primary text-white font-semibold hover:bg-light-primary-container'
              }`}
            >
              Save Activity
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
