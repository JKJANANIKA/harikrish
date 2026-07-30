import React from "react";

const logoClass = "h-full w-full";

export const PhotoshopLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className || logoClass} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="url(#ps-grad)" />
    <defs>
      <linearGradient id="ps-grad" x1="0" y1="0" x2="48" y2="48">
        <stop offset="0%" stopColor="#31A8FF" />
        <stop offset="100%" stopColor="#001E36" />
      </linearGradient>
    </defs>
    <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700" fontFamily="Poppins, sans-serif">Ps</text>
  </svg>
);

export const IllustratorLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className || logoClass} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="url(#ai-grad)" />
    <defs>
      <linearGradient id="ai-grad" x1="0" y1="0" x2="48" y2="48">
        <stop offset="0%" stopColor="#FF9A00" />
        <stop offset="100%" stopColor="#330000" />
      </linearGradient>
    </defs>
    <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700" fontFamily="Poppins, sans-serif">Ai</text>
  </svg>
);

export const PremiereProLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className || logoClass} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="url(#pr-grad)" />
    <defs>
      <linearGradient id="pr-grad" x1="0" y1="0" x2="48" y2="48">
        <stop offset="0%" stopColor="#9999FF" />
        <stop offset="100%" stopColor="#1E0044" />
      </linearGradient>
    </defs>
    <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700" fontFamily="Poppins, sans-serif">Pr</text>
  </svg>
);

export const AdobeXDLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className || logoClass} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="url(#xd-grad)" />
    <defs>
      <linearGradient id="xd-grad" x1="0" y1="0" x2="48" y2="48">
        <stop offset="0%" stopColor="#FF61F6" />
        <stop offset="100%" stopColor="#470137" />
      </linearGradient>
    </defs>
    <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700" fontFamily="Poppins, sans-serif">Xd</text>
  </svg>
);

export const FigmaLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className || logoClass} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#1E1E1E" />
    <g transform="translate(12, 9)">
      <circle cx="7" cy="7" r="6.5" fill="#F24E1E" />
      <circle cx="19" cy="7" r="6.5" fill="#FF7262" />
      <circle cx="7" cy="19" r="6.5" fill="#A259FF" />
      <circle cx="19" cy="19" r="6.5" fill="#1ABCFE" />
      <path d="M7 25.5 A6.5 6.5 0 1 0 7 38.5 A6.5 6.5 0 1 0 7 25.5 Z" fill="#0ACF83" />
    </g>
  </svg>
);

export const CanvaLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className || logoClass} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#00C4CC" />
    <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="800" fontFamily="Poppins, sans-serif">C</text>
  </svg>
);

export const CorelDrawLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className || logoClass} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#2D2D2D" />
    <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#00D2FF" fontSize="18" fontWeight="700" fontFamily="Poppins, sans-serif">Cd</text>
  </svg>
);

export const CapCutLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className || logoClass} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#111" />
    <path d="M24 8 L38 36 H10 Z" fill="none" stroke="#00F0FF" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="24" cy="28" r="5" fill="#00F0FF" />
  </svg>
);

export const TOOLS = [
  { name: "Photoshop", Logo: PhotoshopLogo },
  { name: "Illustrator", Logo: IllustratorLogo },
  { name: "CorelDraw", Logo: CorelDrawLogo },
  { name: "Premiere Pro", Logo: PremiereProLogo },
  { name: "CapCut", Logo: CapCutLogo },
  { name: "Adobe XD", Logo: AdobeXDLogo },
  { name: "Figma", Logo: FigmaLogo },
  { name: "Canva", Logo: CanvaLogo },
] as const;
