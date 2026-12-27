import { useEffect, useState } from 'react';
import { Leaf, Menu, X, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'issues', label: 'Environmental Issues' },
  { id: 'tips', label: 'Eco Tips' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'quiz', label: 'Eco Quiz' },
  { id: 'heroes', label: 'Green Heroes' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white/95 glass-nav shadow-soft border-b border-eco-mint/80'
          : 'bg-forest/20 glass-nav border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-eco-primary rounded-xl"
            aria-label="Eco Warriors home"
          >
            <span
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                scrolled || menuOpen
                  ? 'bg-forest text-eco-leaf'
                  : 'bg-white/15 text-eco-mint border border-white/25'
              }`}
            >
              <Leaf className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </span>
            <div className="flex flex-col leading-none">
              <span
                className={`font-display font-extrabold tracking-tight text-lg ${
                  scrolled || menuOpen ? 'text-forest' : 'text-white'
                }`}
              >
                ECO WARRIORS
              </span>
              <span
                className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${
                  scrolled || menuOpen ? 'text-eco-primary' : 'text-eco-mint'
                }`}
              >
                Greener Future
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`px-2.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-eco-primary bg-eco-mint/70 font-semibold'
                        : 'text-eco-ink/80 hover:text-forest hover:bg-eco-mint/50'
                      : isActive
                        ? 'text-white bg-white/20 font-semibold'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="#join"
              onClick={(e) => handleLinkClick(e, 'join')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 ${
                scrolled || menuOpen
                  ? 'bg-eco-primary text-white hover:bg-forest shadow-soft'
                  : 'bg-white text-forest hover:bg-eco-mint shadow-soft'
              }`}
            >
              Join the Movement
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`xl:hidden p-2.5 rounded-xl transition-colors ${
                scrolled || menuOpen
                  ? 'text-forest hover:bg-eco-mint'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {menuOpen && (
        <div className="xl:hidden bg-white border-t border-eco-mint shadow-elevated max-h-[calc(100vh-72px)] overflow-y-auto">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 py-4 grid sm:grid-cols-2 gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-eco-mint text-forest font-semibold'
                      : 'text-eco-ink hover:bg-eco-cream hover:text-forest'
                  }`}
                >
                  {link.label}
                  {isActive && <span className="w-2 h-2 rounded-full bg-eco-primary" />}
                </a>
              );
            })}
            <a
              href="#join"
              onClick={(e) => handleLinkClick(e, 'join')}
              className="sm:col-span-2 mt-2 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-eco-primary text-white font-semibold hover:bg-forest transition-colors"
            >
              Join the Movement
              <ArrowRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
