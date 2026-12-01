import { useEffect } from 'react';
import { X, ShoppingBag, MessageCircle, ExternalLink } from 'lucide-react';
import { formatRupiah, STORE_LINKS, type Product } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAskViaDm: (product: Product) => void;
}

export function ProductModal({
  product,
  onClose,
  onAskViaDm,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36504B]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-square w-full border-b border-slate-100 bg-white p-6 md:border-b-0 md:border-r">
            <ProductImage product={product} />
          </div>

          <div className="flex flex-col justify-between p-6 md:p-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#36504B]/80">
                {product.category}
              </p>

              <h2
                id="modal-product-title"
                className="font-display mt-2 text-xl font-bold leading-snug text-slate-900 sm:text-2xl"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-2xl font-bold tabular-nums text-[#36504B]">
                {formatRupiah(product.price)}
              </p>

              <div className="my-4 h-px w-full bg-slate-100" />

              <p className="text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={product.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#EE4D2D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d84122] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2D]"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">Beli di Shopee</span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 opacity-80"
                  aria-hidden="true"
                />
              </a>

              <a
                href={STORE_LINKS.instagramDm}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onAskViaDm(product)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#36504B]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#36504B] transition-colors hover:border-[#36504B]/50 hover:bg-[#36504B]/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36504B]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">Tanya via DM IG</span>
              </a>

              <p className="pt-1 text-center text-xs text-slate-500">
                Transaksi &amp; pengiriman diproses langsung oleh akun resmi
                La Tansa Bookstore.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
