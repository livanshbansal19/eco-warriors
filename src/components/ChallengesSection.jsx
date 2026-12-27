import { useState } from 'react';
import {
  Play,
  CheckCircle2,
  Clock,
  Award,
  Flame,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
  CheckSquare,
} from 'lucide-react';
import { ECO_CHALLENGES } from '../data/challenges';
import SectionHeading from './SectionHeading';

const DIFFICULTY_STYLES = {
  Easy: 'bg-eco-mint text-forest',
  Medium: 'bg-amber-100 text-amber-900',
  Hard: 'bg-red-100 text-red-900',
};

export default function ChallengesSection({
  progress,
  onStartChallenge,
  onCompleteChallenge,
  onToggleStep,
  onResetChallenge,
  totalEcoPoints,
  quizBonus,
}) {
  const [expandedId, setExpandedId] = useState(ECO_CHALLENGES[0].id);

  const startedCount = Object.values(progress.items).filter(
    (item) => item.status === 'started' || item.status === 'completed'
  ).length;
  const completedCount = Object.values(progress.items).filter(
    (item) => item.status === 'completed'
  ).length;
  const completionPct = Math.round((completedCount / ECO_CHALLENGES.length) * 100);

  return (
    <section id="challenges" className="py-20 sm:py-24 bg-mint-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Eco Challenges"
          title="Take the Challenge. Make a Difference."
          subtitle="Start any challenge, check off practical steps, earn eco points, and build a greener streak. Your progress saves automatically in your browser."
        />

        {/* Progress Dashboard */}
        <div className="mb-10 rounded-3xl bg-forest text-white p-6 sm:p-8 shadow-elevated">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-eco-leaf">
                Your Personal Eco Dashboard · Saved Locally
              </p>
              <h3 className="font-display font-bold text-2xl mt-1">
                {completedCount === 0
                  ? 'Ready to launch your first challenge?'
                  : completedCount === ECO_CHALLENGES.length
                    ? 'Incredible! You completed every challenge!'
                    : `Keep going — ${ECO_CHALLENGES.length - completedCount} challenge${
                        ECO_CHALLENGES.length - completedCount === 1 ? '' : 's'
                      } remaining!`}
              </h3>
              <div className="mt-4 max-w-md">
                <div className="flex items-center justify-between text-xs text-eco-mint mb-1.5">
                  <span>Overall Challenge Progress</span>
                  <span className="font-semibold tabular-nums">{completionPct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-eco-leaf to-eco-mint transition-all duration-500"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                {
                  label: 'Started',
                  value: startedCount,
                  icon: Play,
                  sub: `of ${ECO_CHALLENGES.length}`,
                },
                {
                  label: 'Completed',
                  value: completedCount,
                  icon: CheckCircle2,
                  sub: 'challenges',
                },
                {
                  label: 'Current Streak',
                  value: `${progress.streak || 0}d`,
                  icon: Flame,
                  sub: 'active days',
                },
                {
                  label: 'Total Eco Points',
                  value: totalEcoPoints,
                  icon: Award,
                  sub: quizBonus > 0 ? `+${quizBonus} quiz pts` : 'incl. quiz bonus',
                },
              ].map((metric) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3.5 min-w-[115px]"
                  >
                    <div className="flex items-center gap-1.5 text-eco-leaf text-xs font-medium mb-1">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{metric.label}</span>
                    </div>
                    <p className="font-display font-extrabold text-2xl tabular-nums text-white">
                      {metric.value}
                    </p>
                    <p className="text-[11px] text-eco-mint/70 mt-0.5">{metric.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Challenge Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ECO_CHALLENGES.map((challenge) => {
            const state = progress.items[challenge.id] || {
              status: 'idle',
              checkedSteps: [],
            };
            const isStarted = state.status === 'started';
            const isCompleted = state.status === 'completed';
            const isExpanded = expandedId === challenge.id;
            const checkedCount = state.checkedSteps?.length || 0;
            const stepPct = Math.round((checkedCount / challenge.instructions.length) * 100);

            return (
              <article
                key={challenge.id}
                className={`rounded-3xl bg-white border transition-all duration-300 shadow-soft overflow-hidden flex flex-col ${
                  isCompleted
                    ? 'border-eco-primary ring-1 ring-eco-primary/30'
                    : isStarted
                      ? 'border-eco-leaf'
                      : 'border-eco-mint hover:border-eco-leaf'
                }`}
              >
                <div className="p-6 flex-1 flex flex-col">
                  {/* Badges Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          DIFFICULTY_STYLES[challenge.difficulty]
                        }`}
                      >
                        {challenge.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-eco-cream border border-eco-mint text-xs font-medium text-forest">
                        <Clock className="w-3 h-3 text-eco-primary" />
                        {challenge.duration}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-eco-primary">
                      <Sparkles className="w-3.5 h-3.5" />+{challenge.points} pts
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display font-bold text-xl text-forest leading-snug">
                      {challenge.title}
                    </h3>
                    {isCompleted && (
                      <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-eco-primary text-white text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-eco-muted leading-relaxed">
                    {challenge.description}
                  </p>

                  {/* Progress Tracker */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                      <span className="text-forest">
                        {isCompleted
                          ? `Completed · Badge: ${challenge.badge}`
                          : `Steps Completed: ${checkedCount}/${challenge.instructions.length}`}
                      </span>
                      <span className="text-eco-primary tabular-nums">
                        {isCompleted ? 100 : stepPct}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-eco-mint overflow-hidden">
                      <div
                        className="h-full rounded-full bg-eco-primary transition-all duration-300"
                        style={{ width: `${isCompleted ? 100 : stepPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Expandable Instructions */}
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : challenge.id)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-eco-primary transition-colors self-start"
                    aria-expanded={isExpanded}
                  >
                    <CheckSquare className="w-4 h-4 text-eco-primary" />
                    {isExpanded ? 'Hide Action Steps' : 'View Action Steps'}
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-3 p-4 rounded-2xl bg-eco-cream border border-eco-mint space-y-2.5">
                      {challenge.instructions.map((step, idx) => {
                        const checked = isCompleted || state.checkedSteps?.includes(idx);
                        return (
                          <label
                            key={step}
                            className="flex items-start gap-2.5 text-sm cursor-pointer select-none"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={isCompleted}
                              onChange={() => onToggleStep(challenge.id, idx, challenge.instructions.length)}
                              className="mt-1 h-4 w-4 rounded border-eco-leaf text-eco-primary accent-[#218C55] focus:ring-eco-primary"
                            />
                            <span
                              className={`leading-snug ${
                                checked ? 'line-through text-eco-muted' : 'text-eco-ink'
                              }`}
                            >
                              {step}
                            </span>
                          </label>
                        );
                      })}
                      <p className="pt-2 border-t border-eco-mint text-xs text-forest font-medium">
                        Impact note: {challenge.impactNote}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    {state.status === 'idle' && (
                      <button
                        type="button"
                        onClick={() => {
                          onStartChallenge(challenge);
                          setExpandedId(challenge.id);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-eco-primary hover:bg-forest text-white text-sm font-semibold transition-colors"
                      >
                        <Play className="w-4 h-4" />
                        Start Challenge
                      </button>
                    )}

                    {isStarted && (
                      <>
                        <button
                          type="button"
                          onClick={() => onCompleteChallenge(challenge)}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-forest hover:bg-eco-primary text-white text-sm font-semibold transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Mark as Completed
                        </button>
                        <button
                          type="button"
                          onClick={() => onResetChallenge(challenge)}
                          aria-label={`Reset ${challenge.title}`}
                          className="p-2.5 rounded-xl border border-eco-mint text-eco-muted hover:text-forest hover:bg-eco-cream transition-colors"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </>
                    )}

                    {isCompleted && (
                      <div className="w-full flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-eco-primary flex items-center gap-1.5">
                          <Award className="w-4 h-4" />
                          Earned +{challenge.points} eco points
                        </span>
                        <button
                          type="button"
                          onClick={() => onResetChallenge(challenge)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-eco-muted hover:text-forest"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Undo / Redo
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
