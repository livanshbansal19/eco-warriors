import { useEffect, useState } from 'react';
import { X, ShieldCheck, FileText, Camera, ExternalLink } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

export default function LegalModal({ type, onClose }) {
  const [credits, setCredits] = useState([]);

  useEffect(() => {
    if (!type) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    if (type === 'credits') {
      fetch(assetUrl('images/credits.json'))
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => setCredits(Array.isArray(data) ? data : []))
        .catch(() => setCredits([]));
    }

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [type, onClose]);

  if (!type) return null;

  const meta = {
    privacy: {
      title: 'Privacy Policy',
      icon: <ShieldCheck className="w-5 h-5 text-eco-primary" />,
    },
    terms: {
      title: 'Terms & Conditions',
      icon: <FileText className="w-5 h-5 text-eco-primary" />,
    },
    credits: {
      title: 'Image Attributions & Data Sources',
      icon: <Camera className="w-5 h-5 text-eco-primary" />,
    },
  }[type];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-forest/70 glass-nav animate-scale-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-elevated flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-eco-mint">
          <div className="flex items-center gap-2.5">
            {meta.icon}
            <h3 id="legal-modal-title" className="text-xl font-bold text-forest">
              {meta.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-eco-muted hover:bg-eco-mint hover:text-forest transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-sm text-eco-ink/85 leading-relaxed">
          {type === 'privacy' && (
            <>
              <p>
                <strong>Local Demo Storage Notice:</strong> Eco Warriors currently operates as a
                client-side web application without an external database server.
              </p>
              <p>
                Challenge progress, eco points, quiz scores, and optional form entries (Join the
                Movement, Contact, and Newsletter) are saved exclusively in your own browser&apos;s{' '}
                <code className="px-1.5 py-0.5 bg-eco-cream rounded text-forest">localStorage</code>{' '}
                so your experience persists across refreshes on this device.
              </p>
              <p>
                No personal information is transmitted to third-party servers, sold, or shared. You
                can clear all saved progress at any time by clearing your browser site data.
              </p>
              <p className="text-eco-muted">
                When deploying a live organizational backend (for example Netlify Forms, Supabase,
                or Firebase), update this policy with your actual data controller contact and
                retention timeline.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p>
                <strong>Educational Purpose:</strong> Eco Warriors provides environmental
                awareness content, daily sustainability challenges, an interactive quiz, and an
                approximate carbon footprint estimator for educational inspiration.
              </p>
              <p>
                <strong>Sample &amp; Demonstration Data:</strong> Impact statistics counters and
                sample leaderboard profiles are clearly labeled as demonstration figures and do not
                represent audited real-world achievements.
              </p>
              <p>
                <strong>Carbon Calculator Estimates:</strong> Footprint results are simplified
                approximations derived from published average emission factors (EPA / Our World in
                Data) and should not be treated as professional environmental or regulatory audits.
              </p>
              <p>
                <strong>Safe Participation:</strong> When participating in tree planting or
                community cleanups, follow local guidelines, wear protective gloves, and coordinate
                with authorized local conservation groups.
              </p>
            </>
          )}

          {type === 'credits' && (
            <>
              <p>
                Photography and historical portraits displayed across Eco Warriors are sourced from
                <strong> Wikimedia Commons</strong> under Creative Commons / public domain licenses.
                Environmental facts reference published reports by FAO, UNEP, WWF, NOAA, IEA,
                IPBES, and the U.S. EPA.
              </p>
              {credits.length > 0 ? (
                <ul className="divide-y divide-eco-mint border border-eco-mint rounded-2xl overflow-hidden">
                  {credits.map((item) => (
                    <li key={item.file} className="p-3 bg-eco-cream/50 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-forest truncate">
                          {item.title?.replace(/^File:/, '')}
                        </p>
                        <p className="text-xs text-eco-muted">
                          {item.artist ? `${item.artist} · ` : ''}
                          {item.license || 'Wikimedia Commons'}
                        </p>
                      </div>
                      {item.source && (
                        <a
                          href={item.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-eco-primary hover:text-forest"
                        >
                          Source
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-eco-muted">
                  Full attribution metadata is stored in <code>/images/credits.json</code>.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
