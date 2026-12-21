import { useRegalf } from '../context/RegalfContext';
import { RegalfLogo } from './RegalfLogo';

export function Footer() {
  const { navigate, setInfoModal } = useRegalf();

  return (
    <footer className="bg-navy text-on-navy border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-dark-outline-variant">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-gutter-sm self-start cursor-pointer"
            >
              <RegalfLogo size={24} className="text-on-navy" />
              <span className="font-display text-headline-sm tracking-widest uppercase text-on-navy">
                REGALF
              </span>
            </button>
            <p className="font-body text-body-sm text-dark-on-surface-variant max-w-sm">
              An exclusive founders&apos; institution, applied accelerator, and co-founder network
              for those committed to building enduring enterprises.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm items-start">
            <span className="font-label text-label-sm uppercase text-gold">Navigation</span>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('home', 'about')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => navigate('journey')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              Our Journey
            </button>
            <button
              type="button"
              onClick={() => navigate('founders-match')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              Founder Network
            </button>
            <button
              type="button"
              onClick={() => navigate('reviews')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              Reviews
            </button>
            <button
              type="button"
              onClick={() => navigate('signin')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('signup')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => navigate('join')}
              className="font-body text-body-sm text-gold hover:text-on-navy transition-colors cursor-pointer"
            >
              Join REGALF
            </button>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-gold">
              Contact &amp; Channels
            </span>
            <a
              href="mailto:concierge@regalf.org"
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors"
            >
              concierge@regalf.org
            </a>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              London · New York · Singapore
            </p>
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => setInfoModal('instagram')}
                className="font-label text-label-md uppercase text-on-navy hover:text-gold transition-colors cursor-pointer"
              >
                Instagram
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('linkedin')}
                className="font-label text-label-md uppercase text-on-navy hover:text-gold transition-colors cursor-pointer"
              >
                LinkedIn
              </button>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
          <p className="font-label text-label-sm uppercase tracking-widest text-gold">
            AMBITION BRINGS US TOGETHER. BUILDING SETS US APART.
          </p>
          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => setInfoModal('privacy')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('terms')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-navy transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
