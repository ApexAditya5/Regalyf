import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_REVIEWS } from '../data/regalfData';
import type {
  ApplicationRecord,
  HouseCity,
  InfoModalType,
  JoinIntent,
  MemberAccount,
  MembershipPathway,
  ReviewEntry,
  RoomBooking,
  RoutePath,
} from '../types';

interface PersistedState {
  accounts: MemberAccount[];
  currentAccountId: string | null;
  application: ApplicationRecord | null;
  interestedFounders: Record<string, string>; // founderId -> note
  rsvpSessionIds: string[];
  roomBookings: RoomBooking[];
  premiumUnlocked: boolean;
  customReviews: ReviewEntry[];
  activePathway: MembershipPathway;
  joinIntent: JoinIntent;
}

const STORAGE_KEY = 'regalf_state_v1';

const DEFAULT_PERSISTED: PersistedState = {
  accounts: [],
  currentAccountId: null,
  application: null,
  interestedFounders: {},
  rsvpSessionIds: ['s-01'],
  roomBookings: [
    {
      id: 'b-initial-1',
      city: 'London',
      room: 'The Walnut Reading Room',
      date: '2027-01-21',
      slot: '14:00 – 16:00',
      purpose: 'Co-founder diligence review',
    },
  ],
  premiumUnlocked: false,
  customReviews: [],
  activePathway: 'queue',
  joinIntent: 'application',
};

function readInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED,
      ...parsed,
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
      currentAccountId:
        typeof parsed.currentAccountId === 'string' ? parsed.currentAccountId : null,
      joinIntent: parsed.joinIntent === 'cofounder' ? 'cofounder' : 'application',
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

interface AuthResult {
  ok: boolean;
  error?: string;
  account?: MemberAccount;
}

