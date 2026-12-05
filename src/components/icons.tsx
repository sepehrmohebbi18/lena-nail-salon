// Hand-drawn icon set for Lena Nails — rounded strokes with small filled accents.
type IconProps = { className?: string; strokeWidth?: number };

function base({ className, strokeWidth = 1.8 }: IconProps, children: React.ReactNode) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export const Phone = (p: IconProps) => base(p, <>
  <path d="M5.2 4.2c.5-.5 1.3-.5 1.8 0l1.6 1.7c.5.5.5 1.2.1 1.7l-.9 1.2c.8 1.7 2.3 3.2 4 4l1.2-.9c.5-.4 1.2-.4 1.7.1l1.7 1.6c.5.5.5 1.3 0 1.8l-1 1c-.6.6-1.4.8-2.2.6C8.4 15.9 5.1 12.6 4 7.8c-.2-.8 0-1.6.6-2.2l.6-1.4Z" />
  <circle cx="17.8" cy="5.4" r="1" fill="currentColor" stroke="none" />
</>);

export const CalendarDays = (p: IconProps) => base(p, <>
  <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
  <path d="M3.5 9.8h17M8 3v4M16 3v4" />
  <circle cx="8" cy="14" r="1.05" fill="currentColor" stroke="none" />
  <circle cx="12" cy="14" r="1.05" fill="currentColor" stroke="none" />
  <circle cx="16" cy="14" r="1.05" fill="currentColor" stroke="none" />
</>);

export const CalendarCheck = (p: IconProps) => base(p, <>
  <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
  <path d="M3.5 9.8h17M8 3v4M16 3v4" />
  <path d="m9 15.2 2.1 2.1L15.4 13" />
</>);

export const Menu = (p: IconProps) => base(p, <>
  <path d="M4 7h16M4 12h10M4 17h16" />
  <circle cx="18.2" cy="12" r="1.15" fill="currentColor" stroke="none" />
</>);

export const X = (p: IconProps) => base(p, <path d="m6 6 12 12M18 6 6 18" />);

export const Clock3 = (p: IconProps) => base(p, <>
  <circle cx="12" cy="12" r="8.5" />
  <path d="M12 7.5V12l3.2 2" />
  <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
</>);

export const MapPin = (p: IconProps) => base(p, <>
  <path d="M12 21s-6.8-5.6-6.8-11A6.8 6.8 0 0 1 12 3.2 6.8 6.8 0 0 1 18.8 10c0 5.4-6.8 11-6.8 11Z" />
  <circle cx="12" cy="10" r="2.4" />
</>);

export const Sparkles = (p: IconProps) => base(p, <>
  <path d="M11 4.5 12.4 9l4.5 1.4-4.5 1.4L11 16.3l-1.4-4.5L5.1 10.4 9.6 9 11 4.5Z" />
  <path d="M18.6 14.8l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" fill="currentColor" stroke="none" opacity=".65" />
  <circle cx="18.8" cy="5.6" r="1" fill="currentColor" stroke="none" />
</>);

export const ShieldCheck = (p: IconProps) => base(p, <>
  <path d="M12 3.4 5 5.8v5.4c0 4.6 3 7.8 7 9.4 4-1.6 7-4.8 7-9.4V5.8L12 3.4Z" />
  <path d="m9 11.8 2.1 2.1 4-4.2" />
</>);

export const BadgeCheck = (p: IconProps) => base(p, <>
  <path d="M12 3.6 14 5l2.4-.3.7 2.3 2.2 1-1 2.2 1 2.2-2.2 1-.7 2.3L14 15.4l-2 1.4-2-1.4-2.4.3-.7-2.3-2.2-1 1-2.2-1-2.2 2.2-1 .7-2.3L10 5l2-1.4Z" />
  <path d="m9.3 10.6 1.9 1.9 3.5-3.7" />
</>);

export const Gem = (p: IconProps) => base(p, <>
  <path d="M7 4h10l3.2 4.6L12 20 3.8 8.6 7 4Z" />
  <path d="M3.8 8.6h16.4M12 20 8.6 8.6 12 4l3.4 4.6L12 20Z" />
</>);

export const HeartHandshake = (p: IconProps) => base(p, <>
  <path d="M12 19.6S4.6 15.4 4.6 10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.4 10c0 5.4-7.4 9.6-7.4 9.6Z" />
  <path d="M8.6 12.4c1 .9 2.2 1.4 3.4 1.4s2.4-.5 3.4-1.4" opacity=".7" />
</>);

export const Camera = (p: IconProps) => base(p, <>
  <rect x="3.5" y="7" width="17" height="13" rx="3" />
  <path d="M8.5 7 10 4.5h4L15.5 7" />
  <circle cx="12" cy="13.2" r="3.4" />
  <circle cx="17.6" cy="10.2" r=".9" fill="currentColor" stroke="none" />
</>);

