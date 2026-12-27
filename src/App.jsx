import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ECO_CHALLENGES } from './data/challenges';
import { useLocalStorage } from './hooks/useLocalStorage';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ImpactStats from './components/ImpactStats';
import AboutSection from './components/AboutSection';
import IssuesSection from './components/IssuesSection';
import TipsSection from './components/TipsSection';
import ChallengesSection from './components/ChallengesSection';
import QuizSection from './components/QuizSection';
import HeroesSection from './components/HeroesSection';
import GallerySection from './components/GallerySection';
import CarbonCalculator from './components/CarbonCalculator';
import LeaderboardSection from './components/LeaderboardSection';
import DidYouKnowSection from './components/DidYouKnowSection';
import JoinSection from './components/JoinSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Toast from './components/Toast';
import LegalModal from './components/LegalModal';

const VALID_SECTIONS = new Set([
  'home',
  'about',
  'issues',
  'tips',
  'challenges',
  'quiz',
  'heroes',
  'gallery',
  'calculator',
  'leaderboard',
  'facts',
  'join',
  'contact',
]);

const INITIAL_PROGRESS = {
  items: {},
  streak: 0,
  lastActionDate: null,
};

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

function updateStreak(prev) {
  const today = todayKey();
  if (prev.lastActionDate === today) return prev.streak || 1;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(yesterday.getDate()).padStart(2, '0')}`;
  return prev.lastActionDate === yKey ? (prev.streak || 0) + 1 : 1;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [progress, setProgress] = useLocalStorage('eco_challenges_progress_v1', INITIAL_PROGRESS);
  const [quizState, setQuizState] = useLocalStorage('eco_quiz_state_v1', {
    bestScore: 0,
    attempts: 0,
  });
  const [memberProfile, setMemberProfile] = useLocalStorage('eco_member_profile_v1', null);
  const [legalType, setLegalType] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((payload) => {
    setToast(payload);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const scrollToSection = useCallback(
    (sectionId) => {
      if (!sectionId || sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (location.pathname !== '/') navigate('/', { replace: true });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (location.pathname !== `/${sectionId}`) {
          navigate(`/${sectionId}`, { replace: true });
        }
      }
    },
    [location.pathname, navigate]
  );

  // Support direct deep-links on initial load / refresh (e.g., /quiz, /challenges)
  useEffect(() => {
    const slug = location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (slug && VALID_SECTIONS.has(slug)) {
      const timer = setTimeout(() => {
        const el = document.getElementById(slug);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  const challengePoints = useMemo(() => {
    return ECO_CHALLENGES.reduce((sum, ch) => {
      const entry = progress.items[ch.id];
      return entry?.status === 'completed' ? sum + ch.points : sum;
    }, 0);
  }, [progress.items]);

  const completedChallengesCount = useMemo(() => {
    return Object.values(progress.items).filter((i) => i.status === 'completed').length;
  }, [progress.items]);

  const quizBonus = (quizState.bestScore || 0) * 10;
  const memberBonus = memberProfile ? 50 : 0;
  const totalEcoPoints = challengePoints + quizBonus + memberBonus;

  const handleStartChallenge = (challenge) => {
    setProgress((prev) => ({
      ...prev,
      streak: updateStreak(prev),
      lastActionDate: todayKey(),
      items: {
        ...prev.items,
        [challenge.id]: {
          status: 'started',
          checkedSteps: prev.items[challenge.id]?.checkedSteps || [],
        },
      },
    }));
    showToast({
      type: 'info',
      title: 'Challenge Started!',
      message: `You started "${challenge.title}". Check off steps as you go!`,
    });
  };

  const handleToggleStep = (challengeId, stepIdx, totalSteps) => {
    setProgress((prev) => {
      const existing = prev.items[challengeId] || { status: 'started', checkedSteps: [] };
      if (existing.status === 'completed') return prev;
      const set = new Set(existing.checkedSteps || []);
      if (set.has(stepIdx)) set.delete(stepIdx);
      else set.add(stepIdx);
      const nextChecked = Array.from(set);
      return {
        ...prev,
        streak: updateStreak(prev),
        lastActionDate: todayKey(),
        items: {
          ...prev.items,
          [challengeId]: {
            status: 'started',
            checkedSteps: nextChecked,
          },
        },
      };
    });
  };

  const handleCompleteChallenge = (challenge) => {
    setProgress((prev) => ({
      ...prev,
      streak: updateStreak(prev),
      lastActionDate: todayKey(),
      items: {
        ...prev.items,
        [challenge.id]: {
          status: 'completed',
          checkedSteps: challenge.instructions.map((_, idx) => idx),
        },
      },
    }));
    showToast({
      type: 'success',
      title: `+${challenge.points} Eco Points Earned!`,
      message: `Awesome work completing "${challenge.title}"! Badge unlocked: ${challenge.badge}.`,
    });
  };

  const handleResetChallenge = (challenge) => {
    setProgress((prev) => {
      const nextItems = { ...prev.items };
      delete nextItems[challenge.id];
      return { ...prev, items: nextItems };
    });
    showToast({
      type: 'info',
      title: 'Challenge reset',
      message: `"${challenge.title}" is ready to start fresh.`,
    });
  };

  const handleQuizComplete = (score) => {
    setQuizState((prev) => ({
      bestScore: Math.max(prev.bestScore || 0, score),
      attempts: (prev.attempts || 0) + 1,
    }));
    showToast({
      type: 'success',
      title: 'Quiz Completed!',
      message: `You scored ${score}/16. Your best score bonus (+${Math.max(
        quizState.bestScore || 0,
        score
      ) * 10} pts) is saved locally.`,
    });
  };

  const handleMemberJoined = (record) => {
    setMemberProfile(record);
    showToast({
      type: 'success',
      title: 'Eco Warrior Pledge Saved!',
      message: `Welcome, ${record.fullName}! +50 local starter points added to the demo leaderboard.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-eco-cream text-eco-ink overflow-x-clip">
      <ScrollProgress />
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection onNavigate={scrollToSection} />
        <ImpactStats />
        <AboutSection onNavigate={scrollToSection} />
        <IssuesSection onNavigate={scrollToSection} />
        <TipsSection />
        <ChallengesSection
          progress={progress}
          onStartChallenge={handleStartChallenge}
          onCompleteChallenge={handleCompleteChallenge}
          onToggleStep={handleToggleStep}
          onResetChallenge={handleResetChallenge}
          totalEcoPoints={totalEcoPoints}
          quizBonus={quizBonus}
        />
        <QuizSection bestScore={quizState.bestScore} onQuizComplete={handleQuizComplete} />
        <HeroesSection />
        <GallerySection />
        <CarbonCalculator />
        <LeaderboardSection
          totalEcoPoints={totalEcoPoints}
          completedChallengesCount={completedChallengesCount}
          userName={memberProfile?.fullName}
        />
        <DidYouKnowSection />
        <JoinSection
          onMemberJoined={handleMemberJoined}
          onOpenLegal={setLegalType}
          onToast={showToast}
        />
        <ContactSection onToast={showToast} />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onOpenLegal={setLegalType}
        onToast={showToast}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
