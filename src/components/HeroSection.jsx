import { ArrowRight, Sprout, Trees, Wind, ShieldCheck } from 'lucide-react';
import FloatingLeaves from './FloatingLeaves';
import { assetUrl } from '../utils/assetUrl';

const IMPACT_PILLARS = [
  {
    title: 'Protect Nature',
    description:
      'Safeguard forests, freshwater rivers, oceans, and native wildlife habitats for thriving ecosystems.',
    icon: Trees,
    target: 'issues',
  },
  {
    title: 'Reduce Pollution',
    description:
      'Cut single-use plastics, trim tailpipe emissions, and keep air, soil, and waterways cleaner every day.',
    icon: Wind,
    target: 'tips',
  },
  {
    title: 'Build a Sustainable Future',
    description:
      'Adopt renewable energy, circular waste habits, and community action that lasts for generations.',
    icon: ShieldCheck,
    target: 'challenges',
  },
];

export default function HeroSection({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-between bg-forest text-white overflow-x-clip"
    >
      {/* Background Image + Layered Green Gradient */}
      <div className="absolute inset-0">
        <img
          src={assetUrl('images/hero-forest.jpg')}
          alt="Lush emerald misty forest canopy at sunrise"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(12, 43, 29, 0.90) 0%, rgba(18, 61, 42, 0.72) 48%, rgba(33, 140, 85, 0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              'linear-gradient(to top, rgba(248, 250, 245, 1) 0%, rgba(248, 250, 245, 0.12) 65%, rgba(248, 250, 245, 0) 100%)',
          }}
        />
      </div>

      {/* Subtle Floating Leaves */}
      <FloatingLeaves />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 lg:pt-40 pb-14 w-full">
        <div className="max-w-3xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-sm text-eco-mint text-xs sm:text-sm font-medium mb-6">
            <Sprout className="w-4 h-4 text-eco-leaf" />
            <span>Small Actions. Big Impact. One Greener Future.</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-[4.2rem] leading-[1.08] tracking-tight text-white drop-shadow-sm">
            BE THE CHANGE.
            <span className="block text-eco-mint mt-1">SAVE THE PLANET.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed max-w-2xl">
            Earth doesn&apos;t need a few perfect environmentalists. It needs millions of people
            making small, meaningful changes every day.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-eco-primary hover:bg-eco-leaf hover:text-forest text-white font-semibold text-sm sm:text-base shadow-elevated transition-all duration-200 hover:-translate-y-0.5"
            >
              Explore Our Mission
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('join')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/15 hover:bg-white text-white hover:text-forest border border-white/35 backdrop-blur-sm font-semibold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5"
            >
              Become an Eco Warrior
            </button>
          </div>

          {/* Subtle Trust / Platform Summary */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-eco-mint/90">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-eco-leaf" />8 Environmental Guides
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-eco-leaf" />7 Interactive Eco Challenges
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-eco-leaf" />
              16-Question Eco Quiz
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-eco-leaf" />
              Carbon Estimator
            </span>
          </div>
        </div>
      </div>

      {/* Three Impact Cards Anchored Below Hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {IMPACT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.title}
                type="button"
                onClick={() => onNavigate(pillar.target)}
                className="group text-left bg-white rounded-2xl p-6 shadow-card border border-eco-mint/80 hover:border-eco-leaf hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-eco-mint text-forest flex items-center justify-center mb-4 group-hover:bg-eco-primary group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="font-display font-bold text-lg text-forest mb-1.5 flex items-center justify-between gap-2">
                  <span>{pillar.title}</span>
                  <ArrowRight className="w-4 h-4 text-eco-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </h2>
                <p className="text-sm text-eco-muted leading-relaxed">{pillar.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
