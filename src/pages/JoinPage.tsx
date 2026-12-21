import { useState } from 'react';
import { useRegalf } from '../context/RegalfContext';
import { MEMBERSHIP_TIERS } from '../data/regalfData';
import type {
  ApplicationRecord,
  HouseCity,
  JoinIntent,
  MemberAccount,
  MembershipPathway,
} from '../types';

const HOUSES: HouseCity[] = ['London', 'New York', 'Singapore'];

export function JoinPage() {
  const {
    currentUser,
    selectedJoinPathway,
    selectedJoinIntent,
    submitApplication,
    navigate,
  } = useRegalf();

  const [intent, setIntent] = useState<JoinIntent>(selectedJoinIntent);
  const [pathway, setPathway] = useState<MembershipPathway>(
    selectedJoinIntent === 'cofounder' ? 'founders-match' : selectedJoinPathway
  );
  const [preferredCity, setPreferredCity] = useState<HouseCity>('London');
  const [fullName, setFullName] = useState(currentUser?.fullName ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [password, setPassword] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [website, setWebsite] = useState('');
  const [background, setBackground] = useState('');
  const [objective, setObjective] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    record: ApplicationRecord;
    account: MemberAccount;
  } | null>(null);

  const handleIntentChange = (next: JoinIntent) => {
    setIntent(next);
    if (next === 'cofounder') {
      setPathway('founders-match');
    } else if (pathway === 'founders-match') {
      setPathway('queue');
    }
  };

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
    if (!currentUser && password.length < 6) {
      setError('Please choose a password (minimum 6 characters) to create your REGALF ID.');
      return;
    }
    if (!currentRole.trim()) {
      setError('Please specify your current role or company.');
      return;
    }
    if (background.trim().length < 24) {
      setError(
        'Please include a brief summary of what you are building or have operated (at least 24 characters).'
      );
      return;
    }

    setError('');
    const result = submitApplication(
      {
        pathway,
        preferredCity,
        fullName: fullName.trim(),
        email: email.trim(),
        currentRole: currentRole.trim(),
        website: website.trim(),
        background: background.trim(),
        objective:
          objective.trim() ||
          (intent === 'cofounder'
            ? 'Find a vetted co-founder through The Founders’ Match.'
            : 'Working critiques and Cohort 04 membership consideration.'),
      },
      {
        password: currentUser ? undefined : password,
        intent,
      }
    );
    setSubmitted(result);
  };

  if (submitted) {
    const isCofounder = submitted.account.accountType === 'cofounder';
    return (
      <main className="flex-1 bg-light-surface py-section lg:py-section-lg">
        <div className="max-w-3xl mx-auto px-page-margin">
          <div className="bg-light-surface-container-lowest border border-gold rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
              <span className="font-label text-label-sm uppercase text-gold-deep">
                {isCofounder ? 'Co-Founder ID Activated' : 'ID Issued & Application Recorded'}
              </span>
              <h1 className="font-display text-display-md-mobile md:text-headline-lg text-light-on-surface">
                {isCofounder
                  ? "Welcome to The Founders' Match."
                  : 'Welcome to the Consideration Queue.'}
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md bg-navy text-on-navy p-gutter-lg rounded-sm">
              <div>
                <span className="font-label text-label-sm uppercase text-gold">REGALF ID</span>
                <p className="font-mono text-title-lg text-on-navy mt-1 tabular-nums">
                  {submitted.account.id}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-gold">
                  {isCofounder ? 'Network Access' : 'Queue Number'}
                </span>
                <p className="font-mono text-title-lg text-on-navy mt-1 tabular-nums">
                  {isCofounder ? 'Unlocked' : submitted.record.queueNumber}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-gold">Home House</span>
                <p className="font-headline text-headline-sm text-on-navy mt-1">
                  {submitted.record.preferredCity}
                </p>
              </div>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              Thank you, {submitted.record.fullName}. Your personal REGALF ID (
              <span className="font-mono text-navy">{submitted.account.id}</span>) is now signed in
              and linked to your {isCofounder ? 'co-founder matching profile' : 'Cohort 04 application'}.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => navigate(isCofounder ? 'founders-match' : 'dashboard')}
                className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer"
              >
                {isCofounder ? 'Browse Co-Founders' : 'Open Member Portal'}
              </button>
              <button
                type="button"
                onClick={() => navigate(isCofounder ? 'dashboard' : 'founders-match')}
                className="px-gutter-lg py-gutter-md border border-navy text-navy rounded-sm font-label text-label-md uppercase hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                {isCofounder ? 'Open Member Portal' : 'Browse Founder Network'}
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
            <span className="font-label text-label-sm uppercase text-gold">Join REGALF</span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-navy text-balance">
              Create Your ID to Find Co-Founders or Apply.
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl">
              Join REGALF sets up your member ID together with your goal—whether matching with
              vetted co-founders or submitting an application to Cohort 04.
            </p>
          </div>
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-dark-outline-variant pt-gutter-lg lg:pt-0 lg:pl-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-gold">Just Need an ID?</span>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Prefer to create a basic account first without applying or matching yet?
            </p>
            <div className="flex items-center gap-gutter-md pt-1">
              <button
                type="button"
                onClick={() => navigate('signup')}
                className="font-label text-label-sm uppercase text-gold hover:text-on-navy cursor-pointer"
              >
                Sign Up →
              </button>
              <button
                type="button"
                onClick={() => navigate('signin')}
                className="font-label text-label-sm uppercase text-dark-on-surface-variant hover:text-on-navy cursor-pointer"
              >
                Sign In →
              </button>
            </div>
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

            {/* Step 01: Primary Goal (Find Co-Founders vs Apply) */}
            <fieldset className="flex flex-col gap-gutter-sm">
              <legend className="font-label text-label-sm uppercase text-navy mb-2">
                01. What Are You Joining REGALF For?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => handleIntentChange('cofounder')}
                  className={`text-left p-gutter-md rounded-sm border transition-colors cursor-pointer flex flex-col gap-1 ${
                    intent === 'cofounder'
                      ? 'bg-navy text-on-navy border-navy'
                      : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-navy'
                  }`}
                >
                  <span
                    className={`font-label text-label-sm uppercase ${
                      intent === 'cofounder' ? 'text-gold' : 'text-gold-deep'
                    }`}
                  >
                    The Founders&apos; Match
                  </span>
                  <span className="font-title text-title-md">Find Co-Founders</span>
                  <span
                    className={`font-body text-body-sm ${
                      intent === 'cofounder'
                        ? 'text-dark-on-surface-variant'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    Create your ID and unlock full partner dossiers &amp; direct introductions.
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleIntentChange('application')}
                  className={`text-left p-gutter-md rounded-sm border transition-colors cursor-pointer flex flex-col gap-1 ${
                    intent === 'application'
                      ? 'bg-navy text-on-navy border-navy'
                      : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-navy'
                  }`}
                >
                  <span
                    className={`font-label text-label-sm uppercase ${
                      intent === 'application' ? 'text-gold' : 'text-gold-deep'
                    }`}
                  >
                    Cohort 04 &amp; Programs
                  </span>
                  <span className="font-title text-title-md">Apply for an Application</span>
                  <span
                    className={`font-body text-body-sm ${
                      intent === 'application'
                        ? 'text-dark-on-surface-variant'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    Create your ID and submit your dossier for committee review &amp; queue ID.
                  </span>
                </button>
              </div>
            </fieldset>

            {/* Pathway Selection */}
            <fieldset className="flex flex-col gap-gutter-sm">
              <legend className="font-label text-label-sm uppercase text-navy mb-2">
                02. Select Membership Pathway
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
                          ? 'bg-gold-tint text-on-gold-tint border-gold'
                          : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-navy'
                      }`}
                    >
                      <span className="font-label text-label-sm uppercase text-gold-deep">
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
                03. Preferred Private House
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

            {/* Personal Details & ID Creation */}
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
              {!currentUser && (
                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="font-label text-label-sm uppercase text-navy">
                    Create Password (for your REGALF ID) *
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                  />
                </label>
              )}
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
                {intent === 'cofounder'
                  ? 'What You Are Building & Partner Profile Sought *'
                  : 'Entrepreneurial Background & What You Are Building *'}
              </span>
              <textarea
                rows={4}
                required
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                placeholder={
                  intent === 'cofounder'
                    ? 'Share your operating background and what kind of co-founder you are looking to meet.'
                    : 'Describe your operating history, current venture thesis, or most concrete project shipped.'
                }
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
                {currentUser
                  ? `Signed in as ${currentUser.id} · will link directly to your account.`
                  : 'Creates your REGALF ID and submits your onboarding dossier in one step.'}
              </p>
              <button
                type="submit"
                className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {intent === 'cofounder'
                  ? 'Create ID & Match'
                  : 'Create ID & Submit'}
              </button>
            </div>
          </form>

          {/* Sidebar Checklist */}
          <aside className="lg:col-span-4 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-gold-deep">
                Three Clear Options
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                How Accounts Work
              </h2>
            </div>

            <ol className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
              <li className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-gold-deep tabular-nums">01</span>
                <p className="font-title text-title-md text-light-on-surface">Sign Up</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Create a basic REGALF ID in seconds with just your name, email, and password.
                </p>
              </li>
              <li className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-gold-deep tabular-nums">02</span>
                <p className="font-title text-title-md text-light-on-surface">Sign In</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Log in anytime using your email or REGALF ID to return to your portal.
                </p>
              </li>
              <li className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-gold-deep tabular-nums">03</span>
                <p className="font-title text-title-md text-light-on-surface">Join REGALF</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Create your ID while choosing to find co-founders or apply for Cohort 04.
                </p>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </main>
  );
}
