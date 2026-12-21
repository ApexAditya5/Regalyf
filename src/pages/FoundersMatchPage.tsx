import { useMemo, useState } from 'react';
import { useRegalf } from '../context/RegalfContext';
import { FOUNDER_PROFILES } from '../data/regalfData';
import type { FounderDiscipline, FounderProfile, HouseCity } from '../types';

const CITY_FILTERS: ('All' | HouseCity)[] = ['All', 'London', 'New York', 'Singapore'];
const DISCIPLINE_FILTERS: ('All' | FounderDiscipline)[] = [
  'All',
  'Technical',
  'Commercial',
  'Product',
  'Operations',
  'Capital',
];

export function FoundersMatchPage() {
  const {
    interestedFounders,
    expressInterest,
    removeInterest,
    premiumUnlocked,
    setPremiumUnlocked,
    navigate,
  } = useRegalf();

  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState<'All' | HouseCity>('All');
  const [disciplineFilter, setDisciplineFilter] = useState<'All' | FounderDiscipline>('All');
  const [selectedFounder, setSelectedFounder] = useState<FounderProfile | null>(null);
  const [introNote, setIntroNote] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOUNDER_PROFILES.filter((p) => {
      if (cityFilter !== 'All' && p.city !== cityFilter) return false;
      if (disciplineFilter !== 'All' && p.discipline !== disciplineFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.ventureName.toLowerCase().includes(q) ||
        p.thesis.toLowerCase().includes(q) ||
        p.seeking.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q)
      );
    });
  }, [query, cityFilter, disciplineFilter]);

  const openDossier = (profile: FounderProfile) => {
    setSelectedFounder(profile);
    setIntroNote(interestedFounders[profile.id] ?? '');
  };

  const handleInterestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFounder) return;
    const trimmed =
      introNote.trim() ||
      `Interested in exploring ${selectedFounder.ventureName} and comparing operating priorities.`;
    expressInterest(selectedFounder.id, trimmed);
    setSelectedFounder(null);
  };

  const interestedCount = Object.keys(interestedFounders).length;

  return (
    <main className="flex-1">
      {/* Header Band */}
      <section className="bg-navy text-on-navy border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-gold">
              The Founders&apos; Match
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-navy text-balance">
              Vetted Builders. Direct Partnerships.
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl">
              Inspect verified operator dossiers across London, New York, and Singapore. Express
              formal interest to initiate structured co-founder conversations.
            </p>
          </div>
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-dark-outline-variant pt-gutter-lg lg:pt-0 lg:pl-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-gold">Access Mode</span>
              <span className="font-mono text-mono-md text-on-navy tabular-nums">
                {interestedCount} Saved
              </span>
            </div>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              {premiumUnlocked
                ? 'Unredacted contact details and direct introduction notes are active.'
                : 'Preview mode hides direct member email addresses until Premium access is unlocked.'}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setPremiumUnlocked(!premiumUnlocked)}
                className="px-gutter-lg py-gutter-sm bg-gold text-on-gold rounded-sm font-label text-label-sm uppercase hover:bg-light-secondary-container transition-colors cursor-pointer whitespace-nowrap"
              >
                {premiumUnlocked ? 'Return to Preview' : 'Unlock Full Dossiers'}
              </button>
              {interestedCount > 0 && (
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="px-gutter-md py-gutter-sm border border-dark-outline text-on-navy rounded-sm font-label text-label-sm uppercase hover:border-gold hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
                >
                  View in Portal
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <label className="relative flex-1 max-w-md">
              <span className="sr-only">Search founder profiles</span>
              <span
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by venture, discipline, or thesis"
                className="w-full h-11 pl-10 pr-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-navy"
              />
            </label>

            <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Filter by house city">
              {CITY_FILTERS.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`px-gutter-md py-gutter-xs h-10 rounded-sm border font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    cityFilter === city
                      ? 'bg-navy text-on-navy border-navy'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-navy hover:text-navy'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant" role="group" aria-label="Filter by discipline">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant mr-gutter-sm">
              Discipline:
            </span>
            {DISCIPLINE_FILTERS.map((disc) => (
              <button
                key={disc}
                type="button"
                onClick={() => setDisciplineFilter(disc)}
                className={`px-gutter-md py-1 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  disciplineFilter === disc
                    ? 'bg-gold-tint text-on-gold-tint border border-gold'
                    : 'text-light-on-surface-variant hover:text-navy border border-transparent'
                }`}
              >
                {disc}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin">
          {filtered.length === 0 ? (
            <div className="border border-light-outline-variant bg-light-surface-container-lowest rounded-sm p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <p className="font-headline text-headline-sm text-light-on-surface">
                No founder profiles match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCityFilter('All');
                  setDisciplineFilter('All');
                }}
                className="px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filtered.map((profile) => {
                const isInterested = Boolean(interestedFounders[profile.id]);
                return (
                  <article
                    key={profile.id}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg hover:border-navy transition-colors duration-state-change"
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <div className="flex items-start justify-between gap-gutter-md">
                        <div className="flex items-center gap-gutter-md">
                          <div className="w-12 h-12 rounded-sm bg-navy text-gold font-display text-title-lg flex items-center justify-center shrink-0">
                            {profile.initials}
                          </div>
                          <div>
                            <h2 className="font-headline text-headline-sm text-light-on-surface">
                              {profile.name}
                            </h2>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {profile.city} · {profile.cohort}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="font-body text-body-sm text-gold-deep">
                        {profile.discipline} · {profile.stage}
                      </div>

                      <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
                        <span className="font-label text-label-sm uppercase text-navy">
                          {profile.ventureName}
                        </span>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {profile.thesis}
                        </p>
                      </div>

                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                          Seeking Partner
                        </span>
                        <p className="font-body text-body-sm text-light-on-surface">
                          {profile.seeking}
                        </p>
                      </div>
                    </div>

                    <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => openDossier(profile)}
                        className="flex-1 h-10 inline-flex items-center justify-center px-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-sm uppercase hover:bg-navy-soft transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isInterested ? 'Update Note' : 'Inspect Dossier'}
                      </button>
                      {isInterested && (
                        <button
                          type="button"
                          onClick={() => removeInterest(profile.id)}
                          aria-label={`Withdraw interest in ${profile.name}`}
                          className="h-10 px-gutter-md border border-light-outline-variant text-navy rounded-sm font-label text-label-sm uppercase hover:border-navy transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Saved
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Dossier Drawer Modal */}
      {selectedFounder && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-navy/70"
          onClick={() => setSelectedFounder(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl h-full overflow-y-auto bg-light-surface border-l border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="w-14 h-14 rounded-sm bg-navy text-gold font-display text-headline-sm flex items-center justify-center shrink-0">
                  {selectedFounder.initials}
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-gold-deep">
                    {selectedFounder.city} · {selectedFounder.cohort}
                  </span>
                  <h2 id="dossier-title" className="font-headline text-headline-md text-light-on-surface">
                    {selectedFounder.name}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {selectedFounder.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close dossier"
                onClick={() => setSelectedFounder(null)}
                className="w-10 h-10 inline-flex items-center justify-center border border-light-outline-variant rounded-sm text-navy hover:bg-light-surface-container cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div>
                <h3 className="font-label text-label-sm uppercase text-navy mb-1">
                  Active Venture Thesis — {selectedFounder.ventureName}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {selectedFounder.thesis}
                </p>
              </div>
              <div>
                <h3 className="font-label text-label-sm uppercase text-navy mb-1">
                  Verified Operating Track Record
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {selectedFounder.trackRecord}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md py-gutter-md border-y border-light-outline-variant">
                <div>
                  <span className="font-label text-label-sm uppercase text-gold-deep">Seeking</span>
                  <p className="font-body text-body-sm text-light-on-surface mt-1">
                    {selectedFounder.seeking}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-gold-deep">
                    Commitment
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface mt-1">
                    {selectedFounder.availability}
                  </p>
                </div>
              </div>

              <div className="p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-navy">
                  Direct Contact Details
                </span>
                {premiumUnlocked ? (
                  <p className="font-mono text-mono-md text-navy">
                    {selectedFounder.email} · {selectedFounder.handle}
                  </p>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Redacted in preview mode. Unlock full dossiers to inspect direct contact info.
                    </p>
                    <button
                      type="button"
                      onClick={() => setPremiumUnlocked(true)}
                      className="px-gutter-md py-gutter-xs bg-gold text-on-gold rounded-sm font-label text-label-sm uppercase cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Unlock
                    </button>
                  </div>
                )}
              </div>
            </div>

            <form onSubmit={handleInterestSubmit} className="flex flex-col gap-gutter-md mt-auto pt-gutter-md border-t border-light-outline-variant">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-navy">
                  Introduction Note
                </span>
                <textarea
                  rows={4}
                  value={introNote}
                  onChange={(e) => setIntroNote(e.target.value)}
                  placeholder="Share briefly what you have built and why this partnership aligns."
                  className="w-full p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                />
              </label>
              <div className="flex items-center justify-end gap-gutter-md">
                <button
                  type="button"
                  onClick={() => setSelectedFounder(null)}
                  className="px-gutter-lg py-gutter-sm border border-light-outline-variant text-navy rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-xl py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer"
                >
                  {interestedFounders[selectedFounder.id]
                    ? 'Save Updated Note'
                    : 'Express Formal Interest'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
