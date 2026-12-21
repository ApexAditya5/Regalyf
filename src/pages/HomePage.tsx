import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useRegalf } from '../context/RegalfContext';
import {
  ABOUT_LIBRARY_IMAGE_URL,
  EXPERIENCE_PILLARS,
  HERO_IMAGE_URL,
  MEMBERSHIP_TIERS,
} from '../data/regalfData';
import type { MembershipPathway } from '../types';

export function HomePage() {
  const { navigate, openJoinWithPathway } = useRegalf();
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  const handleTierAction = (pathway: MembershipPathway) => {
    if (pathway === 'founders-match') {
      navigate('founders-match');
    } else {
      openJoinWithPathway(pathway);
    }
  };

  return (
    <main className="flex-1">
      {/* 1. Hero Section */}
      <section className="relative bg-navy text-on-navy overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={HERO_IMAGE_URL}
            alt="Founders collaborating around a walnut table inside the REGALF private club"
            className="w-full h-full object-cover opacity-35"
            fallbackLabel="REGALF Private Founders Club"
            darkFallback
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-page-margin py-section lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start border border-gold/60 bg-navy-soft px-gutter-md py-gutter-xs rounded-sm">
              <span className="font-label text-label-sm uppercase text-gold">
                Not for everyone. Built for those who build.
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-navy text-balance">
              BUILD SOMETHING THAT MATTERS.
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
              An ecosystem for ambitious minds. A community where ideas turn into businesses,
              connections turn into partnerships, and founders become leaders.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => openJoinWithPathway('queue')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-gold text-on-gold rounded-sm border border-gold hover:bg-light-secondary-container transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span className="font-label text-label-lg uppercase">Become a Member</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('home', 'about')}
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-transparent text-on-navy rounded-sm border border-dark-outline hover:border-gold hover:text-gold transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span className="font-label text-label-lg uppercase">Explore REGALF</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-dark-outline-variant pt-gutter-lg lg:pt-0 lg:pl-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-gold">
              Institutional Standard
            </span>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Curated access to practicing founders, private project rooms, and a vetted co-founder
              network across London, New York, and Singapore.
            </p>
            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
              <div>
                <p className="font-headline text-headline-md text-on-navy tabular-nums">
                  3 Cities
                </p>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  Private Houses
                </p>
              </div>
              <div>
                <p className="font-headline text-headline-md text-on-navy tabular-nums">
                  Cohort 04
                </p>
                <p className="font-body text-body-sm text-dark-on-surface-variant">Queue Open</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About REGALF */}
      <section
        id="about"
        className="py-section lg:py-section-lg bg-light-surface border-b border-light-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md uppercase text-gold-deep">
              Our Philosophy
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              More Than a Community. A Place to Build.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              REGALF brings together ambitious people who want to learn entrepreneurship through
              real-world execution, collaborate with peers of equal caliber, and build enduring
              businesses.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We operate at the intersection of a private members&apos; institution, an applied
              startup studio, and a high-trust partner network. There are no superficial mixers or
              vanity metrics here—only disciplined founders working side by side.
            </p>
            <div className="pt-gutter-sm flex flex-wrap gap-gutter-lg border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => navigate('journey')}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-navy hover:text-gold-deep transition-colors duration-state-change cursor-pointer"
              >
                <span>Read The Making of REGALF</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-light-outline-variant p-gutter-sm bg-light-surface-container-lowest">
              <SafeImage
                src={ABOUT_LIBRARY_IMAGE_URL}
                alt="Two founders reviewing strategic blueprints in the REGALF library lounge"
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel="REGALF Library Session"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. The REGALF Experience */}
      <section className="py-section lg:py-section-lg bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-md uppercase text-gold-deep">
                The REGALF Experience
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                What Members Experience Inside
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Every pillar is structured around tangible output, direct mentorship, and long-term
              partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {EXPERIENCE_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md hover:border-navy transition-colors duration-state-change"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="material-symbols-outlined text-[28px] text-gold-deep"
                    aria-hidden="true"
                  >
                    {pillar.icon}
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Membership & Access Comparison */}
      <section className="py-section lg:py-section-lg bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-md uppercase text-gold-deep">
                Membership &amp; Access
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Three Pathways Into REGALF
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Transparent tiers designed for aspiring builders, active co-founder seekers, and
                full-access members.
              </p>
            </div>

            <div
              role="group"
              aria-label="Billing cycle for Founders' Match Premium"
              className="inline-flex self-start md:self-auto items-center p-1 bg-light-surface-container border border-light-outline-variant rounded-sm"
            >
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-gutter-md py-gutter-xs font-label text-label-sm uppercase rounded-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                  billing === 'monthly'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-navy'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`px-gutter-md py-gutter-xs font-label text-label-sm uppercase rounded-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                  billing === 'annual'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-navy'
                }`}
              >
                Annual · Save 20%
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {MEMBERSHIP_TIERS.map((tier) => {
              const isNavy = tier.variant === 'navy';
              const price = billing === 'annual' ? tier.priceAnnual : tier.priceMonthly;
              const unit =
                tier.id === 'founders-match' && billing === 'annual'
                  ? '/ month, billed annually'
                  : tier.priceUnit;

              return (
                <article
                  key={tier.id}
                  className={`h-full rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-lg border ${
                    isNavy
                      ? 'bg-navy text-on-navy border-gold'
                      : 'bg-light-surface-container-lowest border-light-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`font-label text-label-sm uppercase ${
                          isNavy ? 'text-gold' : 'text-gold-deep'
                        }`}
                      >
                        {tier.eyebrow}
                      </span>
                      {tier.badge && (
                        <span className="px-gutter-sm py-gutter-xs bg-gold text-on-gold font-label text-label-sm uppercase rounded-sm whitespace-nowrap shrink-0">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`font-headline text-headline-md ${
                        isNavy ? 'text-on-navy' : 'text-light-on-surface'
                      }`}
                    >
                      {tier.title}
                    </h3>

                    <div
                      className={`flex flex-wrap items-baseline gap-gutter-xs border-b pb-gutter-md ${
                        isNavy ? 'border-dark-outline-variant' : 'border-light-outline-variant'
                      }`}
                    >
                      <span
                        className={`font-headline text-headline-lg tabular-nums ${
                          isNavy ? 'text-gold' : 'text-navy'
                        }`}
                      >
                        {price}
                      </span>
                      <span
                        className={`font-body text-body-sm ${
                          isNavy
                            ? 'text-dark-on-surface-variant'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {unit}
                      </span>
                    </div>

                    <p
                      className={`font-body text-body-sm ${
                        isNavy
                          ? 'text-dark-on-surface-variant'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {tier.summary}
                    </p>

                    <ul className="flex flex-col gap-gutter-sm pt-gutter-sm">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className={`flex items-start gap-gutter-sm font-body text-body-sm ${
                            isNavy ? 'text-on-navy' : 'text-light-on-surface'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${
                              isNavy ? 'text-gold' : 'text-gold-deep'
                            }`}
                            aria-hidden="true"
                          >
                            check
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTierAction(tier.id)}
                    className={`w-full inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-sm font-label text-label-md uppercase transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                      tier.variant === 'navy'
                        ? 'bg-gold text-on-gold hover:bg-light-secondary-container'
                        : tier.variant === 'outlined'
                          ? 'bg-transparent text-navy border border-navy hover:bg-light-surface-container'
                          : 'bg-light-primary text-light-on-primary hover:bg-navy-soft'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
