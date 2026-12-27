import { useState } from 'react';
import { Leaf, ArrowUp, Mail, CheckCircle2, ExternalLink } from 'lucide-react';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'issues', label: 'Environmental Issues' },
  { id: 'tips', label: 'Eco Tips' },
  { id: 'challenges', label: 'Eco Challenges' },
  { id: 'quiz', label: 'Eco Quiz' },
  { id: 'heroes', label: 'Green Heroes' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'calculator', label: 'Carbon Calculator' },
  { id: 'contact', label: 'Contact Us' },
];

const RESOURCES = [
  { label: 'UN Environment Programme', href: 'https://www.unep.org/' },
  { label: 'WWF Conservation', href: 'https://www.worldwildlife.org/' },
  { label: 'NASA Climate Science', href: 'https://science.nasa.gov/climate-change/' },
  { label: 'FAO Forests & Land', href: 'https://www.fao.org/forestry/' },
  { label: 'NOAA Ocean & Climate', href: 'https://www.noaa.gov/' },
  { label: 'U.S. EPA Emission Data', href: 'https://www.epa.gov/' },
];

export default function Footer({ onNavigate, onOpenLegal, onToast }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    try {
      const existing = JSON.parse(localStorage.getItem('eco_newsletter_demo') || '[]');
      if (!existing.includes(trimmed)) {
        existing.push(trimmed);
        localStorage.setItem('eco_newsletter_demo', JSON.stringify(existing));
      }
    } catch {
      // ignore storage errors
    }
    setEmail('');
    onToast({
      type: 'success',
      title: 'Saved to local demo list',
      message: 'Newsletter signups are stored locally in this preview. Connect a mailing service for live delivery.',
    });
  };

  return (
    <footer className="bg-forest-900 text-white relative overflow-hidden">
      <div
        className="h-1 w-full bg-gradient-to-r from-eco-leaf via-eco-primary to-eco-mint"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-3 group"
            >
              <span className="w-11 h-11 rounded-2xl bg-eco-primary/30 border border-eco-leaf/40 flex items-center justify-center text-eco-leaf">
                <Leaf className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              </span>
              <div>
                <p className="font-display font-extrabold text-xl tracking-tight">ECO WARRIORS</p>
                <p className="text-xs text-eco-mint/80 uppercase tracking-wider">
                  Be the Change. Save the Planet.
                </p>
              </div>
            </a>

            <p className="text-sm text-eco-mint/80 leading-relaxed max-w-sm">
              Inspiring individuals and communities to protect nature, reduce pollution, conserve
              resources, and build a sustainable future through everyday awareness and action.
            </p>

            {/* Clean inline SVG Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {[
                { label: 'Instagram (placeholder)', path: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm4.5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5-1.25a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z' },
                { label: 'X / Twitter (placeholder)', path: 'M18.2 3h2.8l-6.1 7 7.2 9.5h-5.6l-4.4-5.7-5 5.7H4.3l6.5-7.4L3.9 3h5.7l4 5.2L18.2 3Zm-1 14.8h1.5L8.7 4.6H7l10.2 13.2Z' },
                { label: 'YouTube (placeholder)', path: 'M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15V9l5.2 3L10 15Z' },
                { label: 'LinkedIn (placeholder)', path: 'M6.9 8.5v9.8H3.8V8.5h3.1Zm.2-3a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0ZM20.2 12.6v5.7h-3.1v-5.3c0-1.3-.5-2.2-1.7-2.2-.9 0-1.4.6-1.7 1.2-.1.2-.1.5-.1.8v5.5h-3.1s0-8.9 0-9.8h3.1v1.4c.4-.6 1.2-1.6 2.8-1.6 2 0 3.8 1.3 3.8 4.3Z' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onToast({
                      type: 'info',
                      title: 'Placeholder social profile',
                      message: 'Replace these links with your official Eco Warriors social media URLs before launch.',
                    });
                  }}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-eco-primary flex items-center justify-center text-eco-mint hover:text-white transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-base text-white mb-4">Quick Navigation</h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-eco-mint/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Environmental Resources */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-base text-white mb-4">Resources</h3>
            <ul className="space-y-2.5 text-sm">
              {RESOURCES.map((res) => (
                <li key={res.label}>
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-eco-mint/75 hover:text-white transition-colors"
                  >
                    <span>{res.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-base text-white mb-4">Stay Inspired</h3>
            <p className="text-sm text-eco-mint/80 leading-relaxed mb-4">
              Receive weekly eco tips, seasonal challenges, and conservation stories.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
              <div className="relative">
                <Mail className="w-4 h-4 text-eco-leaf absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  aria-label="Newsletter email address"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-eco-mint/50 text-sm focus:outline-none focus:ring-2 focus:ring-eco-leaf"
                />
              </div>
              {error && <p className="text-xs text-amber-300">{error}</p>}
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-eco-primary hover:bg-eco-leaf hover:text-forest text-white text-sm font-semibold transition-colors"
              >
                Subscribe
              </button>
              {subscribed && (
                <p className="flex items-center gap-1.5 text-xs text-eco-leaf">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Saved locally in demo mode.
                </p>
              )}
              <p className="text-[11px] text-eco-mint/55 leading-snug">
                Demo mode: emails are stored in your browser only — no external mailing server is connected.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-eco-mint/70">
          <div className="text-center md:text-left space-y-1">
            <p className="text-eco-mint font-medium">“Together, We Can Make Earth Greener.”</p>
            <p>© {new Date().getFullYear()} Eco Warriors. Educational &amp; awareness platform.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('credits')}
              className="hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Image Credits
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-eco-primary text-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
