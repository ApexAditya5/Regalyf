import { useEffect } from 'react';
import { useRegalf } from '../context/RegalfContext';

const MODAL_CONTENT = {
  privacy: {
    eyebrow: 'Institutional Governance',
    title: 'Privacy Policy',
    paragraphs: [
      'REGALF safeguards applicant and member dossiers with strict confidentiality. Profile information submitted through the Consideration Queue is reviewed exclusively by the admissions committee and practicing cohort leads.',
      'Your application details, co-founder interest expressions, session RSVPs, and house room reservations in this preview remain stored solely inside your local browser session and are never transmitted to external brokers.',
      'For formal data requests or removal from cohort consideration records, write directly to concierge@regalf.org.',
    ],
  },
  terms: {
    eyebrow: 'Membership Charter',
    title: 'Terms & Conditions',
    paragraphs: [
      'Admission to REGALF houses in London, New York, and Singapore is governed by mutual standards of discretion, intellectual honesty, and respect for fellow builders.',
      "Information shared inside closed-door critiques, working sprints, and The Founders' Match dossiers may not be recorded, redistributed, or solicited outside the institution without explicit consent from the authoring member.",
      'Queue registration secures committee review and priority placement for Cohort 04 seats as capacity opens.',
    ],
  },
  instagram: {
    eyebrow: 'Editorial Dispatch',
    title: 'REGALF on Instagram',
    paragraphs: [
      'Follow @regalf.institution for quiet architectural glimpses inside our Mayfair, SoHo, and Club Street houses, alongside reading notes from Cohort working sessions.',
      'Dispatches are published weekly with zero sponsored announcements.',
    ],
  },
  linkedin: {
    eyebrow: 'Institutional Network',
    title: 'REGALF on LinkedIn',
    paragraphs: [
      'Connect with REGALF Founders’ Institution for published essays from practicing operators, cohort opening dates, and venture launches originating from the network.',
      'Direct membership inquiries are handled through the Consideration Queue rather than public messages.',
    ],
  },
} as const;

export function LegalModal() {
  const { infoModal, setInfoModal } = useRegalf();

  useEffect(() => {
    if (!infoModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInfoModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [infoModal, setInfoModal]);

  if (!infoModal) return null;

  const content = MODAL_CONTENT[infoModal];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-navy/70"
      onClick={() => setInfoModal(null)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="regalf-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-light-surface border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg"
      >
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-gold-deep">
              {content.eyebrow}
            </span>
            <h2
              id="regalf-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {content.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => setInfoModal(null)}
            className="w-10 h-10 inline-flex items-center justify-center border border-light-outline-variant rounded-sm text-navy hover:bg-light-surface-container transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {content.paragraphs.map((p, idx) => (
            <p key={idx} className="font-body text-body-md text-light-on-surface-variant">
              {p}
            </p>
          ))}
        </div>

        <div className="pt-gutter-md border-t border-light-outline-variant flex justify-end">
          <button
            type="button"
            onClick={() => setInfoModal(null)}
            className="px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase hover:bg-navy-soft transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
