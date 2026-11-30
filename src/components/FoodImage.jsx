import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

export default function FoodImage({ src, alt, category, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-amber-50 to-orange-200/70 text-orange-700 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 shadow-sm">
          <UtensilsCrossed className="h-7 w-7 text-orange-500" />
        </div>
        <span className="mt-2 text-xs font-semibold tracking-wide text-orange-800/80 uppercase">
          {category || 'Fresh Dish'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
