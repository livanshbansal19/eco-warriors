import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const styles = {
    success: {
      bg: 'bg-forest text-white border-eco-leaf/40',
      icon: <CheckCircle2 className="w-5 h-5 text-eco-leaf shrink-0" />,
    },
    error: {
      bg: 'bg-red-900 text-white border-red-400/40',
      icon: <AlertCircle className="w-5 h-5 text-red-300 shrink-0" />,
    },
    info: {
      bg: 'bg-white text-forest border-eco-mint shadow-elevated',
      icon: <Info className="w-5 h-5 text-eco-primary shrink-0" />,
    },
  };

  const active = styles[toast.type] || styles.success;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 left-5 sm:left-auto sm:max-w-md z-[80] animate-scale-in"
    >
      <div
        className={`flex items-start gap-3 px-4 py-3.5 rounded-2xl border shadow-elevated ${active.bg}`}
      >
        <span className="mt-0.5">{active.icon}</span>
        <div className="flex-1 text-sm leading-snug">
          {toast.title && <p className="font-semibold mb-0.5">{toast.title}</p>}
          <p className="opacity-95">{toast.message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-1 rounded-lg opacity-75 hover:opacity-100 transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
