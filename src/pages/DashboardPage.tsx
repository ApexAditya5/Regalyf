import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useRegalf } from '../context/RegalfContext';
import {
  FOUNDER_PROFILES,
  PRIVATE_HOUSES,
  UPCOMING_SESSIONS,
} from '../data/regalfData';
import type { HouseCity, MembershipPathway } from '../types';

type PortalTab = 'overview' | 'matches' | 'rooms' | 'profile';

const TIME_SLOTS = ['09:00 – 11:00', '11:30 – 13:30', '14:00 – 16:00', '17:00 – 19:00'];

export function DashboardPage() {
  const {
    currentUser,
    signOut,
    application,
    updateApplicationProfile,
    interestedFounders,
    removeInterest,
    rsvpSessionIds,
    toggleRsvp,
    roomBookings,
    addRoomBooking,
    cancelRoomBooking,
    premiumUnlocked,
    setPremiumUnlocked,
    navigate,
  } = useRegalf();

  const [activeTab, setActiveTab] = useState<PortalTab>('overview');

  // Room booking form
  const [bookingCity, setBookingCity] = useState<HouseCity>('London');
  const [bookingRoom, setBookingRoom] = useState<string>(PRIVATE_HOUSES[0].rooms[0]);
  const [bookingDate, setBookingDate] = useState('2027-01-28');
  const [bookingSlot, setBookingSlot] = useState(TIME_SLOTS[2]);
  const [bookingPurpose, setBookingPurpose] = useState('');

  // Profile form
  const [fullName, setFullName] = useState(
    currentUser?.fullName ?? application?.fullName ?? 'Member Preview'
  );
  const [email, setEmail] = useState(
    currentUser?.email ?? application?.email ?? 'member@regalf.org'
  );
  const [currentRole, setCurrentRole] = useState(application?.currentRole ?? 'Founder & Operator');
  const [preferredCity, setPreferredCity] = useState<HouseCity>(
    application?.preferredCity ?? 'London'
  );
  const [pathway, setPathway] = useState<MembershipPathway>(application?.pathway ?? 'queue');

  const selectedHouse = PRIVATE_HOUSES.find((h) => h.city === bookingCity) ?? PRIVATE_HOUSES[0];

  const handleCityChange = (nextCity: HouseCity) => {
    setBookingCity(nextCity);
    const house = PRIVATE_HOUSES.find((h) => h.city === nextCity);
    if (house) setBookingRoom(house.rooms[0]);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRoomBooking({
      city: bookingCity,
      room: bookingRoom,
      date: bookingDate,
      slot: bookingSlot,
      purpose: bookingPurpose.trim() || 'Focused working session',
    });
    setBookingPurpose('');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateApplicationProfile({
      fullName: fullName.trim() || 'Member Preview',
      email: email.trim() || 'member@regalf.org',
      currentRole: currentRole.trim() || 'Founder & Operator',
      preferredCity,
      pathway,
    });
  };

  const savedFounders = FOUNDER_PROFILES.filter((f) => Boolean(interestedFounders[f.id]));

  const TABS: { id: PortalTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'matches', label: `Saved Matches (${savedFounders.length})` },
    { id: 'rooms', label: `Private Rooms (${roomBookings.length})` },
    { id: 'profile', label: 'Profile & Access' },
  ];

  const accountSubtitle = currentUser
    ? application
      ? `${currentUser.id} · Queue ${application.queueNumber} · ${application.preferredCity} House`
      : `${currentUser.id} · Basic ID · Complete Join REGALF to find co-founders or submit an application`
    : 'Not signed in · Use Sign In, Sign Up, or Join REGALF to create your personal ID.';

  return (
    <main className="flex-1 bg-light-surface">
      {/* Portal Header */}
      <section className="bg-navy text-on-navy border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-gold">Member Portal</span>
            <h1 className="font-display text-display-md-mobile md:text-headline-lg text-on-navy">
              {currentUser?.fullName ?? application?.fullName ?? 'Institutional Member Workspace'}
            </h1>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              {accountSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm self-start lg:self-auto">
            {(!currentUser || currentUser.accountType === 'basic') && (
              <button
                type="button"
                onClick={() => navigate('join')}
                className="px-gutter-lg py-gutter-sm bg-gold text-on-gold rounded-sm font-label text-label-sm uppercase hover:bg-light-secondary-container transition-colors cursor-pointer whitespace-nowrap"
              >
                Join REGALF
              </button>
            )}
            {currentUser ? (
              <button
                type="button"
                onClick={signOut}
                className="px-gutter-lg py-gutter-sm border border-dark-outline text-on-navy rounded-sm font-label text-label-sm uppercase hover:border-gold hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
              >
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('signin')}
                className="px-gutter-lg py-gutter-sm border border-dark-outline text-on-navy rounded-sm font-label text-label-sm uppercase hover:border-gold hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Portal Navigation Tabs */}
      <div className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div
          role="tablist"
          aria-label="Member Portal sections"
          className="max-w-7xl mx-auto px-page-margin flex items-center gap-gutter-md overflow-x-auto"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`py-gutter-md px-gutter-xs border-b-2 font-label text-label-md uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'border-gold text-navy'
                    : 'border-transparent text-light-on-surface-variant hover:text-navy'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-page-margin py-section">
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg">
                <span className="font-label text-label-sm uppercase text-gold-deep">
                  {currentUser ? 'REGALF ID' : 'Queue Position'}
                </span>
                <p className="font-mono text-headline-sm text-navy mt-1 tabular-nums">
                  {currentUser ? currentUser.id : application ? application.queueNumber : 'RGF-04-PREVIEW'}
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg">
                <span className="font-label text-label-sm uppercase text-gold-deep">
                  Saved Co-Founders
                </span>
                <p className="font-headline text-headline-md text-navy mt-1 tabular-nums">
                  {savedFounders.length}
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg">
                <span className="font-label text-label-sm uppercase text-gold-deep">
                  Session RSVPs
                </span>
                <p className="font-headline text-headline-md text-navy mt-1 tabular-nums">
                  {rsvpSessionIds.length}
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg">
                <span className="font-label text-label-sm uppercase text-gold-deep">
                  Room Reservations
                </span>
                <p className="font-headline text-headline-md text-navy mt-1 tabular-nums">
                  {roomBookings.length}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase text-gold-deep">
                    House Calendar
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Upcoming Working Sessions
                  </h2>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Seats are intentionally capped to keep discussions candid.
                </p>
              </div>

              <div className="divide-y divide-light-outline-variant border border-light-outline-variant bg-light-surface-container-lowest rounded-sm">
                {UPCOMING_SESSIONS.map((session) => {
                  const reserved = rsvpSessionIds.includes(session.id);
                  return (
                    <div
                      key={session.id}
                      className="p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-gold-deep">
                          <span className="font-label text-label-sm uppercase">{session.city}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-light-on-surface-variant">{session.format}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                            {session.date}, {session.time}
                          </span>
                        </div>
                        <h3 className="font-headline text-headline-sm text-light-on-surface">
                          {session.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          Hosted by {session.host} · {session.seatsLeft} seats remaining
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleRsvp(session.id)}
                        className={`h-10 px-gutter-lg rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          reserved
                            ? 'bg-gold-tint text-on-gold-tint border border-gold'
                            : 'bg-light-primary text-light-on-primary hover:bg-navy-soft'
                        }`}
                      >
                        {reserved ? 'Reserved · Cancel' : 'Reserve Seat'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'matches' && (
          <div className="flex flex-col gap-gutter-lg">
            {savedFounders.length === 0 ? (
              <div className="border border-light-outline-variant bg-light-surface-container-lowest rounded-sm p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  No saved co-founder introductions yet.
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  Browse The Founders&apos; Match directory and express formal interest to track
                  introductions here.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('founders-match')}
                  className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Open Founder Network
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                {savedFounders.map((founder) => (
                  <article
                    key={founder.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <h3 className="font-headline text-headline-sm text-light-on-surface">
                          {founder.name}
                        </h3>
                        <span className="font-body text-body-sm text-gold-deep">
                          {founder.city} · {founder.ventureName}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Your note: &ldquo;{interestedFounders[founder.id]}&rdquo;
                      </p>
                      {premiumUnlocked && (
                        <p className="font-mono text-mono-md text-navy pt-1">{founder.email}</p>
                      )}
                    </div>
                    <div className="flex items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
                      <button
                        type="button"
                        onClick={() => navigate('founders-match')}
                        className="px-gutter-md py-gutter-xs border border-light-outline-variant text-navy rounded-sm font-label text-label-sm uppercase cursor-pointer"
                      >
                        View Directory
                      </button>
                      <button
                        type="button"
                        onClick={() => removeInterest(founder.id)}
                        className="px-gutter-md py-gutter-xs text-light-error border border-light-error/40 rounded-sm font-label text-label-sm uppercase cursor-pointer"
                      >
                        Withdraw
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'rooms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <form
              onSubmit={handleBookingSubmit}
              className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-md"
            >
              <div>
                <span className="font-label text-label-sm uppercase text-gold-deep">
                  Reserve Space
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Book a Private Room
                </h2>
              </div>

              <div className="aspect-[16/9] overflow-hidden rounded-sm border border-light-outline-variant">
                <SafeImage
                  src={selectedHouse.image}
                  alt={selectedHouse.alt}
                  className="w-full h-full object-cover"
                  fallbackLabel={`${selectedHouse.city} House`}
                />
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">House City</span>
                <select
                  value={bookingCity}
                  onChange={(e) => handleCityChange(e.target.value as HouseCity)}
                  className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md"
                >
                  {PRIVATE_HOUSES.map((h) => (
                    <option key={h.city} value={h.city}>
                      {h.city} — {h.neighborhood}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">Room</span>
                <select
                  value={bookingRoom}
                  onChange={(e) => setBookingRoom(e.target.value)}
                  className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md"
                >
                  {selectedHouse.rooms.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Date</span>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-mono text-mono-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Time Slot</span>
                  <select
                    value={bookingSlot}
                    onChange={(e) => setBookingSlot(e.target.value)}
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-mono text-mono-md"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">Purpose</span>
                <input
                  type="text"
                  value={bookingPurpose}
                  onChange={(e) => setBookingPurpose(e.target.value)}
                  placeholder="e.g. Co-founder working session"
                  className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md"
                />
              </label>

              <button
                type="submit"
                className="w-full h-11 bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer"
              >
                Confirm Reservation
              </button>
            </form>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-light-on-surface border-b border-light-outline-variant pb-gutter-sm">
                Active Reservations
              </h2>
              {roomBookings.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant">
                  No rooms currently reserved. Select a house and time slot to book one.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-md">
                  {roomBookings.map((booking) => (
                    <article
                      key={booking.id}
                      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-label-sm uppercase text-gold-deep">
                          {booking.city}
                        </span>
                        <h3 className="font-headline text-headline-sm text-light-on-surface">
                          {booking.room}
                        </h3>
                        <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {booking.date} · {booking.slot}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {booking.purpose}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => cancelRoomBooking(booking.id)}
                        className="h-10 px-gutter-md border border-light-outline-variant text-navy rounded-sm font-label text-label-sm uppercase hover:border-navy cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Release Room
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-3xl flex flex-col gap-gutter-xl">
            <form
              onSubmit={handleProfileSave}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-md"
            >
              <h2 className="font-headline text-headline-sm text-light-on-surface border-b border-light-outline-variant pb-gutter-sm">
                Member Profile
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Full Name</span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Current Role</span>
                  <input
                    type="text"
                    value={currentRole}
                    onChange={(e) => setCurrentRole(e.target.value)}
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-navy">Home House</span>
                  <select
                    value={preferredCity}
                    onChange={(e) => setPreferredCity(e.target.value as HouseCity)}
                    className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md"
                  >
                    <option value="London">London</option>
                    <option value="New York">New York</option>
                    <option value="Singapore">Singapore</option>
                  </select>
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-navy">Membership Tier</span>
                <select
                  value={pathway}
                  onChange={(e) => setPathway(e.target.value as MembershipPathway)}
                  className="h-11 px-3 bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md"
                >
                  <option value="queue">Founder Queue Registration</option>
                  <option value="founders-match">Founders&apos; Match Premium</option>
                  <option value="exclusive">Exclusive Opportunities</option>
                </select>
              </label>

              <div className="flex items-center justify-between pt-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => setPremiumUnlocked(!premiumUnlocked)}
                  className="font-label text-label-sm uppercase text-gold-deep hover:text-navy cursor-pointer"
                >
                  {premiumUnlocked
                    ? 'Disable Dossier Preview'
                    : "Enable Founders' Match Premium"}
                </button>
                <button
                  type="submit"
                  className="px-gutter-xl py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
