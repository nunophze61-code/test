import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SmartImage({ src, alt, className = '', fallbackLabel }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-surface-container-high via-bg-card to-primary-10 flex flex-col items-center justify-center p-gutter-md text-center gap-2 ${className}`}
      >
        <span className="material-symbols-outlined text-headline-lg text-neon-lime" aria-hidden="true">
          movie_creation
        </span>
        <span className="font-mono text-label-sm text-on-surface-variant">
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
