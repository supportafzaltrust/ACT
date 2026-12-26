import { useState } from 'react';
import { TRUST_INFO } from '../data/trustData';

interface TrustSealProps {
  sizeClass?: string;
  className?: string;
}

export function TrustSeal({
  sizeClass = 'w-10 h-10',
  className = '',
}: TrustSealProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-[#14452F] text-[#E6C97E] border border-[#8C6D3F] flex items-center justify-center font-serif font-semibold text-sm shrink-0 ${className}`}
        aria-label={`${TRUST_INFO.name} seal`}
      >
        ACT
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden shrink-0 bg-[#14452F] ${className}`}
    >
      <img
        src={TRUST_INFO.logo}
        alt={`${TRUST_INFO.name} official seal`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover scale-[1.2]"
      />
    </div>
  );
}
