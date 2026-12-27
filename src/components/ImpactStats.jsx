import { Trees, Recycle, Users, Award, Info } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';

const DEMO_STATS = [
  {
    id: 'trees',
    label: 'Trees Planted',
    value: 12450,
    suffix: '+',
    icon: Trees,
    note: 'Sample goal figure',
  },
  {
    id: 'plastic',
    label: 'Plastic-Free Actions',
    value: 48200,
    suffix: '+',
    icon: Recycle,
    note: 'Sample goal figure',
  },
  {
    id: 'volunteers',
    label: 'Volunteers Joined',
    value: 6840,
    suffix: '+',
    icon: Users,
    note: 'Sample goal figure',
  },
  {
    id: 'challenges',
    label: 'Eco Challenges Completed',
    value: 19300,
    suffix: '+',
    icon: Award,
    note: 'Sample goal figure',
  },
];

function StatCard({ stat, start, index }) {
  const Icon = stat.icon;
  const count = useCountUp(stat.value, start, 1700 + index * 150);

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 border border-eco-mint shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col items-start">
      <div className="w-12 h-12 rounded-2xl bg-eco-mint text-eco-primary flex items-center justify-center mb-5">
        <Icon className="w-6 h-6" />
      </div>
      <p className="font-display font-extrabold text-3xl sm:text-4xl text-forest tracking-tight tabular-nums">
        {count.toLocaleString()}
        <span className="text-eco-primary">{stat.suffix}</span>
      </p>
      <p className="mt-1.5 font-semibold text-eco-ink text-sm sm:text-base">{stat.label}</p>
      <span className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full bg-eco-cream border border-eco-mint text-[11px] font-medium text-eco-muted">
        Demo figure
      </span>
    </div>
  );
}

export default function ImpactStats() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      aria-label="Community impact demonstration statistics"
      className="py-16 sm:py-20 bg-eco-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-eco-primary">
              Community Snapshot (Demo Preview)
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest mt-1">
              Visualizing Collective Eco Action
            </h2>
          </div>
          <div className="inline-flex items-start gap-2 px-3.5 py-2 rounded-xl bg-eco-mint/60 border border-eco-leaf/30 text-xs text-forest max-w-sm">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-eco-primary" />
            <span>
              <strong>Sample figures only:</strong> Displayed for demonstration until connected to
              verified community tracking.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DEMO_STATS.map((stat, idx) => (
            <StatCard key={stat.id} stat={stat} start={isVisible} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
