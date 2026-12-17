import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'yantra' | 'astrologer' | 'logo';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'yantra'
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (variant === 'logo') {
      return (
        <div
          aria-label={alt}
          className={`flex items-center justify-center bg-light-surface-container-low border border-light-outline-variant text-light-primary ${className}`}
        >
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="24" cy="24" r="18" />
            <polygon points="24,9 37,32 11,32" />
            <polygon points="24,39 37,16 11,16" />
          </svg>
        </div>
      );
    }

    if (variant === 'astrologer') {
      const initials = (fallbackLabel || alt)
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() || '')
        .join('');
      return (
        <div
          aria-label={alt}
          className={`flex items-center justify-center bg-light-surface-variant text-light-primary font-headline font-semibold ${className}`}
        >
          <span>{initials || 'DS'}</span>
        </div>
      );
    }

    return (
      <div
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low to-light-surface-variant text-light-primary p-4 text-center ${className}`}
      >
        <svg viewBox="0 0 64 64" className="w-12 h-12 opacity-80" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="10" y="10" width="44" height="44" rx="2" />
          <circle cx="32" cy="32" r="16" />
          <polygon points="32,14 48,42 16,42" />
          <polygon points="32,50 48,22 16,22" />
        </svg>
        <span className="font-headline text-headline-sm text-light-on-surface">
          {fallbackLabel || alt}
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
