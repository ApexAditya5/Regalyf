import { SafeImage } from '../components/SafeImage';
import { useRegalf } from '../context/RegalfContext';
import { JOURNEY_MILESTONES, PRIVATE_HOUSES } from '../data/regalfData';

export function JourneyPage() {
  const { navigate, openJoinWithPathway } = useRegalf();

  return (
    <main className="flex-1">
      {/* Editorial Hero */}
      <section className="bg-navy text-on-navy border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-section lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-gold">
              The Making of REGALF
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-navy text-balance">
              Built Quietly, One Table at a Time.
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
              How a fortnightly working supper in Mayfair grew into a permanent three-city
              institution dedicated to founders who measure progress by what endures.
            </p>
          </div>
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-dark-outline-variant pt-gutter-lg lg:pt-0 lg:pl-gutter-xl grid grid-cols-2 gap-gutter-md">
            <div>
              <p className="font-headline text-headline-md text-on-navy tabular-nums">2021</p>
              <p className="font-body text-body-sm text-dark-on-surface-variant">Founded in London</p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-on-navy tabular-nums">Cohort 04</p>
              <p className="font-body text-body-sm text-dark-on-surface-variant">Now Reviewing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founding Charter Timeline */}
      <section className="py-section lg:py-section-lg bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-gold-deep">Chronicle</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Four Chapters of Institutional Growth
            </h2>
          </div>

          <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
            {JOURNEY_MILESTONES.map((item) => (
              <article
                key={item.year}
                className="py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
              >
                <div className="lg:col-span-3 flex items-baseline gap-gutter-md">
                  <span className="font-mono text-title-lg text-gold-deep tabular-nums">
                    {item.year}
                  </span>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {item.phase}
                  </span>
                </div>
                <div className="lg:col-span-5 flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.city}
                  </p>
                </div>
                <p className="lg:col-span-4 font-body text-body-md text-light-on-surface-variant">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Three Permanent Houses */}
      <section className="py-section lg:py-section-lg bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-md uppercase text-gold-deep">
                Permanent Houses
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Three Capitals. One Standard.
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Every private house is designed for quiet concentration, direct debate, and small
              working cohorts—never crowded coworking floors.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {PRIVATE_HOUSES.map((house) => (
              <article
                key={house.city}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-light-outline-variant">
                  <SafeImage
                    src={house.image}
                    alt={house.alt}
                    className="w-full h-full object-cover"
                    fallbackLabel={`${house.city} House`}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col justify-between flex-1 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-gutter-xs font-body text-body-sm text-gold-deep">
                      <span className="font-label text-label-sm uppercase">
                        {house.neighborhood}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-light-on-surface-variant">{house.hours}</span>
                    </div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {house.city}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {house.description}
                    </p>
                  </div>
                  <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-navy">
                      Private Rooms
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {house.rooms.join(' · ')}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface pt-1">
                      {house.address}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Conversion Strip */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Cohort 04 Consideration Queue Is Open
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Submit your background to begin formal review with our practicing founder committee.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => navigate('founders-match')}
              className="px-gutter-lg py-gutter-md bg-transparent text-navy border border-navy rounded-sm font-label text-label-md uppercase hover:bg-light-surface-container transition-colors cursor-pointer whitespace-nowrap"
            >
              Browse Founder Network
            </button>
            <button
              type="button"
              onClick={() => openJoinWithPathway('queue')}
              className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer whitespace-nowrap"
            >
              Enter the Queue
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
