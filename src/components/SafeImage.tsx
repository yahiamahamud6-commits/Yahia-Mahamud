import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackTone?: 'dark' | 'light';
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackTone = 'light',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const isDark = fallbackTone === 'dark';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 px-6 text-center ${
          isDark
            ? 'bg-gradient-to-br from-[#1A1916] via-[#101012] to-[#1D1810] text-gold-light'
            : 'bg-gradient-to-br from-[#ECE9E2] via-[#E4E0D7] to-[#EAE6DD] text-ink-muted'
        } ${className}`}
      >
        <Shirt className="h-8 w-8 stroke-[1.25] opacity-70" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-display text-lg tracking-wide">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
