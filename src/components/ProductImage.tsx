import { useState } from 'react';
import { BookOpen, Calendar } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductImageProps {
  product: Product;
  className?: string;
  imageClassName?: string;
}

export function ProductImage({
  product,
  className = '',
  imageClassName = '',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#36504B] via-[#2b403c] to-[#1e2f2c] p-6 text-center text-white ${className}`}
        role="img"
        aria-label={product.name}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
          {product.type === 'calendar' ? (
            <Calendar className="h-6 w-6" aria-hidden="true" />
          ) : (
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          )}
        </div>
        <span className="mb-1.5 text-[11px] font-medium uppercase tracking-widest text-[#D4AF37]">
          {product.category}
        </span>
        <p className="font-display line-clamp-3 max-w-[20ch] text-sm font-semibold leading-snug text-white/95">
          {product.name}
        </p>
        <span className="mt-3 text-[11px] text-white/60">
          La Tansa Bookstore &amp; Stationery
        </span>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`h-full w-full object-contain bg-white transition-transform duration-200 ease-out ${imageClassName}`}
    />
  );
}