interface RegalfContextValue {
  route: RoutePath;
  navigate: (next: RoutePath, anchorId?: string) => void;
  currentUser: MemberAccount | null;
  accounts: MemberAccount[];
  signUpBasic: (fullName: string, email: string, password: string) => AuthResult;
  signIn: (identifier: string, password: string) => AuthResult;
  signOut: () => void;
  application: ApplicationRecord | null;
  submitApplication: (
    data: Omit<ApplicationRecord, 'queueNumber' | 'submittedAt' | 'status'>,
    options?: { password?: string; intent?: JoinIntent }
  ) => { record: ApplicationRecord; account: MemberAccount };
  updateApplicationProfile: (
    updates: Partial<
      Pick<ApplicationRecord, 'fullName' | 'email' | 'currentRole' | 'preferredCity' | 'pathway'>
    >
  ) => void;
  interestedFounders: Record<string, string>;
  expressInterest: (founderId: string, note: string) => void;
  removeInterest: (founderId: string) => void;
  rsvpSessionIds: string[];
  toggleRsvp: (sessionId: string) => void;
  roomBookings: RoomBooking[];
  addRoomBooking: (booking: Omit<RoomBooking, 'id'>) => void;
  cancelRoomBooking: (id: string) => void;
  premiumUnlocked: boolean;
  setPremiumUnlocked: (unlocked: boolean) => void;
  reviews: ReviewEntry[];
  addReview: (entry: Omit<ReviewEntry, 'id'>) => void;
  selectedJoinPathway: MembershipPathway;
  selectedJoinIntent: JoinIntent;
  openJoinWithPathway: (pathway: MembershipPathway, intent?: JoinIntent) => void;
  infoModal: InfoModalType;
  setInfoModal: (type: InfoModalType) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const RegalfContext = createContext<RegalfContextValue | null>(null);

function parseHashRoute(): RoutePath {
  const hash = window.location.hash.replace(/^#\/?/, '').split('#')[0];
  const valid: RoutePath[] = [
    'home',
    'journey',
    'founders-match',
    'reviews',
    'join',
    'signin',
    'signup',
    'dashboard',
  ];
  return valid.includes(hash as RoutePath) ? (hash as RoutePath) : 'home';
}

function generateMemberId(): string {
  const num = 1000 + Math.floor(Math.random() * 9000);
  return `RGF-ID-${num}`;
}

export function RegalfProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RoutePath>(() => parseHashRoute());
  const [state, setState] = useState<PersistedState>(() => readInitialState());
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const navigate = useCallback((next: RoutePath, anchorId?: string) => {
    setRoute(next);
    window.location.hash = next === 'home' ? '' : `/${next}`;
    if (anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const currentUser =
    state.accounts.find((acc) => acc.id === state.currentAccountId) ?? null;

  const signUpBasic = useCallback(
    (fullName: string, email: string, password: string): AuthResult => {
      const normalizedEmail = email.trim().toLowerCase();
      const exists = state.accounts.some(
        (acc) => acc.email.toLowerCase() === normalizedEmail
      );
      if (exists) {
        return {
          ok: false,
          error: 'An account with this email already exists. Please sign in instead.',
        };
      }

      const account: MemberAccount = {
        id: generateMemberId(),
        fullName: fullName.trim(),
        email: normalizedEmail,
        password,
        createdAt: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        accountType: 'basic',
      };

      setState((prev) => ({
        ...prev,
        accounts: [account, ...prev.accounts],
        currentAccountId: account.id,
      }));
      showToast(`Account created · ${account.id}`);
      return { ok: true, account };
    },
    [state.accounts, showToast]
  );

  const signIn = useCallback(
    (identifier: string, password: string): AuthResult => {
      const lookup = identifier.trim().toLowerCase();
      const matched = state.accounts.find(
        (acc) =>
          acc.email.toLowerCase() === lookup || acc.id.toLowerCase() === lookup
      );
      if (!matched) {
        return {
          ok: false,
          error: 'No REGALF ID found for that email or ID. Please sign up or join first.',
        };
      }
      if (matched.password !== password) {
        return {
          ok: false,
          error: 'Incorrect password. Please try again.',
        };
      }

      setState((prev) => ({
        ...prev,
        currentAccountId: matched.id,
      }));
      showToast(`Signed in · ${matched.id}`);
      return { ok: true, account: matched };
    },
    [state.accounts, showToast]
  );

  const signOut = useCallback(() => {
    setState((prev) => ({ ...prev, currentAccountId: null }));
    showToast('Signed out');
    navigate('home');
  }, [navigate, showToast]);

  const openJoinWithPathway = useCallback(
    (pathway: MembershipPathway, intent?: JoinIntent) => {
      setState((prev) => ({
        ...prev,
        activePathway: pathway,
        joinIntent:
          intent ?? (pathway === 'founders-match' ? 'cofounder' : 'application'),
      }));
      navigate('join');
    },
    [navigate]
  );

  const submitApplication = useCallback(
    (
      data: Omit<ApplicationRecord, 'queueNumber' | 'submittedAt' | 'status'>,
      options?: { password?: string; intent?: JoinIntent }
    ): { record: ApplicationRecord; account: MemberAccount } => {
      const intent: JoinIntent =
        options?.intent ??
        (data.pathway === 'founders-match' ? 'cofounder' : 'application');

      const serial = 114 + Math.floor(Math.random() * 68);
      const record: ApplicationRecord = {
        ...data,
        queueNumber: `RGF-04-${serial}`,
        submittedAt: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        status: 'Under Committee Review',
      };

      const normalizedEmail = data.email.trim().toLowerCase();
      const existing = state.accounts.find(
        (acc) =>
          acc.id === state.currentAccountId ||
          acc.email.toLowerCase() === normalizedEmail
      );

      const account: MemberAccount = existing
        ? {
            ...existing,
            fullName: data.fullName.trim(),
            email: normalizedEmail,
            password: options?.password?.trim() || existing.password,
            accountType: intent === 'cofounder' ? 'cofounder' : 'applicant',
          }
        : {
            id: generateMemberId(),
            fullName: data.fullName.trim(),
            email: normalizedEmail,
            password: options?.password || 'regalf2027',
            createdAt: record.submittedAt,
            accountType: intent === 'cofounder' ? 'cofounder' : 'applicant',
          };

      setState((prev) => {
        const nextAccounts = existing
          ? prev.accounts.map((acc) => (acc.id === existing.id ? account : acc))
          : [account, ...prev.accounts];
        return {
          ...prev,
          accounts: nextAccounts,
          currentAccountId: account.id,
          application: record,
          activePathway: data.pathway,
          joinIntent: intent,
          premiumUnlocked:
            intent === 'cofounder' ||
            data.pathway === 'founders-match' ||
            prev.premiumUnlocked,
        };
      });

      showToast(
        intent === 'cofounder'
          ? `ID issued (${account.id}) · Founders' Match ready`
          : `ID issued (${account.id}) · Queue ${record.queueNumber}`
      );
      return { record, account };
    },
    [state.accounts, state.currentAccountId, showToast]
  );

  const updateApplicationProfile = useCallback(
    (
      updates: Partial<
        Pick<
          ApplicationRecord,
          'fullName' | 'email' | 'currentRole' | 'preferredCity' | 'pathway'
        >
      >
    ) => {
      setState((prev) => {
        const activeAccount = prev.accounts.find(
          (acc) => acc.id === prev.currentAccountId
        );
        const base: ApplicationRecord = prev.application ?? {
          queueNumber: 'RGF-04-089',
          submittedAt: '12 Jan 2027',
          pathway: prev.activePathway,
          preferredCity: 'London' as HouseCity,
          fullName: activeAccount?.fullName ?? 'Member Preview',
          email: activeAccount?.email ?? 'member@regalf.org',
          currentRole: 'Founder & Operator',
          website: '',
          background: 'Building an enduring B2B company inside Cohort 04.',
          objective: 'Co-founder collaboration and working critiques.',
          status: 'Accepted Member',
        };
        const updatedAccounts = activeAccount
          ? prev.accounts.map((acc) =>
              acc.id === activeAccount.id
                ? {
                    ...acc,
                    fullName: updates.fullName ?? acc.fullName,
                    email: updates.email ?? acc.email,
                  }
                : acc
            )
          : prev.accounts;
        return {
          ...prev,
          accounts: updatedAccounts,
          application: { ...base, ...updates },
          activePathway: updates.pathway ?? prev.activePathway,
        };
      });
      showToast('Member profile updated');
    },
    [showToast]
  );

  const expressInterest = useCallback(
    (founderId: string, note: string) => {
      setState((prev) => ({
        ...prev,
        interestedFounders: {
          ...prev.interestedFounders,
          [founderId]: note,
        },
      }));
      showToast('Interest recorded in your Member Portal');
    },
    [showToast]
  );

  const removeInterest = useCallback(
    (founderId: string) => {
      setState((prev) => {
        const next = { ...prev.interestedFounders };
        delete next[founderId];
        return { ...prev, interestedFounders: next };
      });
      showToast('Connection request withdrawn');
    },
    [showToast]
  );

  const toggleRsvp = useCallback(
    (sessionId: string) => {
      setState((prev) => {
        const exists = prev.rsvpSessionIds.includes(sessionId);
        const rsvpSessionIds = exists
          ? prev.rsvpSessionIds.filter((id) => id !== sessionId)
          : [...prev.rsvpSessionIds, sessionId];
        showToast(exists ? 'RSVP cancelled' : 'Seat reserved for session');
        return { ...prev, rsvpSessionIds };
      });
    },
    [showToast]
  );

  const addRoomBooking = useCallback(
    (booking: Omit<RoomBooking, 'id'>) => {
      const next: RoomBooking = {
        ...booking,
        id: `b-${Date.now()}`,
      };
      setState((prev) => ({
        ...prev,
        roomBookings: [next, ...prev.roomBookings],
      }));
      showToast(`Reserved ${booking.room} (${booking.city})`);
    },
    [showToast]
  );

  const cancelRoomBooking = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        roomBookings: prev.roomBookings.filter((b) => b.id !== id),
      }));
      showToast('Room reservation released');
    },
    [showToast]
  );

  const setPremiumUnlocked = useCallback(
    (unlocked: boolean) => {
      setState((prev) => ({ ...prev, premiumUnlocked: unlocked }));
      showToast(
        unlocked
          ? "Founders' Match Premium access enabled"
          : 'Returned to standard preview view'
      );
    },
    [showToast]
  );

  const addReview = useCallback(
    (entry: Omit<ReviewEntry, 'id'>) => {
      const created: ReviewEntry = {
        ...entry,
        id: `r-custom-${Date.now()}`,
      };
      setState((prev) => ({
        ...prev,
        customReviews: [created, ...prev.customReviews],
      }));
      showToast('Reflection published to member reviews');
    },
    [showToast]
  );

  return (
    <RegalfContext.Provider
      value={{
        route,
        navigate,
        currentUser,
        accounts: state.accounts,
        signUpBasic,
        signIn,
        signOut,
        application: state.application,
        submitApplication,
        updateApplicationProfile,
        interestedFounders: state.interestedFounders,
        expressInterest,
        removeInterest,
        rsvpSessionIds: state.rsvpSessionIds,
        toggleRsvp,
        roomBookings: state.roomBookings,
        addRoomBooking,
        cancelRoomBooking,
        premiumUnlocked: state.premiumUnlocked,
        setPremiumUnlocked,
        reviews: [...state.customReviews, ...INITIAL_REVIEWS],
        addReview,
        selectedJoinPathway: state.activePathway,
        selectedJoinIntent: state.joinIntent,
        openJoinWithPathway,
        infoModal,
        setInfoModal,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </RegalfContext.Provider>
  );
}

export function useRegalf(): RegalfContextValue {
  const ctx = useContext(RegalfContext);
  if (!ctx) throw new Error('useRegalf must be used inside RegalfProvider');
  return ctx;
}
