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
  MembershipPathway,
  ReviewEntry,
  RoomBooking,
  RoutePath,
} from '../types';

interface PersistedState {
  application: ApplicationRecord | null;
  interestedFounders: Record<string, string>; // founderId -> note
  rsvpSessionIds: string[];
  roomBookings: RoomBooking[];
  premiumUnlocked: boolean;
  customReviews: ReviewEntry[];
  activePathway: MembershipPathway;
}

const STORAGE_KEY = 'regalf_state_v1';

const DEFAULT_PERSISTED: PersistedState = {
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
};

function readInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED,
      ...parsed,
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

interface RegalfContextValue {
  route: RoutePath;
  navigate: (next: RoutePath, anchorId?: string) => void;
  application: ApplicationRecord | null;
  submitApplication: (
    data: Omit<ApplicationRecord, 'queueNumber' | 'submittedAt' | 'status'>
  ) => ApplicationRecord;
  updateApplicationProfile: (
    updates: Partial<Pick<ApplicationRecord, 'fullName' | 'email' | 'currentRole' | 'preferredCity' | 'pathway'>>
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
  openJoinWithPathway: (pathway: MembershipPathway) => void;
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
    'dashboard',
  ];
  return valid.includes(hash as RoutePath) ? (hash as RoutePath) : 'home';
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

  const openJoinWithPathway = useCallback(
    (pathway: MembershipPathway) => {
      setState((prev) => ({ ...prev, activePathway: pathway }));
      navigate('join');
    },
    [navigate]
  );

  const submitApplication = useCallback(
    (
      data: Omit<ApplicationRecord, 'queueNumber' | 'submittedAt' | 'status'>
    ): ApplicationRecord => {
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
      setState((prev) => ({
        ...prev,
        application: record,
        activePathway: data.pathway,
        premiumUnlocked:
          data.pathway === 'founders-match' || prev.premiumUnlocked,
      }));
      showToast(`Application submitted · Queue ${record.queueNumber}`);
      return record;
    },
    [showToast]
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
        const base: ApplicationRecord = prev.application ?? {
          queueNumber: 'RGF-04-089',
          submittedAt: '12 Jan 2027',
          pathway: prev.activePathway,
          preferredCity: 'London' as HouseCity,
          fullName: 'Member Preview',
          email: 'member@regalf.org',
          currentRole: 'Founder & Operator',
          website: '',
          background: 'Building an enduring B2B company inside Cohort 04.',
          objective: 'Co-founder collaboration and working critiques.',
          status: 'Accepted Member',
        };
        return {
          ...prev,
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
