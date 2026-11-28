import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ICON_MAP = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

export default function ToastNotification() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6"
    >
      {toasts.map((toast) => {
        const Icon = ICON_MAP[toast.type] || Info;
        const accentClass =
          toast.type === 'error'
            ? 'border-accent bg-accentSoft text-textPrimary'
            : 'border-borderStrong bg-bgSurface text-textPrimary';

        return (
          <div
            key={toast.id}
            role="status"
            className={`flex items-center gap-3 rounded-card border-2 px-4 py-3 text-sm font-medium shadow-[3px_3px_0px_#111111] ${accentClass}`}
          >
            <Icon className="h-4 w-4 shrink-0 text-accent" />
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-textSecondary transition hover:bg-bgSecondary hover:text-textPrimary"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
