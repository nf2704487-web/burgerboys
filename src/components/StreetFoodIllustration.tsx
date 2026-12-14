import { useState } from 'react';

interface StreetFoodPhotoProps {
  src: string;
  alt: string;
  className?: string;
  shadowIntensity?: 'soft' | 'deep';
}

export function StreetFoodIllustration({
  src,
  alt,
  className = '',
  shadowIntensity = 'deep',
}: StreetFoodPhotoProps) {
  const [failed, setFailed] = useState(false);

  const dropShadow =
    shadowIntensity === 'soft'
      ? 'drop-shadow(0 10px 18px rgba(0,0,0,0.45))'
      : 'drop-shadow(0 28px 46px rgba(0,0,0,0.62)) drop-shadow(0 8px 18px rgba(0,0,0,0.38))';

  return (
    <div className={`relative select-none ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          draggable={false}
          className="w-full h-full object-contain pointer-events-none"
          style={{ filter: dropShadow }}
        />
      ) : (
        <div className="w-full h-full rounded-2xl flex flex-col items-center justify-center bg-gradient-to-br from-[#6B1D16] to-[#1A0E0C] text-white/90 p-4 text-center">
          <span className="font-display text-xl tracking-wide uppercase">{alt}</span>
          <span className="text-[11px] text-white/60 mt-1">Burger Boys Fresh</span>
        </div>
      )}
    </div>
  );
}