export const ArrowLeft = (p: IconProps) => base(p, <path d="M20 12H5M10.5 6 4.5 12l6 6" />);
export const ArrowUp = (p: IconProps) => base(p, <path d="M12 20V5M6 10.5 12 4.5l6 6" />);
export const ArrowUpLeft = (p: IconProps) => base(p, <path d="M18 18 6.5 6.5M9 5.5H5.5V9" />);
export const ChevronLeft = (p: IconProps) => base(p, <path d="m14.5 5.5-6 6.5 6 6.5" />);
export const ChevronRight = (p: IconProps) => base(p, <path d="m9.5 5.5 6 6.5-6 6.5" />);
export const ChevronDown = (p: IconProps) => base(p, <path d="m5.5 9.5 6.5 6 6.5-6" />);
export const Check = (p: IconProps) => base(p, <path d="m4.5 12.5 5 5L19.5 6.5" />);

export const CheckCircle2 = (p: IconProps) => base(p, <>
  <circle cx="12" cy="12" r="8.5" />
  <path d="m8.4 12.4 2.5 2.5 4.7-5.1" />
</>);

export const Download = (p: IconProps) => base(p, <>
  <path d="M12 4v10.5M7.5 10.5 12 15l4.5-4.5" />
  <path d="M4.5 19.5h15" />
</>);

export const LoaderCircle = (p: IconProps) => base(p, <>
  <path d="M20 12a8 8 0 1 1-2.3-5.6" />
  <circle cx="19.4" cy="4.8" r="1.1" fill="currentColor" stroke="none" />
</>);

export const UserRound = (p: IconProps) => base(p, <>
  <circle cx="12" cy="8.2" r="3.8" />
  <path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5" />
</>);

export const Gift = (p: IconProps) => base(p, <>
  <rect x="4" y="10" width="16" height="10" rx="1.6" />
  <path d="M3.5 6.8h17V10h-17zM12 6.8V20" />
  <path d="M12 6.8c-2.8 0-4.4-1.2-4.4-2.6 0-1.2 1-2 2.2-1.7 1.5.4 2.2 2.4 2.2 4.3Zm0 0c2.8 0 4.4-1.2 4.4-2.6 0-1.2-1-2-2.2-1.7-1.5.4-2.2 2.4-2.2 4.3Z" />
</>);

export const Hand = (p: IconProps) => base(p, <>
  <path d="M8.5 11.5V6a1.6 1.6 0 0 1 3.2 0v4.5V4.8a1.6 1.6 0 0 1 3.2 0v5.7V6a1.6 1.6 0 0 1 3.2 0v6.5c0 4-2.6 7.5-6.6 7.5-3 0-4.7-1.4-6.3-4.2L3.6 13c-.5-.9-.2-2 .7-2.4.7-.3 1.6 0 2 .7l2.2 3.2" />
  <path d="M10.1 6.2c.5-.4 1.1-.4 1.6 0" opacity=".7" />
</>);

export const Layers3 = (p: IconProps) => base(p, <>
  <path d="m12 4 8.5 4.2L12 12.4 3.5 8.2 12 4Z" />
  <path d="m4.8 12.6 7.2 3.5 7.2-3.5M4.8 16.4 12 20l7.2-3.6" opacity=".75" />
</>);

export const Paintbrush = (p: IconProps) => base(p, <>
  <path d="M15.5 4.5c1.8.6 3 1.8 3.6 3.6l-6.8 6.8-3.6-3.6 6.8-6.8Z" />
  <path d="M8.7 11.3c-1.9.4-3.4 1.9-3.9 4.2l-.5 2.5 2.5-.5c2.3-.5 3.8-2 4.2-3.9" />
  <circle cx="17.8" cy="17.8" r="1" fill="currentColor" stroke="none" />
</>);

export const RefreshCw = (p: IconProps) => base(p, <>
  <path d="M19.5 12a7.5 7.5 0 0 1-13 5M4.5 12a7.5 7.5 0 0 1 13-5" />
  <path d="M17.8 3.8v3.6h-3.6M6.2 20.2v-3.6h3.6" />
</>);

export const Expand = (p: IconProps) => base(p, <>
  <path d="M9 4.5H4.5V9M15 4.5h4.5V9M9 19.5H4.5V15M15 19.5h4.5V15" />
</>);

export const Navigation = (p: IconProps) => base(p, <>
  <path d="M20 4 10.8 20.2l-2.4-7.4L1 10.4 20 4Z" transform="translate(1.5 0)" />
  <circle cx="10.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
</>);
