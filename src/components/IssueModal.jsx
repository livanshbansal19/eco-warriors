import { useEffect } from 'react';
import { X, AlertTriangle, CheckCircle2, Flame, Sparkles } from 'lucide-react';

export default function IssueModal({ issue, onClose, onNavigate }) {
  useEffect(() => {
    if (!issue) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [issue, onClose]);

  if (!issue) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-forest/75 glass-nav animate-scale-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="issue-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-elevated flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-52 sm:h-64 shrink-0 bg-forest">
          <img
            src={issue.image}
            alt={issue.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close issue details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-forest hover:bg-eco-mint flex items-center justify-center shadow-soft transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-0.5 rounded-full bg-eco-primary/90 text-white text-xs font-semibold">
                {issue.category}
              </span>
              <span className="px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-eco-mint text-xs font-medium">
                {issue.severity}
              </span>
            </div>
            <h3 id="issue-modal-title" className="font-display font-bold text-2xl sm:text-3xl">
              {issue.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
          <p className="text-eco-ink leading-relaxed">{issue.shortExplanation}</p>

          <div className="p-4 rounded-2xl bg-eco-mint/60 border border-eco-leaf/40 flex items-center gap-3 text-sm text-forest">
            <Sparkles className="w-5 h-5 text-eco-primary shrink-0" />
            <span className="font-medium">{issue.quickStat}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-eco-cream border border-eco-mint">
              <h4 className="font-display font-bold text-forest flex items-center gap-2 mb-3">
                <Flame className="w-4 h-4 text-amber-600" />
                Main Causes
              </h4>
              <ul className="space-y-2 text-sm text-eco-muted">
                {issue.causes.map((cause) => (
                  <li key={cause} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-eco-cream border border-eco-mint">
              <h4 className="font-display font-bold text-forest flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                Environmental Effects
              </h4>
              <ul className="space-y-2 text-sm text-eco-muted">
                {issue.effects.map((effect) => (
                  <li key={effect} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 shrink-0" />
                    <span>{effect}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-forest text-white">
            <h4 className="font-display font-bold flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-eco-leaf" />
              Actionable Solutions
            </h4>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-eco-mint/95">
              {issue.solutions.map((solution) => (
                <li key={solution} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-eco-leaf shrink-0 mt-0.5" />
                  <span>{solution}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-eco-mint text-forest text-sm font-semibold hover:bg-eco-cream transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('tips');
              }}
              className="px-6 py-2.5 rounded-full bg-eco-primary text-white text-sm font-semibold hover:bg-forest transition-colors"
            >
              Explore Practical Eco Tips
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
