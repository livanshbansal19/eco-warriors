import { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { GREEN_HEROES } from '../data/heroes';
import SectionHeading from './SectionHeading';
import HeroModal from './HeroModal';

export default function HeroesSection() {
  const [activeHero, setActiveHero] = useState(null);

  return (
    <section id="heroes" className="py-20 sm:py-24 bg-mint-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Green Heroes"
          title="Meet the Heroes of Our Planet."
          subtitle="Ordinary people whose extraordinary persistence proves that protecting forests, wildlife, and climate starts with one courageous step."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {GREEN_HEROES.map((hero) => (
            <article
              key={hero.id}
              className="group bg-white rounded-2xl overflow-hidden border border-eco-mint shadow-soft hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-eco-mint">
                <img
                  src={hero.image}
                  alt={`Portrait of ${hero.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/15 to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-forest text-[11px] font-semibold">
                  <MapPin className="w-3 h-3 text-eco-primary" />
                  {hero.country}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-base text-forest leading-snug">
                  {hero.name}
                </h3>
                <p className="text-[11px] font-semibold text-eco-primary mt-0.5">{hero.role}</p>
                <p className="mt-2 text-xs text-eco-muted leading-relaxed flex-1 line-clamp-3">
                  {hero.shortDesc}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveHero(hero)}
                  className="mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-eco-cream hover:bg-forest text-forest hover:text-white border border-eco-mint hover:border-forest text-xs font-semibold transition-colors"
                >
                  Explore Story
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <HeroModal hero={activeHero} onClose={() => setActiveHero(null)} />
    </section>
  );
}
