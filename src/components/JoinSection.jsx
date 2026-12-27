import { useState } from 'react';
import { Sprout, CheckCircle2, Info, ArrowRight, ShieldCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';

const INTEREST_AREAS = [
  'Tree Planting & Reforestation',
  'Plastic-Free Living & Zero Waste',
  'Clean Water & River Conservation',
  'Renewable Energy & Climate Advocacy',
  'Wildlife & Biodiversity Protection',
  'Community Cleanups & Education',
];

export default function JoinSection({ onMemberJoined, onOpenLegal, onToast }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    city: '',
    interest: INTEREST_AREAS[0],
    motivation: '',
    agreePrivacy: false,
  });
  const [errors, setErrors] = useState({});
  const [submittedMember, setSubmittedMember] = useState(null);

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.city.trim().length < 2) {
      next.city = 'Please enter your city or town.';
    }
    if (form.motivation.trim().length < 15) {
      next.motivation = 'Please share a short note (at least 15 characters) on why you want to join.';
    }
    if (!form.agreePrivacy) {
      next.agreePrivacy = 'Please confirm you agree to the Privacy Policy.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      onToast({
        type: 'error',
        title: 'Please check the form',
        message: 'Fix the highlighted fields before joining.',
      });
      return;
    }

    const memberRecord = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      interest: form.interest,
      motivation: form.motivation.trim(),
      joinedAt: new Date().toISOString(),
    };

    setSubmittedMember(memberRecord);
    onMemberJoined(memberRecord);
    setForm({
      fullName: '',
      email: '',
      city: '',
      interest: INTEREST_AREAS[0],
      motivation: '',
      agreePrivacy: false,
    });
  };

  return (
    <section id="join" className="py-20 sm:py-24 bg-eco-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Join the Movement"
          title="Become an Eco Warrior Today!"
          subtitle="Create your local Eco Warrior pledge profile, highlight the cause you care about most, and personalize your name on the leaderboard."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Inspiring Left Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-forest text-white p-7 sm:p-8 shadow-elevated space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-eco-primary/35 border border-eco-leaf/40 flex items-center justify-center text-eco-leaf">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl leading-snug">
                Every greener planet starts with people who care enough to begin.
              </h3>
              <ul className="space-y-3 text-sm text-eco-mint/90">
                {[
                  'Pick the environmental focus area closest to your heart.',
                  'Track eco challenges and build a realistic daily streak.',
                  'Display your name on the local leaderboard right away.',
                  'Explore verified science facts and share them with friends.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-eco-leaf shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-eco-mint p-4 text-xs text-eco-muted leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 text-eco-primary shrink-0 mt-0.5" />
              <p>
                <strong className="text-forest">Local Demo Form Notice:</strong> Submitting this
                pledge saves your profile only in your browser&apos;s <code>localStorage</code>. No
                server database is connected yet — integrate Netlify Forms or a backend API before
                collecting real community signups.
              </p>
            </div>
          </div>

          {/* Registration Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-eco-mint shadow-card">
            {submittedMember ? (
              <div className="text-center py-8 space-y-4 animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-eco-mint text-eco-primary flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display font-bold text-2xl text-forest">
                  Welcome aboard, {submittedMember.fullName}!
                </h3>
                <p className="text-sm text-eco-muted max-w-md mx-auto leading-relaxed">
                  Your local pledge for <strong>{submittedMember.interest}</strong> in{' '}
                  <strong>{submittedMember.city}</strong> has been saved in this browser only (no
                  external server submission occurred). Your name now appears on the local
                  leaderboard!
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedMember(null)}
                  className="px-6 py-2.5 rounded-full bg-eco-cream border border-eco-mint text-forest text-sm font-semibold hover:bg-eco-mint transition-colors"
                >
                  Update or Submit Another Demo Pledge
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="join-name" className="block text-sm font-semibold text-forest mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="e.g., Priya Sharma"
                      className={`w-full px-4 py-3 rounded-xl bg-eco-cream border text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary ${
                        errors.fullName ? 'border-red-400' : 'border-eco-mint'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="join-email" className="block text-sm font-semibold text-forest mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-eco-cream border text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary ${
                        errors.email ? 'border-red-400' : 'border-eco-mint'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="join-city" className="block text-sm font-semibold text-forest mb-1.5">
                      City *
                    </label>
                    <input
                      id="join-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      placeholder="Your city or town"
                      className={`w-full px-4 py-3 rounded-xl bg-eco-cream border text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary ${
                        errors.city ? 'border-red-400' : 'border-eco-mint'
                      }`}
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="join-interest" className="block text-sm font-semibold text-forest mb-1.5">
                      Area of Environmental Interest *
                    </label>
                    <select
                      id="join-interest"
                      value={form.interest}
                      onChange={(e) => handleChange('interest', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-eco-cream border border-eco-mint text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary"
                    >
                      {INTEREST_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="join-motivation" className="block text-sm font-semibold text-forest mb-1.5">
                    Why do you want to join? *
                  </label>
                  <textarea
                    id="join-motivation"
                    rows={4}
                    value={form.motivation}
                    onChange={(e) => handleChange('motivation', e.target.value)}
                    placeholder="Share what inspires you to protect nature and build sustainable habits..."
                    className={`w-full px-4 py-3 rounded-xl bg-eco-cream border text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary resize-y ${
                      errors.motivation ? 'border-red-400' : 'border-eco-mint'
                    }`}
                  />
                  {errors.motivation && (
                    <p className="mt-1 text-xs text-red-600">{errors.motivation}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 text-xs sm:text-sm text-eco-muted cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.agreePrivacy}
                      onChange={(e) => handleChange('agreePrivacy', e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-eco-leaf accent-[#218C55] focus:ring-eco-primary"
                    />
                    <span>
                      I agree to the{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="font-semibold text-eco-primary underline underline-offset-2 hover:text-forest"
                      >
                        Privacy Policy
                      </button>{' '}
                      and understand this demo stores my pledge locally in my browser.
                    </span>
                  </label>
                  {errors.agreePrivacy && (
                    <p className="mt-1 text-xs text-red-600">{errors.agreePrivacy}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-eco-primary hover:bg-forest text-white font-display font-bold tracking-wide text-sm uppercase shadow-soft transition-all duration-200 hover:-translate-y-0.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  JOIN THE MOVEMENT
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
