import { useState } from 'react';
import { useRegalf } from '../context/RegalfContext';

interface AuthPageProps {
  mode: 'signin' | 'signup';
}

export function AuthPage({ mode }: AuthPageProps) {
  const { signIn, signUpBasic, navigate } = useRegalf();

  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError('Please enter your email (or REGALF ID) and password.');
      return;
    }
    const res = signIn(identifier, password);
    if (!res.ok) {
      setError(res.error ?? 'Unable to sign in.');
      return;
    }
    setError('');
    navigate('dashboard');
  };

  const handleSignUp = (e: React.FormEvent) => {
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
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const res = signUpBasic(fullName, email, password);
    if (!res.ok) {
      setError(res.error ?? 'Unable to create account.');
      return;
    }
    setError('');
    navigate('dashboard');
  };

  const isSignUp = mode === 'signup';

  return (
    <main className="flex-1 bg-light-surface">
      {/* Top Band */}
      <section className="bg-navy text-on-navy border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-gold">
              {isSignUp ? 'Create Account' : 'Member Access'}
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-navy text-balance">
              {isSignUp ? 'Sign Up for a REGALF ID.' : 'Sign In to Your Account.'}
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl">
              {isSignUp
                ? 'Quickly create your personal REGALF ID. Looking to find co-founders or apply for Cohort 04? Use Join REGALF instead.'
                : 'Enter your registered email or REGALF ID to access your Member Portal, saved matches, and private house bookings.'}
            </p>
          </div>
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-dark-outline-variant pt-gutter-lg lg:pt-0 lg:pl-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-gold">Need Full Access?</span>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Use Join REGALF to create your ID while applying for a cohort or unlocking co-founder
              matching.
            </p>
            <button
              type="button"
              onClick={() => navigate('join')}
              className="self-start mt-1 font-label text-label-sm uppercase text-gold hover:text-on-navy transition-colors cursor-pointer"
            >
              Go to Join REGALF →
            </button>
          </div>
        </div>
      </section>

      {/* Form Card */}
      <section className="py-section">
        <div className="max-w-xl mx-auto px-page-margin">
          {/* 3-option mode switcher */}
          <div
            role="tablist"
            aria-label="Account options"
            className="grid grid-cols-3 mb-gutter-lg p-1 bg-light-surface-container border border-light-outline-variant rounded-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isSignUp}
              onClick={() => {
                setError('');
                navigate('signin');
              }}
              className={`h-10 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap ${
                !isSignUp
                  ? 'bg-navy text-on-navy'
                  : 'text-light-on-surface-variant hover:text-navy'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isSignUp}
              onClick={() => {
                setError('');
                navigate('signup');
              }}
              className={`h-10 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap ${
                isSignUp
                  ? 'bg-navy text-on-navy'
                  : 'text-light-on-surface-variant hover:text-navy'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={false}
              onClick={() => navigate('join')}
              className="h-10 rounded-sm font-label text-label-sm uppercase text-gold-deep hover:text-navy transition-colors cursor-pointer whitespace-nowrap"
            >
              Join REGALF
            </button>
          </div>

          <form
            onSubmit={isSignUp ? handleSignUp : handleSignIn}
            noValidate
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="border-b border-light-outline-variant pb-gutter-md">
              <span className="font-label text-label-sm uppercase text-gold-deep">
                {isSignUp ? 'Basic ID Only' : 'Existing Members'}
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface mt-1">
                {isSignUp ? 'Create Your REGALF ID' : 'Welcome Back'}
              </h2>
            </div>

            {error && (
              <div
                role="alert"
                className="p-gutter-md bg-light-error-container text-light-on-error-container rounded-sm font-body text-body-sm border border-light-error/30"
              >
                {error}
              </div>
            )}

            {isSignUp ? (
              <>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Full Name</span>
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
                  <span className="font-label text-label-sm uppercase text-navy">Email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-navy">Password</span>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 6 characters"
                      className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-navy">
                      Confirm Password
                    </span>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full h-11 mt-2 bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer"
                >
                  Create REGALF ID
                </button>
              </>
            ) : (
              <>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">
                    Email or REGALF ID
                  </span>
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="name@company.com or RGF-ID-1234"
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Password</span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-navy"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full h-11 mt-2 bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer"
                >
                  Sign In
                </button>
              </>
            )}

            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-2 text-center font-body text-body-sm text-light-on-surface-variant">
              {isSignUp ? (
                <p>
                  Already have an ID?{' '}
                  <button
                    type="button"
                    onClick={() => navigate('signin')}
                    className="text-navy font-bold hover:text-gold-deep cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
              ) : (
                <p>
                  Just want to create an ID?{' '}
                  <button
                    type="button"
                    onClick={() => navigate('signup')}
                    className="text-navy font-bold hover:text-gold-deep cursor-pointer"
                  >
                    Sign Up
                  </button>
                </p>
              )}
              <p>
                Want to find co-founders or submit an application?{' '}
                <button
                  type="button"
                  onClick={() => navigate('join')}
                  className="text-gold-deep font-bold hover:text-navy cursor-pointer"
                >
                  Join REGALF
                </button>
              </p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
