import { Trophy, Medal, Award, Crown, Sparkles, Info, Lock, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENT_BADGES, DEMO_LEADERBOARD } from '../data/leaderboard';
import SectionHeading from './SectionHeading';

export default function LeaderboardSection({
  totalEcoPoints,
  completedChallengesCount,
  userName,
}) {
  const userEntry = {
    id: 'local-user',
    name: userName ? `${userName} (You)` : 'You (Local Profile)',
    city: 'This Browser',
    points: totalEcoPoints,
    challengesCompleted: completedChallengesCount,
    badges: ACHIEVEMENT_BADGES.filter((b) => totalEcoPoints >= b.minPoints).map((b) => b.name),
    isUser: true,
    isDemo: false,
  };

  const ranked = [...DEMO_LEADERBOARD, userEntry].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    return b.challengesCompleted - a.challengesCompleted;
  });

  const userRank = ranked.findIndex((r) => r.isUser) + 1;

  const renderRankIcon = (rank) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-amber-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-slate-500" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-700" />;
    return <span className="font-display font-bold text-sm text-forest">#{rank}</span>;
  };

  return (
    <section id="leaderboard" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Eco Warrior Leaderboard"
          title="Celebrate Positive Action Together."
          subtitle="Complete challenges and ace the eco quiz to climb the demonstration leaderboard and unlock achievement badges saved right in your browser."
        />

        {/* Clear Demonstration Notice */}
        <div className="mb-8 flex items-start gap-2.5 p-4 rounded-2xl bg-eco-cream border border-eco-mint text-xs sm:text-sm text-forest max-w-3xl mx-auto">
          <Info className="w-5 h-5 text-eco-primary shrink-0 mt-0.5" />
          <p>
            <strong>Demonstration Leaderboard:</strong> Sample profiles below are fictional demo
            data to showcase gamification. Your own row updates live from your local{' '}
            <code className="px-1.5 py-0.5 bg-white rounded border border-eco-mint text-xs">
              localStorage
            </code>{' '}
            points. Cross-device syncing requires a backend database.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Leaderboard Table Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-eco-mint shadow-card overflow-hidden">
            <div className="bg-forest text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-display font-bold text-lg flex items-center gap-2">
                <Trophy className="w-5 h-5 text-eco-leaf" />
                Top Eco Warriors
              </h3>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15 text-eco-mint">
                Your Rank: #{userRank}
              </span>
            </div>

            <div className="divide-y divide-eco-mint">
              {ranked.map((entry, idx) => {
                const rank = idx + 1;
                return (
                  <div
                    key={entry.id}
                    className={`flex items-center gap-4 px-5 sm:px-6 py-4 transition-colors ${
                      entry.isUser ? 'bg-eco-mint/55' : 'hover:bg-eco-cream/60'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-eco-cream border border-eco-mint flex items-center justify-center shrink-0">
                      {renderRankIcon(rank)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-display font-bold text-forest truncate text-sm sm:text-base">
                          {entry.name}
                        </p>
                        {entry.isUser && (
                          <span className="px-2 py-0.5 rounded-full bg-eco-primary text-white text-[10px] font-bold uppercase">
                            Local
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-eco-muted mt-0.5">
                        {entry.city} · {entry.challengesCompleted} challenge
                        {entry.challengesCompleted === 1 ? '' : 's'} completed
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-display font-extrabold text-lg text-forest tabular-nums">
                        {entry.points}
                      </p>
                      <p className="text-[11px] font-semibold text-eco-primary uppercase">pts</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Achievement Badges Grid */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-display font-bold text-xl text-forest flex items-center gap-2">
                <Award className="w-5 h-5 text-eco-primary" />
                Achievement Badges
              </h3>
              <span className="text-xs font-semibold text-eco-primary">
                {ACHIEVEMENT_BADGES.filter((b) => totalEcoPoints >= b.minPoints).length} /{' '}
                {ACHIEVEMENT_BADGES.length} unlocked
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {ACHIEVEMENT_BADGES.map((badge) => {
                const unlocked = totalEcoPoints >= badge.minPoints;
                return (
                  <div
                    key={badge.id}
                    className={`rounded-2xl p-4 border flex items-start gap-3.5 transition-all ${
                      unlocked
                        ? 'bg-eco-cream border-eco-leaf shadow-soft'
                        : 'bg-white border-eco-mint/70 opacity-75'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        unlocked ? badge.color : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {unlocked ? (
                        <Sparkles className="w-5 h-5" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display font-bold text-sm text-forest">{badge.name}</p>
                        {unlocked ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-eco-primary">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Earned
                          </span>
                        ) : (
                          <span className="text-[11px] font-medium text-eco-muted">
                            {badge.minPoints}+ pts
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-eco-muted mt-0.5 leading-snug">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
