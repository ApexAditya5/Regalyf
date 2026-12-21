import { useState } from 'react';
import { useRegalf } from '../context/RegalfContext';
import { MEMBERSHIP_TIERS } from '../data/regalfData';
import type { ApplicationRecord, HouseCity, MembershipPathway } from '../types';

const HOUSES: HouseCity[] = ['London', 'New York', 'Singapore'];

export function JoinPage() {
  const { selectedJoinPathway, submitApplication, navigate } = useRegalf();

  const [pathway, setPathway] = useState<MembershipPathway>(selectedJoinPathway);
  const [preferredCity, setPreferredCity] = useState<HouseCity>('London');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [website, setWebsite] = useState('');
  const [background, setBackground] = useState('');
  const [objective, setObjective] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<ApplicationRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!currentRole.trim()) {
      setError('Please specify your current role or company.');
      return;
    }
    if (background.trim().length < 24) {
      setError('Please include a brief summary of what you are building or have operated (at least 24 characters).');
      return;
    }

    setError('');
    const record = submitApplication({
      pathway,
      preferredCity,
      fullName: fullName.trim(),
      email: email.trim(),
      currentRole: currentRole.trim(),
      website: website.trim(),
      background: background.trim(),
      objective: objective.trim() || 'Working critiques and co-founder collaboration.',
    });
    setSubmittedRecord(record);
  };

  if (submittedRecord) {
    return (
      <main className="flex-1 bg-light-surface py-section lg:py-section-lg">
        <div className="max-w-3xl mx-auto px-page-margin">
          <div className="bg-light-surface-container-lowest border border-gold rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
              <span className="font-label text-label-sm uppercase text-gold-deep">
                Application Recorded
              </span>
              <h1 className="font-display text-display-md-mobile md:text-headline-lg text-light-on-surface">
                Welcome to the Consideration Queue.
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md bg-navy text-on-navy p-gutter-lg rounded-sm">
              <div>
                <span className="font-label text-label-sm uppercase text-gold">Queue Number</span>
                <p className="font-mono text-title-lg text-on-navy mt-1 tabular-nums">
                  {submittedRecord.queueNumber}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-gold">Preferred House</span>
                <p className="font-headline text-headline-sm text-on-navy mt-1">
                  {submittedRecord.preferredCity}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-gold">Status</span>
                <p className="font-body text-body-md text-on-navy mt-1">
                  {submittedRecord.status}
                </p>
              </div>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              Thank you, {submittedRecord.fullName}. Your dossier has been assigned to our Cohort
              04 admissions desk and is saved in your local Member Portal so you can inspect status,
              explore The Founders&apos; Match, and reserve upcoming house sessions.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer"
              >
                Open Member Portal
              </button>
              <button
                type="button"
                onClick={() => navigate('founders-match')}
                className="px-gutter-lg py-gutter-md border border-navy text-navy rounded-sm font-label text-label-md uppercase hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                Browse Founder Network
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      {/* Navy Intro Band */}
      <section className="bg-navy text-on-navy border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-gold">
              Cohort 04 Admissions
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-navy text-balance">
              Enter the Consideration Queue.
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl">
              We review every dossier individually—looking for evidence of execution, intellectual
              honesty, and the ambition to build something durable alongside peers.
            </p>
          </div>
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-dark-outline-variant pt-gutter-lg lg:pt-0 lg:pl-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-gold">Review Cadence</span>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Committee evaluations take place every Thursday in Mayfair, SoHo, and Club Street.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg"
          >
            {error && (
              <div
                role="alert"
                className="p-gutter-md bg-light-error-container text-light-on-error-container rounded-sm font-body text-body-sm border border-light-error/30"
              >
                {error}
              </div>
            )}

            {/* Pathway Selection */}
            <fieldset className="flex flex-col gap-gutter-sm">
              <legend className="font-label text-label-sm uppercase text-navy mb-2">
                01. Select Pathway
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                {MEMBERSHIP_TIERS.map((tier) => {
                  const selected = pathway === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setPathway(tier.id)}
                      className={`text-left p-gutter-md rounded-sm border transition-colors cursor-pointer flex flex-col gap-1 ${
                        selected
                          ? 'bg-navy text-on-navy border-navy'
                          : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-navy'
                      }`}
                    >
                      <span
                        className={`font-label text-label-sm uppercase ${
                          selected ? 'text-gold' : 'text-gold-deep'
                        }`}
                      >
                        {tier.priceMonthly}
                      </span>
                      <span className="font-title text-title-md">{tier.title}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* House Selection */}
            <fieldset className="flex flex-col gap-gutter-sm">
              <legend className="font-label text-label-sm uppercase text-navy mb-2">
                02. Preferred Private House
              </legend>
              <div className="flex flex-wrap gap-gutter-sm">
                {HOUSES.map((house) => (
                  <button
                    key={house}
                    type="button"
                    onClick={() => setPreferredCity(house)}
                    className={`h-11 px-gutter-lg rounded-sm border font-label text-label-sm uppercase transition-colors cursor-pointer ${
                      preferredCity === house
                        ? 'bg-gold-tint text-on-gold-tint border-gold'
                        : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-navy hover:text-navy'
                    }`}
                  >
                    {house}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">Full Name *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Arthur Pendelton"
                  className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">Email *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">
                  Current Role &amp; Company *
                </span>
                <input
                  type="text"
                  required
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  placeholder="Founder, Northbridge Systems"
                  className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">
                  LinkedIn or Site (Optional)
                </span>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://"
                  className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-navy">
                Entrepreneurial Background &amp; What You Are Building *
              </span>
              <textarea
                rows={4}
                required
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                placeholder="Describe your operating history, current venture thesis, or most concrete project shipped."
                className="p-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-navy">
                Primary Objective Inside REGALF
              </span>
              <input
                type="text"
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                placeholder="e.g. Find a technical co-founder, join commercial sprints, critique pricing"
                className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
              />
            </label>

            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Submissions are confidential and reviewed strictly by the admissions committee.
              </p>
              <button
                type="submit"
                className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Submit Application
              </button>
            </div>
          </form>

          {/* Sidebar Checklist */}
          <aside className="lg:col-span-4 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-gold-deep">
                Admissions Process
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                What Happens Next
              </h2>
            </div>

            <ol className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
              <li className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-gold-deep tabular-nums">01</span>
                <p className="font-title text-title-md text-light-on-surface">Queue Number Issued</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Immediately receive your Cohort 04 reference ID and live portal access.
                </p>
              </li>
              <li className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-gold-deep tabular-nums">02</span>
                <p className="font-title text-title-md text-light-on-surface">Operator Committee Review</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Two practicing founders review your track record and current project thesis.
                </p>
              </li>
              <li className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-gold-deep tabular-nums">03</span>
                <p className="font-title text-title-md text-light-on-surface">House Conversation</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Shortlisted candidates are invited for a 30-minute conversation in person or remotely.
                </p>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </main>
  );
}
