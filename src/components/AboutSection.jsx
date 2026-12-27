import { Target, Eye, HeartHandshake, Leaf, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';
import { assetUrl } from '../utils/assetUrl';

const PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'Empower individuals and local communities with practical knowledge, achievable eco habits, and engaging tools that turn awareness into measurable daily action.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'A thriving, resilient planet where sustainable choices are accessible, cities embrace clean energy and greenery, and nature flourishes alongside humanity.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Values',
    text: 'Science-backed honesty, inclusive participation, optimistic problem-solving, community stewardship, and progress over perfection.',
  },
];

const REASONS = [
  'Healthy forests and oceans stabilize our climate and produce clean oxygen.',
  'Reducing pollution safeguards drinking water, fertile soil, and public health.',
  'Protecting biodiversity keeps pollinators, food systems, and ecosystems resilient.',
  'Everyday habits ripple outward to inspire families, schools, and policymakers.',
];

export default function AboutSection({ onNavigate }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title="Who Are We?"
          subtitle="Eco Warriors is a movement dedicated to creating a greener and healthier planet. We believe that every individual has the power to make a difference. Through education, awareness, and collective action, we aim to inspire people to adopt sustainable lifestyles."
        />

        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-10 lg:gap-12 items-center reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Photograph Side */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated aspect-[4/3] bg-eco-mint">
              <img
                src={assetUrl('images/about-volunteers.jpg')}
                alt="Volunteers collaborating outdoors during a conservation tree-planting project"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-medium mb-2">
                  <Leaf className="w-3.5 h-3.5 text-eco-leaf" />
                  Collective Stewardship
                </span>
                <p className="font-display font-semibold text-lg leading-snug">
                  Together, small local efforts restore living landscapes.
                </p>
              </div>
            </div>
            {/* Decorative Backing Shape */}
            <div
              className="hidden sm:block absolute -bottom-4 -left-4 w-28 h-28 rounded-3xl bg-eco-mint -z-10"
              aria-hidden="true"
            />
          </div>

          {/* Content Side */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid gap-4">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-eco-cream border border-eco-mint hover:border-eco-leaf transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-eco-mint text-forest flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-forest">{item.title}</h3>
                      <p className="mt-1 text-sm text-eco-muted leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Why Environmental Protection Matters */}
            <div className="p-6 rounded-2xl bg-eco-gradient text-white shadow-card">
              <h3 className="font-display font-bold text-lg mb-3">
                Why Environmental Protection Matters
              </h3>
              <ul className="space-y-2.5 text-sm text-eco-mint/95">
                {REASONS.map((reason) => (
                  <li key={reason} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-eco-leaf shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('challenges')}
                className="mt-5 inline-flex items-center px-5 py-2.5 rounded-full bg-white text-forest text-sm font-semibold hover:bg-eco-mint transition-colors"
              >
                Start Your First Challenge
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
