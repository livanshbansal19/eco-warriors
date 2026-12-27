import { useEffect } from 'react';
import { X, MapPin, Quote, CheckCircle2, Sparkles } from 'lucide-react';

export default function HeroModal({ hero, onClose }) {
  useEffect(() => {
    if (!hero) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [hero, onClose]);

  if (!hero) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-forest/75 glass-nav animate-scale-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hero-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-elevated flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col sm:flex-row bg-eco-gradient text-white p-6 gap-5 items-center sm:items-start relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-forest flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <img
            src={hero.image}
            alt={`Portrait of ${hero.name}`}
            className="w-28 h-32 rounded-2xl object-cover object-top border-2 border-white/30 shadow-card shrink-0"
          />
          <div className="text-center sm:text-left pr-0 sm:pr-8">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-eco-mint mb-1">
              <MapPin className="w-3.5 h-3.5 text-eco-leaf" />
              {hero.country} · {hero.era}
            </span>
            <h3 id="hero-modal-title" className="font-display font-bold text-2xl">
              {hero.name}
            </h3>
            <p className="text-sm text-eco-mint/90 font-medium mt-0.5">{hero.role}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-medium text-white">
              <Sparkles className="w-3.5 h-3.5 text-eco-leaf" />
              {hero.contribution}
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
          <blockquote className="p-4 rounded-2xl bg-eco-mint/60 border-l-4 border-eco-primary text-forest italic text-sm sm:text-base flex items-start gap-2.5">
            <Quote className="w-5 h-5 text-eco-primary shrink-0 mt-0.5" />
            <span>{hero.quote}</span>
          </blockquote>

          <div>
            <h4 className="font-display font-bold text-forest mb-2">Their Story</h4>
            <p className="text-sm text-eco-ink/85 leading-relaxed">{hero.story}</p>
          </div>

          <div>
            <h4 className="font-display font-bold text-forest mb-2.5">Key Milestones</h4>
            <ul className="space-y-2 text-sm text-eco-muted">
              {hero.milestones.map((m) => (
                <li key={m} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-eco-primary shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-forest text-white text-sm font-semibold hover:bg-eco-primary transition-colors"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
