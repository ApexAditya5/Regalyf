import { useState } from 'react';
import { useRegalf } from '../context/RegalfContext';
import type { RoutePath } from '../types';
import { RegalfLogo } from './RegalfLogo';

const NAV_ITEMS: { label: string; route: RoutePath; anchor?: string }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'home', anchor: 'about' },
  { label: 'Our Journey', route: 'journey' },
  { label: 'Founder Network', route: 'founders-match' },
  { label: 'Reviews', route: 'reviews' },
];

export function Header() {
  const { route, navigate } = useRegalf();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (next: RoutePath, anchor?: string) => {
    setMenuOpen(false);
    navigate(next, anchor);
  };

  return (
    <header className="sticky top-0 z-50 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Left: REGALF Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-gutter-sm group cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <RegalfLogo size={28} className="text-navy" />
          <span className="font-display text-headline-sm tracking-widest text-navy uppercase">
            REGALF
          </span>
        </button>

        {/* Centre: Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = item.route === route && !item.anchor;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route, item.anchor)}
                className={`font-label text-label-md uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                  isActive
                    ? 'text-navy border-b-2 border-gold pb-1'
                    : 'text-light-on-surface-variant hover:text-navy pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Login & Join REGALF */}
        <div className="hidden lg:flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className={`font-label text-label-md uppercase px-gutter-md py-gutter-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
              route === 'dashboard'
                ? 'text-gold-deep'
                : 'text-navy hover:text-gold-deep'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => handleNav('join')}
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-sm border border-light-primary hover:bg-navy-soft transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className="font-label text-label-md uppercase">Join REGALF</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-light-outline-variant rounded-sm text-navy cursor-pointer focus-visible:outline-2 focus-visible:outline-gold"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          {NAV_ITEMS.map((item) => {
            const isActive = item.route === route && !item.anchor;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route, item.anchor)}
                className={`text-left font-label text-label-lg uppercase py-1 cursor-pointer ${
                  isActive ? 'text-navy' : 'text-light-on-surface-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-gutter-md border-t border-light-outline-variant flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="font-label text-label-lg uppercase text-navy py-2 px-1 cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => handleNav('join')}
              className="px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase cursor-pointer"
            >
              Join REGALF
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
