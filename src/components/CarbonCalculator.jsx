import { useMemo, useState } from 'react';
import {
  Calculator,
  Car,
  Zap,
  Plane,
  Utensils,
  TrendingDown,
  Info,
  RotateCcw,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

// Documented simplified emission factors (kg CO2e per unit)
const TRANSPORT_MODES = [
  { id: 'car', label: 'Petrol/Gasoline Car', factorPerKm: 0.25 }, // ~0.25 kg CO2/km (EPA ~400g/mi)
  { id: 'hybrid', label: 'Hybrid / Carpool', factorPerKm: 0.12 },
  { id: 'transit', label: 'Bus / Metro / Rail', factorPerKm: 0.06 },
  { id: 'ev', label: 'Electric Vehicle', factorPerKm: 0.07 },
  { id: 'active', label: 'Walk / Bicycle', factorPerKm: 0.0 },
];

const DIET_OPTIONS = [
  { id: 'heavy-meat', label: 'Frequent red meat', annualTonnes: 2.5 },
  { id: 'average', label: 'Mixed / Average meat', annualTonnes: 1.5 },
  { id: 'low-meat', label: 'Low meat / Poultry-fish', annualTonnes: 1.1 },
  { id: 'vegetarian', label: 'Vegetarian', annualTonnes: 0.85 },
  { id: 'vegan', label: 'Plant-based (Vegan)', annualTonnes: 0.65 },
];

const ELECTRICITY_KG_PER_KWH = 0.37; // EPA eGRID approximate midpoint (0.35–0.40 kg/kWh)
const FLIGHT_TONNES_ROUNDTRIP = 0.45; // Approximate short/medium-haul round trip avg

export default function CarbonCalculator() {
  const [transportMode, setTransportMode] = useState('transit');
  const [dailyKm, setDailyKm] = useState(15);
  const [monthlyKwh, setMonthlyKwh] = useState(280);
  const [flightsPerYear, setFlightsPerYear] = useState(1);
  const [diet, setDiet] = useState('low-meat');

  const result = useMemo(() => {
    const modeObj = TRANSPORT_MODES.find((m) => m.id === transportMode) || TRANSPORT_MODES[0];
    const dietObj = DIET_OPTIONS.find((d) => d.id === diet) || DIET_OPTIONS[1];

    const transportTonnes = (dailyKm * 365 * modeObj.factorPerKm) / 1000;
    const electricityTonnes = (monthlyKwh * 12 * ELECTRICITY_KG_PER_KWH) / 1000;
    const flightTonnes = flightsPerYear * FLIGHT_TONNES_ROUNDTRIP;
    const dietTonnes = dietObj.annualTonnes;
    const total = +(transportTonnes + electricityTonnes + flightTonnes + dietTonnes).toFixed(2);

    let category = 'Moderate Impact';
    let colorClass = 'text-amber-700 bg-amber-100';
    let barColor = 'bg-amber-500';
    if (total <= 3.2) {
      category = 'Low Impact — Green Trailblazer';
      colorClass = 'text-forest bg-eco-mint';
      barColor = 'bg-eco-primary';
    } else if (total > 6.5) {
      category = 'High Impact — Room to Cut';
      colorClass = 'text-red-900 bg-red-100';
      barColor = 'bg-red-500';
    }

    const suggestions = [];
    if (transportTonnes > 1.2) {
      suggestions.push('Swapping two solo car commutes a week for transit, carpooling, or cycling trims transport CO₂ quickly.');
    }
    if (electricityTonnes > 1.6) {
      suggestions.push('LED bulbs, cold-water laundry, and powering down idle strips help lower monthly kWh demand.');
    }
    if (flightTonnes >= 0.9) {
      suggestions.push('Combining trips or choosing rail for shorter regional routes cuts aviation emissions dramatically.');
    }
    if (dietTonnes >= 1.5) {
      suggestions.push('Replacing a few red-meat meals each week with beans, lentils, or seasonal veggies lowers food emissions.');
    }
    if (suggestions.length === 0) {
      suggestions.push('You are already keeping your estimated footprint low! Share your habits or explore our community challenges.');
    }

    const pctBar = Math.min(100, Math.round((total / 10) * 100));

    return {
      total,
      transportTonnes: +transportTonnes.toFixed(2),
      electricityTonnes: +electricityTonnes.toFixed(2),
      flightTonnes: +flightTonnes.toFixed(2),
      dietTonnes: +dietTonnes.toFixed(2),
      category,
      colorClass,
      barColor,
      pctBar,
      suggestions,
    };
  }, [transportMode, dailyKm, monthlyKwh, flightsPerYear, diet]);

  const handleReset = () => {
    setTransportMode('transit');
    setDailyKm(15);
    setMonthlyKwh(280);
    setFlightsPerYear(1);
    setDiet('low-meat');
  };

  return (
    <section id="calculator" className="py-20 sm:py-24 bg-mint-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Carbon Footprint Calculator"
          title="Discover Your Environmental Impact."
          subtitle="Adjust the sliders below to estimate your approximate yearly CO₂e footprint and uncover practical ways to lower it."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-eco-mint shadow-card space-y-7">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-forest flex items-center gap-2">
                <Calculator className="w-5 h-5 text-eco-primary" />
                Your Everyday Habits
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-eco-muted hover:text-forest"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {/* Transport Mode */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-semibold text-forest">
                <Car className="w-4 h-4 text-eco-primary" />
                Primary Daily Transportation
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TRANSPORT_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setTransportMode(m.id)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      transportMode === m.id
                        ? 'bg-forest text-white border-forest'
                        : 'bg-eco-cream text-eco-ink border-eco-mint hover:border-eco-leaf'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="pt-2">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-eco-muted">Daily distance traveled</span>
                  <span className="font-bold text-forest tabular-nums">{dailyKm} km / day</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={dailyKm}
                  onChange={(e) => setDailyKm(Number(e.target.value))}
                  aria-label="Daily distance traveled in kilometers"
                  className="eco-range w-full"
                />
              </div>
            </div>

            {/* Electricity */}
            <div className="space-y-2 pt-2 border-t border-eco-mint/80">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-semibold text-forest">
                  <Zap className="w-4 h-4 text-eco-primary" />
                  Personal Share of Electricity
                </label>
                <span className="font-bold text-sm text-forest tabular-nums">
                  {monthlyKwh} kWh / mo
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={1200}
                step={10}
                value={monthlyKwh}
                onChange={(e) => setMonthlyKwh(Number(e.target.value))}
                aria-label="Monthly electricity usage in kilowatt-hours"
                className="eco-range w-full"
              />
              <p className="text-xs text-eco-muted">
                Tip: Divide your household monthly kWh bill by the number of people sharing it.
              </p>
            </div>

            {/* Flights */}
            <div className="space-y-2 pt-2 border-t border-eco-mint/80">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-semibold text-forest">
                  <Plane className="w-4 h-4 text-eco-primary" />
                  Round-Trip Flights per Year
                </label>
                <span className="font-bold text-sm text-forest tabular-nums">
                  {flightsPerYear} {flightsPerYear === 1 ? 'flight' : 'flights'}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={1}
                value={flightsPerYear}
                onChange={(e) => setFlightsPerYear(Number(e.target.value))}
                aria-label="Round-trip flights per year"
                className="eco-range w-full"
              />
            </div>

            {/* Diet */}
            <div className="space-y-3 pt-2 border-t border-eco-mint/80">
              <label className="flex items-center gap-2 text-sm font-semibold text-forest">
                <Utensils className="w-4 h-4 text-eco-primary" />
                Typical Dietary Pattern
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DIET_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDiet(opt.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold border transition-colors ${
                      diet === opt.id
                        ? 'bg-eco-primary text-white border-eco-primary'
                        : 'bg-eco-cream text-eco-ink border-eco-mint hover:border-eco-leaf'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-forest text-white p-6 sm:p-8 shadow-elevated space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-eco-leaf">
                  Estimated Annual Footprint
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-5xl tabular-nums">
                    {result.total}
                  </span>
                  <span className="text-eco-mint font-medium">tonnes CO₂e / yr</span>
                </div>
                <span
                  className={`mt-3 inline-block px-3.5 py-1 rounded-full text-xs font-bold ${result.colorClass}`}
                >
                  {result.category}
                </span>
              </div>

              {/* Progress Scale */}
              <div>
                <div className="flex justify-between text-[11px] text-eco-mint/80 mb-1.5">
                  <span>0 t (Goal)</span>
                  <span>~4.7 t (Global avg ref.)</span>
                  <span>10+ t</span>
                </div>
                <div className="h-3 w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${result.barColor}`}
                    style={{ width: `${result.pctBar}%` }}
                  />
                </div>
              </div>

              {/* Breakdown Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { label: 'Transport', value: result.transportTonnes },
                  { label: 'Electricity', value: result.electricityTonnes },
                  { label: 'Air Travel', value: result.flightTonnes },
                  { label: 'Diet', value: result.dietTonnes },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-white/10 p-3 border border-white/10">
                    <p className="text-eco-mint/80">{item.label}</p>
                    <p className="font-display font-bold text-lg text-white tabular-nums mt-0.5">
                      {item.value} t
                    </p>
                  </div>
                ))}
              </div>

              {/* Suggestions */}
              <div className="pt-4 border-t border-white/15 space-y-2.5">
                <h4 className="font-display font-semibold text-sm flex items-center gap-2 text-eco-mint">
                  <TrendingDown className="w-4 h-4 text-eco-leaf" />
                  Personalized Reduction Suggestions
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-eco-mint/90 leading-relaxed">
                  {result.suggestions.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-eco-leaf mt-2 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Methodology & Disclaimer */}
            <div className="rounded-2xl bg-white border border-eco-mint p-4 text-xs text-eco-muted leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 text-eco-primary shrink-0 mt-0.5" />
              <p>
                <strong className="text-forest">Educational Estimate Only:</strong> Uses simplified
                average factors (~0.37 kg CO₂/kWh grid electricity, ~0.25 kg CO₂/km gasoline car,
                ~0.45 t/flight, and lifecycle diet averages from EPA &amp; Our World in Data). Actual
                footprints vary widely by regional energy mix and lifestyle; this is not a
                professional environmental assessment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
