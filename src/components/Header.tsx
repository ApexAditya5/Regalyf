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
  const { route, navigate, currentUser, signOut } = useRegalf();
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

        {/* Right: 3 Total Options (Sign In, Sign Up, Join REGALF) */}
        <div className="hidden lg:flex items-center gap-gutter-sm shrink-0">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={() => handleNav('dashboard')}
                className={`font-label text-label-md uppercase px-gutter-md py-gutter-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  route === 'dashboard'
                    ? 'text-gold-deep'
                    : 'text-navy hover:text-gold-deep'
                }`}
              >
                Portal · {currentUser.id}
              </button>
              <button
                type="button"
                onClick={() => handleNav('join')}
                className="inline-flex items-center justify-center px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary rounded-sm border border-light-primary hover:bg-navy-soft transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span className="font-label text-label-md uppercase">Join REGALF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  signOut();
                }}
                className="font-label text-label-md uppercase px-gutter-md py-gutter-sm text-light-on-surface-variant hover:text-navy border border-light-outline-variant rounded-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleNav('signin')}
                className={`font-label text-label-md uppercase px-gutter-md py-gutter-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  route === 'signin'
                    ? 'text-gold-deep'
                    : 'text-navy hover:text-gold-deep'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleNav('signup')}
                className={`inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-sm border transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  route === 'signup'
                    ? 'border-gold bg-gold-tint text-on-gold-tint'
                    : 'border-navy text-navy hover:bg-light-surface-container'
                }`}
              >
                <span className="font-label text-label-md uppercase">Sign Up</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav('join')}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-sm border border-light-primary hover:bg-navy-soft transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span className="font-label text-label-md uppercase">Join REGALF</span>
              </button>
            </>
          )}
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
          <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center gap-gutter-sm">
            {currentUser ? (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('dashboard')}
                  className="font-label text-label-md uppercase text-navy py-2 px-2 cursor-pointer"
                >
                  Portal ({currentUser.id})
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('join')}
                  className="px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Join REGALF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    signOut();
                  }}
                  className="px-gutter-md py-gutter-sm border border-light-outline-variant text-navy rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('signin')}
                  className="font-label text-label-md uppercase text-navy py-2 px-2 cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('signup')}
                  className="px-gutter-md py-gutter-sm border border-navy text-navy rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('join')}
                  className="px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Join REGALF
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
