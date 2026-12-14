import { useState } from 'react';
import { NAV_ITEMS } from '../data/presentationData';

interface HeaderProps {
  onNavigate: (id: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-bg-void/95 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#hero"
          onClick={(ev) => {
            ev.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-gutter-sm group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-lime rounded-lg"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-neon-purple text-on-primary font-display text-title-md">
            SS
          </span>
          <span className="font-display text-title-lg tracking-wide text-on-surface group-hover:text-neon-lime transition-colors whitespace-nowrap">
            SUCCESS STORIES
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-gutter-lg" aria-label="เมนูหลัก">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="font-label text-label-lg text-on-surface-variant hover:text-neon-lime transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-lime rounded px-1 py-1"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('storyboard')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neon-lime text-on-secondary font-label text-label-lg hover:bg-secondary-90 btn-press-effect whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-lime"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              movie
            </span>
            <span>ดูสตอรี่บอร์ด</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-bg-card border border-outline-variant text-on-surface hover:border-neon-lime transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-bg-card border-t border-outline-variant px-gutter-md py-gutter-md flex flex-col gap-gutter-sm">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="text-left px-3 py-2.5 rounded-DEFAULT font-label text-label-lg text-on-surface hover:bg-surface-container-high hover:text-neon-lime transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
