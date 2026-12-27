import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

export default function LightboxModal({ items, activeIndex, onClose, onNavigateIndex }) {
  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigateIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigateIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onClose, onNavigateIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-forest-900/95 glass-nav animate-scale-in"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-forest flex items-center justify-center transition-colors z-10"
      >
        <X className="w-5 h-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigateIndex((activeIndex - 1 + items.length) % items.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-forest flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigateIndex((activeIndex + 1) % items.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-forest flex items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div
        className="max-w-4xl w-full flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.image}
          alt={item.title}
          className="max-h-[70vh] w-auto max-w-full rounded-2xl shadow-elevated object-contain"
        />
        <div className="text-center text-white max-w-xl px-2">
          <div className="inline-flex items-center gap-2 text-xs text-eco-mint mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-eco-primary/80 text-white font-semibold">
              {item.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-eco-leaf" />
              {item.location}
            </span>
            <span className="opacity-70">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <h3 className="font-display font-bold text-xl">{item.title}</h3>
          <p className="mt-1 text-sm text-eco-mint/85">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
