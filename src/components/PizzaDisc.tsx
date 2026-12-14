import { useState } from 'react';

interface PizzaDiscProps {
  src: string;
  alt: string;
  cropScale?: number;
  className?: string;
  imgClassName?: string;
  shadowIntensity?: 'none' | 'soft' | 'deep';
}

export function PizzaDisc({
  src,
  alt,
  cropScale = 1.16,
  className = '',
  imgClassName = '',
  shadowIntensity = 'deep',
}: PizzaDiscProps) {
  const [failed, setFailed] = useState(false);

  const dropShadow =
    shadowIntensity === 'none'
      ? undefined
      : shadowIntensity === 'soft'
        ? 'drop-shadow(0 10px 18px rgba(0,0,0,0.42))'
        : 'drop-shadow(0 26px 42px rgba(0,0,0,0.58)) drop-shadow(0 6px 14px rgba(0,0,0,0.34))';

  return (
    <div className={`relative select-none ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          draggable={false}
          className={`w-full h-full object-contain pointer-events-none ${imgClassName}`}
          style={{
            transform: `scale(${cropScale})`,
            filter: dropShadow,
          }}
        />
      ) : (
        <div className="w-full h-full rounded-full flex flex-col items-center justify-center bg-gradient-to-br from-[#8B2318] via-[#4A120C] to-[#1A0905] text-white/90 p-6 text-center">
          <span className="font-display text-2xl tracking-wide uppercase">{alt}</span>
          <span className="text-xs text-white/60 mt-1">Wood-Fired Artisanal Pie</span>
        </div>
      )}
    </div>
  );
}
