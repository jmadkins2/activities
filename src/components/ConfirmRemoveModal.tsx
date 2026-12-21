import React, { useEffect, useRef } from 'react';
import { BookmarkMinus } from 'lucide-react';
import { Activity, getShortDayLabel } from '../data/activities';
import { useCalendar } from '../context/CalendarContext';

interface ConfirmRemoveModalProps {
  activity: Activity | null;
  onCancel: () => void;
  onConfirm: (activity: Activity) => void;
}

export function ConfirmRemoveModal({ activity, onCancel, onConfirm }: ConfirmRemoveModalProps) {
  const { highContrast } = useCalendar();
  const keepBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activity) {
      keepBtnRef.current?.focus();
    }
  }, [activity?.id]);

  useEffect(() => {
    if (!activity) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activity, onCancel]);

  if (!activity) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 ${
        highContrast ? 'bg-hc-surface-lowest/85' : 'bg-light-on-surface/50 backdrop-blur-[2px]'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-remove-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        className={`w-full max-w-md rounded-3xl p-6 flex flex-col gap-5 ${
          highContrast
            ? 'bg-hc-surface-lowest border-2 border-hc-error text-white'
            : 'bg-white border border-light-outline-variant text-light-on-surface shadow-xl'
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              highContrast
                ? 'bg-hc-error-container text-white border-2 border-hc-error'
                : 'bg-light-error-container text-light-error'
            }`}
          >
            <BookmarkMinus className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <h2
              id="confirm-remove-heading"
              className={`font-headline text-[20px] font-bold text-balance ${
                highContrast ? 'text-white' : 'text-light-on-surface'
              }`}
            >
              Remove Activity?
            </h2>
            <p
              className={`font-body text-[15px] text-pretty ${
                highContrast ? 'text-hc-on-surface font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              Are you sure you want to remove this activity from your saved schedule?
            </p>
          </div>
        </div>

        <div
          className={`rounded-2xl p-4 flex flex-col gap-1 ${
            highContrast
              ? 'bg-hc-surface-low border-2 border-hc-outline'
              : 'bg-light-surface-container-low border border-light-outline-variant'
          }`}
        >
          <span
            className={`font-title text-[16px] font-bold ${
              highContrast ? 'text-white' : 'text-light-on-surface'
            }`}
          >
            {activity.title}
          </span>
          <span
            className={`font-mono text-[14px] tabular-nums ${
              highContrast ? 'text-hc-primary font-bold' : 'text-light-on-surface-variant'
            }`}
          >
            {getShortDayLabel(activity.day)} · {activity.time}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            ref={keepBtnRef}
            type="button"
            onClick={onCancel}
            className={`inline-flex items-center justify-center min-h-[48px] px-4 rounded-xl font-label text-[15px] transition-colors ${
              highContrast
                ? 'bg-hc-surface-low text-white border-2 border-hc-outline font-bold hover:border-hc-primary'
                : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-semibold hover:bg-light-surface-container'
            }`}
          >
            Keep Activity
          </button>
          <button
            type="button"
            onClick={() => onConfirm(activity)}
            className={`inline-flex items-center justify-center min-h-[48px] px-4 rounded-xl font-label text-[15px] transition-colors ${
              highContrast
                ? 'bg-hc-error-container text-white border-2 border-hc-error font-bold hover:opacity-90'
                : 'bg-light-error text-white font-semibold hover:opacity-90'
            }`}
          >
            Yes, Remove
          </button>
        </div>
      </div>
    </div>
  );
}
