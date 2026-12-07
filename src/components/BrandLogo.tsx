import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', className = '' }) => {
  const primaryFill = variant === 'light' ? '#FFFFFF' : '#1D4E9E';
  const ringStroke = variant === 'light' ? '#93C5FD' : '#1D4E9E';

  return (
    <svg
      width="136"
      height="40"
      viewBox="0 0 136 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Fresh Consultant"
    >
      <path
        d="M10 13C17 4.5 34 3 44 8"
        stroke={ringStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M7 24.5C15 35 36 37.5 52 31.5"
        stroke={ringStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <text
        x="12"
        y="19"
        fill={primaryFill}
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="700"
        fontSize="14.5"
        letterSpacing="0.06em"
      >
        FRESH
      </text>
      <text
        x="12"
        y="31"
        fill={primaryFill}
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="600"
        fontSize="12"
        letterSpacing="0.03em"
      >
        Consultant
      </text>
    </svg>
  );
};
