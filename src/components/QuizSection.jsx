import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import SectionHeading from './SectionHeading';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizSection({ bestScore, onQuizComplete }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[currentIdx];
  const answered = selectedOption !== null;
  const progressPct = Math.round(((currentIdx + (answered || finished ? 1 : 0)) / total) * 100);

  const handleSelect = (optionIdx) => {
    if (answered) return;
    setSelectedOption(optionIdx);
    if (optionIdx === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < total) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      onQuizComplete(score);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getFeedback = () => {
    const pct = (score / total) * 100;
    if (pct >= 88) {
      return {
        tier: 'Planet Champion',
        message:
          'Outstanding awareness! You have a strong command of forests, oceans, energy, and recycling science. Share what you know and inspire friends to join!',
        badgeColor: 'bg-eco-primary text-white',
      };
    }
    if (pct >= 65) {
      return {
        tier: 'Green Advocate',
        message:
          'Great work! You already understand the essentials of sustainability. A few more eco tips and challenges will push you into Eco Legend territory.',
        badgeColor: 'bg-eco-mint text-forest',
      };
    }
    if (pct >= 40) {
      return {
        tier: 'Growing Sprout',
        message:
          'Solid start! Every environmental hero begins by learning. Explore our Environmental Issues and Did You Know cards, then give the quiz another shot!',
        badgeColor: 'bg-amber-100 text-amber-900',
      };
    }
    return {
      tier: 'Curious Explorer',
      message:
        'Thanks for taking the first step! Dive into the Eco Tips and Environmental Issues sections to discover surprising planet facts, then retake the quiz.',
      badgeColor: 'bg-sky-100 text-sky-900',
    };
  };

  const resultMeta = finished ? getFeedback() : null;

  return (
    <section id="quiz" className="py-20 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Eco Quiz"
          title="Test Your Eco Knowledge!"
          subtitle={`Challenge yourself with ${total} science-backed questions on climate change, pollution, recycling, wildlife, forests, renewable energy, and water conservation.`}
        />

        <div className="rounded-3xl bg-eco-cream border border-eco-mint shadow-card overflow-hidden">
          {/* Top Progress Header */}
          <div className="bg-forest text-white px-6 sm:px-8 py-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm mb-3">
              <div className="flex items-center gap-2 font-semibold">
                <BookOpen className="w-4 h-4 text-eco-leaf" />
                <span>
                  {finished ? 'Quiz Complete' : `Question ${currentIdx + 1} of ${total}`}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs sm:text-sm">
                <span className="text-eco-mint">
                  Score: <strong className="text-white tabular-nums">{score}</strong>/{total}
                </span>
                {bestScore !== null && bestScore > 0 && (
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-eco-mint text-xs font-medium">
                    <Trophy className="w-3 h-3 text-eco-leaf" />
                    Best: {bestScore}/{total}
                  </span>
                )}
              </div>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-eco-leaf to-eco-mint transition-all duration-300"
                style={{ width: `${finished ? 100 : progressPct}%` }}
              />
            </div>
          </div>

          {/* Quiz Body */}
          {!finished ? (
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-eco-mint text-forest text-xs font-semibold mb-3">
                  {current.category}
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-forest leading-snug">
                  {current.question}
                </h3>
              </div>

              <div className="grid gap-3">
                {current.options.map((option, idx) => {
                  const isCorrect = idx === current.correctIndex;
                  const isSelected = idx === selectedOption;

                  let style =
                    'bg-white border-eco-mint hover:border-eco-primary hover:bg-eco-mint/30 text-eco-ink';
                  if (answered) {
                    if (isCorrect) {
                      style = 'bg-eco-mint border-eco-primary text-forest font-semibold';
                    } else if (isSelected) {
                      style = 'bg-red-50 border-red-400 text-red-900';
                    } else {
                      style = 'bg-white/60 border-eco-mint/60 text-eco-muted opacity-70';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelect(idx)}
                      className={`w-full text-left flex items-center gap-3.5 p-4 rounded-2xl border-2 transition-all duration-200 ${style} ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                          answered && isCorrect
                            ? 'bg-eco-primary text-white'
                            : answered && isSelected && !isCorrect
                              ? 'bg-red-600 text-white'
                              : 'bg-eco-cream text-forest border border-eco-mint'
                        }`}
                      >
                        {LETTERS[idx]}
                      </span>
                      <span className="flex-1 text-sm sm:text-base">{option}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-eco-primary shrink-0" />
                      )}
                      {answered && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Feedback */}
              {answered && (
                <div
                  className={`p-5 rounded-2xl border animate-scale-in ${
                    selectedOption === current.correctIndex
                      ? 'bg-eco-mint/70 border-eco-primary/40 text-forest'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                  }`}
                >
                  <p className="font-display font-bold text-sm mb-1 flex items-center gap-1.5">
                    {selectedOption === current.correctIndex ? (
                      <>
                        <Sparkles className="w-4 h-4 text-eco-primary" />
                        Correct! Great environmental instinct.
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-600" />
                        Not quite — the right answer is {LETTERS[current.correctIndex]}.
                      </>
                    )}
                  </p>
                  <p className="text-sm leading-relaxed opacity-90">{current.explanation}</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-eco-muted hover:text-forest transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restart
                </button>
                <button
                  type="button"
                  disabled={!answered}
                  onClick={handleNext}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                    answered
                      ? 'bg-eco-primary hover:bg-forest text-white shadow-soft'
                      : 'bg-eco-mint text-forest/40 cursor-not-allowed'
                  }`}
                >
                  {currentIdx + 1 < total ? 'Next Question' : 'See My Results'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center space-y-6 animate-scale-in">
              <div className="w-20 h-20 rounded-3xl bg-eco-mint text-eco-primary flex items-center justify-center mx-auto shadow-soft">
                <Trophy className="w-10 h-10" />
              </div>

              <div>
                <span
                  className={`inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${resultMeta.badgeColor}`}
                >
                  {resultMeta.tier}
                </span>
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-forest tabular-nums">
                  You scored {score} / {total} ({Math.round((score / total) * 100)}%)
                </h3>
                <p className="mt-3 text-eco-muted max-w-xl mx-auto leading-relaxed">
                  {resultMeta.message}
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-eco-mint text-sm font-semibold text-forest">
                <Sparkles className="w-4 h-4 text-eco-primary" />
                Quiz eco bonus saved locally: +{score * 10} pts
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-eco-primary hover:bg-forest text-white font-semibold text-sm shadow-soft transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retake Quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
