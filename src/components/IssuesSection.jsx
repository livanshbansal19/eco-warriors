import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ENVIRONMENTAL_ISSUES } from '../data/issues';
import SectionHeading from './SectionHeading';
import IssueModal from './IssueModal';

export default function IssuesSection({ onNavigate }) {
  const [selectedIssue, setSelectedIssue] = useState(null);

  return (
    <section id="issues" className="py-20 sm:py-24 bg-mint-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Environmental Issues"
          title="Understanding the Challenges Our Planet Faces"
          subtitle="Explore eight interconnected environmental issues — their root causes, ecological effects, and realistic solutions everyone can support."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENVIRONMENTAL_ISSUES.map((issue) => (
            <article
              key={issue.id}
              className="group bg-white rounded-2xl overflow-hidden border border-eco-mint shadow-soft hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-eco-mint">
                <img
                  src={issue.image}
                  alt={issue.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-forest text-[11px] font-semibold shadow-sm">
                  {issue.category}
                </span>
                <span
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white ${
                    issue.severity === 'Critical' ? 'bg-red-700/90' : 'bg-forest/85'
                  }`}
                >
                  {issue.severity}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-lg text-forest group-hover:text-eco-primary transition-colors">
                  {issue.title}
                </h3>
                <p className="mt-2 text-sm text-eco-muted leading-relaxed line-clamp-3">
                  {issue.shortExplanation}
                </p>

                <div className="mt-4 pt-3 border-t border-eco-mint/70 text-xs text-eco-ink/80 space-y-1.5">
                  <p className="truncate">
                    <strong className="text-forest">Top Cause:</strong> {issue.causes[0]}
                  </p>
                  <p className="truncate">
                    <strong className="text-forest">Solution:</strong> {issue.solutions[0]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIssue(issue)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-eco-cream hover:bg-eco-primary text-forest hover:text-white border border-eco-mint hover:border-eco-primary text-sm font-semibold transition-all duration-200"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <IssueModal
        issue={selectedIssue}
        onClose={() => setSelectedIssue(null)}
        onNavigate={onNavigate}
      />
    </section>
  );
}
