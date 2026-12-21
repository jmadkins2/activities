import React, { useEffect, useRef, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkMinus,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  Edit3,
  MapPin,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useCalendar } from '../context/CalendarContext';
import { getDayLabel, getShortDayLabel } from '../data/activities';

export function ActivityDetailsModal() {
  const {
    activeDetailActivity,
    closeDetailModal,
    isSaved,
    toggleSave,
    removeSaved,
    deleteManualActivity,
    highContrast,
  } = useCalendar();

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setStatusMessage(null);
    if (activeDetailActivity) {
      closeBtnRef.current?.focus();
    }
  }, [activeDetailActivity?.id]);

  useEffect(() => {
    if (!activeDetailActivity) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDetailModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDetailActivity, closeDetailModal]);

  if (!activeDetailActivity) return null;

  const saved = isSaved(activeDetailActivity.id);

  const handleSaveToggle = () => {
    const added = toggleSave(activeDetailActivity.id);
    setStatusMessage(
      added ? 'Saved to your phone calendar.' : 'Removed from your saved activities.'
    );
  };

  const handleRemove = () => {
    removeSaved(activeDetailActivity.id);
    setStatusMessage('Removed from your saved activities.');
  };

  const handleDeleteManual = () => {
    deleteManualActivity(activeDetailActivity.id);
  };

  return (
    <div
      className={`fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4 ${
        highContrast ? 'bg-hc-surface-lowest/85' : 'bg-light-on-surface/50 backdrop-blur-[2px]'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-activity-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDetailModal();
      }}
    >
      <div
        className={`w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl p-6 flex flex-col gap-5 ${
          highContrast
            ? 'bg-hc-surface-lowest border-2 border-hc-primary text-white'
            : 'bg-white border border-light-outline-variant text-light-on-surface shadow-xl'
        }`}
      >
        {/* Top Row: Date & Time + Title + Close Button */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5 min-w-0">
            {activeDetailActivity.isManual && (
              <span
                className={`inline-flex items-center gap-1 self-start px-2.5 py-0.5 rounded-full font-label text-[12px] ${
                  highContrast
                    ? 'bg-hc-secondary text-hc-on-secondary border-2 border-white font-bold'
                    : 'bg-light-secondary-container text-light-on-secondary-container font-semibold'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added by You</span>
              </span>
            )}
            <div
              className={`inline-flex items-center gap-1.5 ${
                highContrast ? 'text-hc-primary' : 'text-light-primary'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-headline text-[16px] font-bold tracking-tight tabular-nums">
                {getShortDayLabel(activeDetailActivity.day)} · {activeDetailActivity.time}
              </span>
            </div>
            <h2
              id="modal-activity-title"
              className={`font-display text-[26px] leading-[32px] font-bold text-balance ${
                highContrast ? 'text-white' : 'text-light-on-surface'
              }`}
            >
              {activeDetailActivity.title}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeDetailModal}
            aria-label="Close activity details"
            className={`inline-flex items-center justify-center gap-1 min-h-[44px] px-3 rounded-xl font-label text-[13px] shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
              highContrast
                ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary focus-visible:outline-hc-primary'
                : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container focus-visible:outline-light-primary'
            }`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        {/* Distinct Location & Host Card */}
        <div
          className={`rounded-2xl p-4 flex items-start gap-3 ${
            highContrast
              ? 'bg-hc-surface-low border-2 border-hc-outline'
              : 'bg-light-surface-container-low border border-light-outline-variant'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              highContrast
                ? 'bg-hc-surface-lowest border-2 border-hc-primary text-hc-primary'
                : 'bg-light-surface-variant text-light-primary'
            }`}
          >
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-0.5 min-w-0">
            <span
              className={`font-label text-[12px] tracking-wide ${
                highContrast ? 'text-hc-primary font-bold' : 'text-light-on-surface-variant font-semibold'
              }`}
            >
              Location
            </span>
            <span
              className={`font-title text-[16px] font-bold ${
                highContrast ? 'text-white' : 'text-light-on-surface'
              }`}
            >
              {activeDetailActivity.location}
            </span>
            <div
              className={`inline-flex items-center gap-1.5 font-body text-[14px] mt-0.5 ${
                highContrast ? 'text-hc-on-surface font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              <User className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{activeDetailActivity.host || 'Blue Palms Village'}</span>
            </div>
            <span
              className={`font-mono text-[13px] tabular-nums mt-0.5 ${
                highContrast ? 'text-hc-on-surface-variant font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              {getDayLabel(activeDetailActivity.day)} · {activeDetailActivity.time}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1.5">
          <span
            className={`font-label text-[12px] tracking-wide ${
              highContrast ? 'text-hc-primary font-bold' : 'text-light-on-surface-variant font-semibold'
            }`}
          >
            About This Activity
          </span>
          <p
            className={`font-body text-[17px] leading-[25px] text-pretty ${
              highContrast ? 'text-white font-semibold' : 'text-light-on-surface'
            }`}
          >
            {activeDetailActivity.notes || 'No additional notes for this activity.'}
          </p>
        </div>

        {/* Status Feedback Banner */}
        {statusMessage && (
          <div
            role="status"
            className={`rounded-xl px-4 py-3 flex items-center gap-2.5 ${
              highContrast
                ? 'bg-hc-surface-low border-2 border-hc-primary text-white'
                : 'bg-light-surface-variant border border-light-primary text-light-on-surface'
            }`}
          >
            <CheckCircle2
              className={`w-5 h-5 shrink-0 ${highContrast ? 'text-hc-primary' : 'text-light-primary'}`}
              aria-hidden="true"
            />
            <span className={`font-label text-[14px] ${highContrast ? 'font-bold' : 'font-semibold'}`}>
              {statusMessage}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div
          className={`flex flex-col gap-2.5 pt-4 border-t ${
            highContrast ? 'border-hc-outline-variant' : 'border-light-outline-variant'
          }`}
        >
          <button
            type="button"
            onClick={handleSaveToggle}
            className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl font-label text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
              highContrast
                ? saved
                  ? 'bg-light-primary text-white border-2 border-hc-primary font-bold hover:bg-light-primary-container focus-visible:outline-hc-primary'
                  : 'bg-hc-primary text-hc-on-primary border-2 border-white font-bold hover:bg-white hover:text-light-primary focus-visible:outline-hc-primary'
                : saved
                ? 'bg-light-surface-variant text-light-primary border border-light-primary font-semibold hover:bg-light-outline-variant/40 focus-visible:outline-light-primary'
                : 'bg-light-primary text-white font-semibold hover:bg-light-primary-container focus-visible:outline-light-primary'
            }`}
          >
            {saved ? (
              <>
                <BookmarkCheck className="w-5 h-5" aria-hidden="true" />
                <span>Saved to Calendar</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-5 h-5" aria-hidden="true" />
                <span>Save to Calendar</span>
              </>
            )}
          </button>

          {saved && (
            <button
              type="button"
              onClick={handleRemove}
              className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl font-label text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                highContrast
                  ? 'bg-hc-error-container text-white border-2 border-hc-error font-bold hover:opacity-90 focus-visible:outline-hc-error'
                  : 'bg-light-surface-container-low text-light-error border border-light-outline-variant font-semibold hover:bg-light-error-container focus-visible:outline-light-error'
              }`}
            >
              <BookmarkMinus className="w-5 h-5" aria-hidden="true" />
              <span>Remove</span>
            </button>
          )}

          {activeDetailActivity.isManual && (
            <button
              type="button"
              onClick={handleDeleteManual}
              className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl font-label text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                highContrast
                  ? 'bg-hc-error-container text-white border-2 border-hc-error font-bold hover:opacity-90 focus-visible:outline-hc-error'
                  : 'bg-white text-light-error border border-light-outline-variant font-semibold hover:bg-light-error-container focus-visible:outline-light-error'
              }`}
            >
              <Trash2 className="w-5 h-5" aria-hidden="true" />
              <span>Delete Added Activity</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
