import { useMemo, useState } from 'react';
import {
  Droplets,
  Zap,
  Recycle,
  ShoppingBag,
  Bus,
  Trash2,
  Bird,
  Sprout,
  Search,
  Sparkles,
  RefreshCw,
  X,
} from 'lucide-react';
import { ECO_TIPS, TIP_CATEGORIES } from '../data/tips';
import SectionHeading from './SectionHeading';

const CATEGORY_ICONS = {
  'Save Water': Droplets,
  'Save Electricity': Zap,
  'Reduce Plastic': Recycle,
  'Sustainable Shopping': ShoppingBag,
  'Green Transportation': Bus,
  'Waste Management': Trash2,
  'Protect Wildlife': Bird,
  'Sustainable Living': Sprout,
};

export default function TipsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dailyIndex, setDailyIndex] = useState(() => {
    const today = new Date();
    const seed = today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate();
    return seed % ECO_TIPS.length;
  });

  const tipOfTheDay = ECO_TIPS[dailyIndex];
  const DailyIcon = CATEGORY_ICONS[tipOfTheDay.category] || Sprout;

  const shuffleTip = () => {
    setDailyIndex((prev) => {
      if (ECO_TIPS.length <= 1) return prev;
      let next = Math.floor(Math.random() * ECO_TIPS.length);
      if (next === prev) next = (prev + 1) % ECO_TIPS.length;
      return next;
    });
  };

  const filteredTips = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ECO_TIPS.filter((tip) => {
      const matchesCat = selectedCategory === 'All' || tip.category === selectedCategory;
      const matchesSearch =
        !q ||
        tip.title.toLowerCase().includes(q) ||
        tip.description.toLowerCase().includes(q) ||
        tip.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="tips" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Eco-Friendly Tips"
          title="Small Habits, Big Changes."
          subtitle="Practical, zero-guilt steps you can start today across home, shopping, mobility, and wildlife protection."
        />

        {/* Random Eco Tip of the Day Spotlight */}
        <div className="mb-10 rounded-3xl bg-eco-gradient text-white p-6 sm:p-8 shadow-elevated relative overflow-hidden">
          <div
            className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-eco-leaf/20 blur-2xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <DailyIcon className="w-7 h-7 text-eco-mint" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-eco-mint mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-eco-leaf" />
                  Eco Tip of the Day · {tipOfTheDay.category}
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug">
                  {tipOfTheDay.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-eco-mint/90 leading-relaxed">
                  {tipOfTheDay.description}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={shuffleTip}
              className="self-start md:self-center inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-forest font-semibold text-sm hover:bg-eco-mint transition-colors shrink-0 shadow-soft"
            >
              <RefreshCw className="w-4 h-4" />
              New Random Tip
            </button>
          </div>
        </div>

        {/* Search & Category Filters */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-eco-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search eco tips (e.g., bottle, water, compost)..."
                aria-label="Search eco tips"
                className="w-full pl-11 pr-10 py-3 rounded-full bg-eco-cream border border-eco-mint text-sm text-eco-ink placeholder:text-eco-muted focus:outline-none focus:ring-2 focus:ring-eco-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-eco-muted hover:text-forest"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-sm text-eco-muted font-medium">
              Showing <span className="text-forest font-bold">{filteredTips.length}</span> of{' '}
              {ECO_TIPS.length} tips
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter eco tips by category"
          >
            {TIP_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-forest text-white shadow-soft'
                      : 'bg-eco-cream text-eco-ink/80 hover:bg-eco-mint hover:text-forest border border-eco-mint'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tip Cards Grid */}
        {filteredTips.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTips.map((tip) => {
              const Icon = CATEGORY_ICONS[tip.category] || Sprout;
              return (
                <article
                  key={tip.id}
                  className="group bg-eco-cream/70 hover:bg-white rounded-2xl p-6 border border-eco-mint hover:border-eco-leaf hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-eco-mint text-eco-primary group-hover:bg-eco-primary group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white border border-eco-mint text-[11px] font-semibold text-forest">
                      {tip.effort}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-eco-primary mb-1">
                    {tip.category}
                  </p>
                  <h3 className="font-display font-bold text-lg text-forest">{tip.title}</h3>
                  <p className="mt-2 text-sm text-eco-muted leading-relaxed flex-1">
                    {tip.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-eco-mint/80 flex items-center justify-between text-xs">
                    <span className="font-medium text-forest">{tip.impact}</span>
                    <span className="w-2 h-2 rounded-full bg-eco-leaf" aria-hidden="true" />
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-14 px-6 bg-eco-cream rounded-3xl border border-eco-mint">
            <p className="font-display font-bold text-lg text-forest">No matching eco tips found</p>
            <p className="mt-1 text-sm text-eco-muted">
              Try a broader keyword or switch back to &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-eco-primary text-white text-sm font-semibold hover:bg-forest transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
