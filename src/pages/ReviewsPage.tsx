import { useMemo, useState } from 'react';
import { useRegalf } from '../context/RegalfContext';
import type { HouseCity, ReviewEntry } from '../types';

const OUTCOME_FILTERS: ('All' | ReviewEntry['outcome'])[] = [
  'All',
  'Co-Founder Matched',
  'Venture Launched',
  'Strategy & Growth',
];

export function ReviewsPage() {
  const { reviews, addReview } = useRegalf();
  const [outcomeFilter, setOutcomeFilter] = useState<'All' | ReviewEntry['outcome']>('All');
  const [formOpen, setFormOpen] = useState(false);

  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState<HouseCity>('London');
  const [outcome, setOutcome] = useState<ReviewEntry['outcome']>('Venture Launched');
  const [before, setBefore] = useState('');
  const [change, setChange] = useState('');
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    if (outcomeFilter === 'All') return reviews;
    return reviews.filter((r) => r.outcome === outcomeFilter);
  }, [reviews, outcomeFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !company.trim() || !quote.trim()) {
      setError('Please enter your name, company, and reflection before publishing.');
      return;
    }
    addReview({
      author: author.trim(),
      role: role.trim() || 'Founder',
      company: company.trim(),
      city,
      cohort: 'Cohort 04',
      outcome,
      before: before.trim() || 'Seeking disciplined peer accountability before committing capital.',
      change:
        change.trim() ||
        'Participated in weekly operator critiques and real commercial sprint reviews.',
      quote: quote.trim(),
    });
    setAuthor('');
    setRole('');
    setCompany('');
    setBefore('');
    setChange('');
    setQuote('');
    setError('');
    setFormOpen(false);
  };

  return (
    <main className="flex-1">
      {/* Hero Band */}
      <section className="bg-navy text-on-navy border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-section flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md max-w-2xl">
            <span className="font-label text-label-sm uppercase text-gold">Member Evidence</span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-navy text-balance">
              Outcomes From Inside the Room.
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Direct reflections from Cohort 01–04 founders on co-founder matching, pricing
              overhauls, and commercial sprints executed inside REGALF houses.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFormOpen((prev) => !prev)}
            className="self-start lg:self-auto px-gutter-xl py-gutter-md bg-gold text-on-gold rounded-sm font-label text-label-md uppercase hover:bg-light-secondary-container transition-colors cursor-pointer whitespace-nowrap"
          >
            {formOpen ? 'Close Form' : 'Submit Member Reflection'}
          </button>
        </div>
      </section>

      {/* Optional Submit Reflection Form */}
      {formOpen && (
        <section className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-xl">
          <div className="max-w-3xl mx-auto px-page-margin">
            <form
              onSubmit={handleSubmit}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-md"
            >
              <div className="border-b border-light-outline-variant pb-gutter-md">
                <span className="font-label text-label-sm uppercase text-gold-deep">
                  Cohort Archive
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface mt-1">
                  Record Your Experience
                </h2>
              </div>

              {error && (
                <p className="text-body-sm text-light-error bg-light-error-container p-gutter-sm rounded-sm">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Full Name</span>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Hannah Abbott"
                    className="h-11 px-3 border border-light-outline-variant rounded-sm font-body text-body-md bg-light-surface focus:outline-none focus:border-navy"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Role</span>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Co-Founder & CEO"
                    className="h-11 px-3 border border-light-outline-variant rounded-sm font-body text-body-md bg-light-surface focus:outline-none focus:border-navy"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Company</span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Alder Logistics"
                    className="h-11 px-3 border border-light-outline-variant rounded-sm font-body text-body-md bg-light-surface focus:outline-none focus:border-navy"
                  />
                </label>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-navy">House</span>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value as HouseCity)}
                      className="h-11 px-3 border border-light-outline-variant rounded-sm font-body text-body-md bg-light-surface focus:outline-none focus:border-navy"
                    >
                      <option value="London">London</option>
                      <option value="New York">New York</option>
                      <option value="Singapore">Singapore</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-navy">Outcome</span>
                    <select
                      value={outcome}
                      onChange={(e) => setOutcome(e.target.value as ReviewEntry['outcome'])}
                      className="h-11 px-3 border border-light-outline-variant rounded-sm font-body text-body-md bg-light-surface focus:outline-none focus:border-navy"
                    >
                      <option value="Venture Launched">Venture Launched</option>
                      <option value="Co-Founder Matched">Co-Founder Matched</option>
                      <option value="Strategy & Growth">Strategy &amp; Growth</option>
                    </select>
                  </label>
                </div>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">
                  Core Reflection
                </span>
                <textarea
                  rows={3}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="What concretely changed in how you build or partner?"
                  className="p-3 border border-light-outline-variant rounded-sm font-body text-body-md bg-light-surface focus:outline-none focus:border-navy"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">
                    Before Joining (Optional)
                  </span>
                  <input
                    type="text"
                    value={before}
                    onChange={(e) => setBefore(e.target.value)}
                    placeholder="Where you were stuck"
                    className="h-11 px-3 border border-light-outline-variant rounded-sm font-body text-body-md bg-light-surface focus:outline-none focus:border-navy"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">
                    Result (Optional)
                  </span>
                  <input
                    type="text"
                    value={change}
                    onChange={(e) => setChange(e.target.value)}
                    placeholder="What changed inside REGALF"
                    className="h-11 px-3 border border-light-outline-variant rounded-sm font-body text-body-md bg-light-surface focus:outline-none focus:border-navy"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="px-gutter-lg py-gutter-sm border border-light-outline-variant text-navy rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-xl py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Publish Reflection
                </button>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* Filter & Reviews */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center gap-gutter-xs border-b border-light-outline-variant pb-gutter-lg" role="group" aria-label="Filter reviews by outcome">
            {OUTCOME_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOutcomeFilter(item)}
                className={`px-gutter-md py-gutter-xs h-10 rounded-sm border font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  outcomeFilter === item
                    ? 'bg-navy text-on-navy border-navy'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-navy hover:text-navy'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            {filtered.map((entry) => (
              <article
                key={entry.id}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm text-body-sm">
                    <span className="font-label text-label-sm uppercase text-gold-deep">
                      {entry.outcome}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {entry.city} · {entry.cohort}
                    </span>
                  </div>
                  <blockquote className="font-display text-headline-sm text-light-on-surface leading-relaxed">
                    &ldquo;{entry.quote}&rdquo;
                  </blockquote>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                    <div>
                      <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                        Before
                      </span>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                        {entry.before}
                      </p>
                    </div>
                    <div>
                      <span className="font-label text-label-sm uppercase text-navy">Outcome</span>
                      <p className="font-body text-body-sm text-light-on-surface mt-1">
                        {entry.change}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pt-gutter-md border-t border-light-outline-variant">
                  <p className="font-title text-title-md text-light-on-surface">{entry.author}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {entry.role} · {entry.company}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
