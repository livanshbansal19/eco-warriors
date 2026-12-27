import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Info, Globe } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function ContactSection({ onToast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) next.subject = 'Please add a brief subject.';
    if (form.message.trim().length < 15) {
      next.message = 'Please write a message of at least 15 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      onToast({
        type: 'error',
        title: 'Incomplete message',
        message: 'Please review the highlighted contact fields.',
      });
      return;
    }

    try {
      const saved = JSON.parse(localStorage.getItem('eco_contact_demo') || '[]');
      saved.push({ ...form, sentAt: new Date().toISOString() });
      localStorage.setItem('eco_contact_demo', JSON.stringify(saved));
    } catch {
      // ignore storage issues
    }

    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    onToast({
      type: 'success',
      title: 'Message saved locally (demo)',
      message: 'Connect a backend or Netlify Forms to deliver contact messages by email.',
    });
  };

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (sent) setSent(false);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Let’s Build a Greener Future Together."
          subtitle="Have a question, idea for a community cleanup, or want to collaborate with Eco Warriors on an educational workshop? Reach out below."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Placeholders */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: Mail,
                label: 'Email Contact (Placeholder)',
                value: 'hello@ecowarriors-demo.org',
                sub: 'Replace with your official inbox before launch.',
              },
              {
                icon: MapPin,
                label: 'Location / Chapter Hub (Placeholder)',
                value: 'Community Green Center, Your City',
                sub: 'Add your verified chapter address or campus.',
              },
              {
                icon: Phone,
                label: 'Phone / WhatsApp (Placeholder)',
                value: '+00 000 000 0000',
                sub: 'Optional volunteer coordinator line.',
              },
              {
                icon: Globe,
                label: 'Social Channels (Placeholder)',
                value: '@ecowarriors.movement',
                sub: 'Instagram · X · YouTube · LinkedIn',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="p-5 rounded-2xl bg-eco-cream border border-eco-mint flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-eco-mint text-eco-primary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-eco-primary">
                      {item.label}
                    </p>
                    <p className="font-display font-bold text-forest mt-0.5">{item.value}</p>
                    <p className="text-xs text-eco-muted mt-0.5">{item.sub}</p>
                  </div>
                </div>
              );
            })}

            <div className="p-4 rounded-2xl bg-eco-mint/40 border border-eco-leaf/30 text-xs text-forest flex items-start gap-2.5 leading-relaxed">
              <Info className="w-4 h-4 text-eco-primary shrink-0 mt-0.5" />
              <span>
                Demo mode: messages submitted here are saved locally in your browser. For live email
                delivery on Netlify, add the <code>netlify</code> form attribute or connect a form
                endpoint.
              </span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-eco-cream rounded-3xl p-6 sm:p-8 border border-eco-mint shadow-soft">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-forest mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    placeholder="Your name"
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary ${
                      errors.name ? 'border-red-400' : 'border-eco-mint'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-forest mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary ${
                      errors.email ? 'border-red-400' : 'border-eco-mint'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-semibold text-forest mb-1.5">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setField('subject', e.target.value)}
                  placeholder="How can we collaborate?"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary ${
                    errors.subject ? 'border-red-400' : 'border-eco-mint'
                  }`}
                />
                {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-forest mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setField('message', e.target.value)}
                  placeholder="Tell us about your idea, event, or question..."
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-eco-ink focus:outline-none focus:ring-2 focus:ring-eco-primary resize-y ${
                    errors.message ? 'border-red-400' : 'border-eco-mint'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
              </div>

              {sent && (
                <div className="p-4 rounded-xl bg-eco-mint border border-eco-primary/30 text-sm text-forest flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-eco-primary shrink-0" />
                  <span>
                    Message validated and stored in local demo mode. No email was sent to a server.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-forest hover:bg-eco-primary text-white font-semibold text-sm shadow-soft transition-colors"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
