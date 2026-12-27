import { useMemo, useState } from 'react';
import { Maximize2, MapPin } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import SectionHeading from './SectionHeading';
import LightboxModal from './LightboxModal';

export default function GallerySection() {
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems = useMemo(() => {
    if (category === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Eco Gallery"
          title="Nature Through Our Lens."
          subtitle="A curated look at thriving ecosystems, wildlife, clean rivers, renewable energy, and everyday conservation action around the world."
        />

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter gallery images by category"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'bg-forest text-white shadow-soft'
                    : 'bg-eco-cream text-eco-ink/80 hover:bg-eco-mint hover:text-forest border border-eco-mint'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry-Inspired Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`group relative rounded-2xl overflow-hidden bg-eco-mint shadow-soft hover:shadow-elevated text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-eco-primary ${
                idx % 5 === 0 && category === 'All' ? 'sm:col-span-2 lg:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </span>

              <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-eco-mint mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-eco-primary/90 text-white">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-eco-leaf" />
                    {item.location}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg leading-snug">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigateIndex={setLightboxIdx}
      />
    </section>
  );
}
