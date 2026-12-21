import { useState } from 'react';
import { RegalfLogo } from './RegalfLogo';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  darkFallback?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'REGALF House',
  darkFallback = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-sm ${
          darkFallback
            ? 'bg-gradient-to-br from-navy via-navy-soft to-[#1d273c] text-on-navy'
            : 'bg-gradient-to-br from-light-surface-container to-light-surface-container-highest text-navy'
        } ${className}`}
      >
        <RegalfLogo size={36} className={darkFallback ? 'text-gold' : 'text-navy/70'} />
        <span className="font-label text-label-sm uppercase tracking-widest opacity-80">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
