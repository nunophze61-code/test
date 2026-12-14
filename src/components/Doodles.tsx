export function DoodleStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className || 'w-8 h-8'} aria-hidden="true">
      <path
        d="M24 3L28.5 18.5L44 24L28.5 29.5L24 45L19.5 29.5L4 24L19.5 18.5L24 3Z"
        stroke="#C5FF16"
        strokeWidth="2.5"
        strokeLinejoin="round"
        fill="rgba(197,255,22,0.12)"
      />
    </svg>
  );
}

export function DoodleUnderline({
  color = '#C5FF16',
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 220 18" fill="none" className={className || 'w-48 h-4'} aria-hidden="true">
      <path
        d="M4 12C54 4 125 3 216 10"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 48" fill="none" className={className || 'w-16 h-10'} aria-hidden="true">
      <path
        d="M6 34C22 14 48 10 70 22M70 22L58 13M70 22L60 33"
        stroke="#7315F5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
