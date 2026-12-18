import React from 'react';

interface EmblemSvgProps {
  className?: string;
}

export const EmblemSvg: React.FC<EmblemSvgProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#0F2347" stroke="#D96B08" strokeWidth="2" />
      <circle cx="32" cy="32" r="24" stroke="#F59E0B" strokeWidth="0.75" strokeDasharray="3 3" />
      {/* Sacred Lotus Petals */}
      <path
        d="M32 13C35.5 19.5 37 25 32 32C27 25 28.5 19.5 32 13Z"
        fill="#EA580C"
      />
      <path
        d="M32 32C37 27 44 25 48 27C44 33 38 35 32 32Z"
        fill="#F59E0B"
      />
      <path
        d="M32 32C27 27 20 25 16 27C20 33 26 35 32 32Z"
        fill="#F59E0B"
      />
      <path
        d="M32 33C38 33 44 37 46 42C39 43 34 39 32 33Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <path
        d="M32 33C26 33 20 37 18 42C25 43 30 39 32 33Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <path
        d="M22 45H42"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="2.5" fill="#FFFFFF" />
    </svg>
  );
};
