import { useState } from 'react';
import { Lightbulb, RefreshCw, BookOpen } from 'lucide-react';
import { ECO_FACTS } from '../data/facts';
import SectionHeading from './SectionHeading';

export default function DidYouKnowSection() {
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const revealAnother = () => {
    setFeaturedIndex((prev) => {
      let next = Math.floor(Math.random() * ECO_FACTS.length);
      if (next === prev) next = (prev + 1) % ECO_FACTS.length;
      return next;
    });
  };

  const featured = ECO_FACTS[featuredIndex];
  const secondaryFacts = [
    ECO_FACTS[(featuredIndex + 1) % ECO_FACTS.length],
    ECO_FACTS[(featuredIndex + 2) % ECO_FACTS.length],
    ECO_FACTS[(featuredIndex + 3) % ECO_FACTS.length],
  ];

  return (
    <section
      id="facts"
      className="py-20 sm:py-24 bg-eco-gradient text-white relative overflow-hidden"
    >
      <div
        className="absolute -left-24 bottom-0 w-72 h-72 rounded-full bg-eco-leaf/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Did You Know?"
          title="Verified Facts That Spark Action."
          subtitle="Short, properly sourced insights from global scientific institutions covering forests, oceans, biodiversity, energy, and recycling."
          dark
        />

        {/* Featured Spotlight Fact Card */}
        <div className="mb-8 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-sm p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start gap-6 max-w-3xl">
            <div className="px-6 py-4 rounded-2xl bg-white text-forest text-center shrink-0 shadow-card min-w-[130px]">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-eco-primary leading-none">
                {featured.stat}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-forest mt-1.5">
                {featured.topic}
              </p>
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-eco-leaf mb-2">
                <Lightbulb className="w-4 h-4" />
                Featured Environmental Fact
              </span>
              <p className="text-lg sm:text-xl font-medium text-white leading-relaxed">
                {featured.text}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-eco-mint/85">
                <BookOpen className="w-3.5 h-3.5 text-eco-leaf" />
                Source: {featured.source}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={revealAnother}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-forest hover:bg-eco-mint font-semibold text-sm shadow-soft transition-all hover:-translate-y-0.5 shrink-0"
          >
            <RefreshCw className="w-4 h-4" />
            Reveal Another Fact
          </button>
        </div>

        {/* Supporting Trio of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {secondaryFacts.map((fact) => (
            <article
              key={fact.id}
              className="rounded-2xl bg-white/10 border border-white/15 p-6 hover:bg-white/15 transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-eco-leaf/25 text-eco-mint text-xs font-semibold">
                  {fact.topic}
                </span>
                <span className="font-display font-extrabold text-xl text-eco-mint">
                  {fact.stat}
                </span>
              </div>
              <p className="text-sm text-white/90 leading-relaxed flex-1">{fact.text}</p>
              <p className="mt-4 pt-3 border-t border-white/10 text-[11px] text-eco-mint/75">
                Source: {fact.source}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
