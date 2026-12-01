import { useMemo, useRef, useState } from 'react';
import {
  Search,
  Instagram,
  ShoppingCart,
  MessageCircle,
  ArrowUpDown,
  ExternalLink,
  Store,
  Check,
  X,
  ShieldCheck,
} from 'lucide-react';
import {
  FILTER_CATEGORIES,
  PRODUCTS,
  STORE_LINKS,
  formatRupiah,
  type FilterCategory,
  type Product,
  type SortOption,
} from './data/products';
import { ProductImage } from './components/ProductImage';
import { ProductModal } from './components/ProductModal';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>('Semua Produk');
  const [sortOption, setSortOption] = useState<SortOption>('default');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Semua Produk' ||
        product.category === selectedCategory;

      const matchesSearch =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    if (sortOption === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortOption === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [searchQuery, selectedCategory, sortOption]);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3500);
  };

  const handleCopyInquiry = (product: Product) => {
    const formattedPrice = formatRupiah(product.price);
    const inquiryText = `Halo Kak, saya melihat produk ${product.name} seharga ${formattedPrice} dari katalog web kurasi, apakah stoknya masih tersedia?`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(inquiryText).catch(() => {
        fallbackCopyText(inquiryText);
      });
    } else {
      fallbackCopyText(inquiryText);
    }

    showToast('Pesan tersalin! Silakan paste di DM Instagram');
  };

  const fallbackCopyText = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch {
      // Clipboard blocked in restricted context; user still directed to IG DM
    }
    document.body.removeChild(textarea);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua Produk');
    setSortOption('default');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 md:py-3.5 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 md:flex-nowrap md:gap-8">
            {/* Brand */}
            <a
              href="#top"
              className="group flex shrink-0 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#36504B]"
            >
              <span className="font-display text-lg font-bold tracking-wide text-[#36504B] sm:text-xl">
                LA TANSA * Affiliate
              </span>
              <span className="text-[11px] font-medium text-slate-500 sm:text-xs">
                Katalog Kurasi La Tansa Bookstore
              </span>
            </a>

            {/* Live Search (Desktop & Mobile) */}
            <div className="order-3 w-full md:order-2 md:max-w-md md:flex-1">
              <label htmlFor="catalog-search" className="sr-only">
                Cari produk berdasarkan judul atau kategori
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="catalog-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari buku KMI, kalender, atau kategori..."
                  className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#36504B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36504B]/15 md:h-10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus kata pencarian"
                    className="absolute right-2 flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Instagram Action */}
            <div className="order-2 shrink-0 md:order-3">
              <a
                href={STORE_LINKS.instagramProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#36504B]/20 bg-[#36504B] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2a3f3b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36504B] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-sm whitespace-nowrap shrink-0"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span className="hidden sm:inline">Instagram @tokobuku.latansa</span>
                <span className="sm:hidden">@tokobuku.latansa</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-200/70 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#36504B]/20 bg-[#36504B]/[0.04] px-3 py-1.5 text-xs font-medium text-[#36504B]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>
                  Platform Kurasi &amp; Perantara Resmi • Transaksi Langsung ke
                  Toko Penjual
                </span>
              </div>

              <h1
                className="font-display mt-5 text-3xl font-bold tracking-tight text-[#36504B] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Katalog Pilihan LA TANSA * Affiliate
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
                Temukan buku pelajaran KMI dan souvenir resmi Pondok Modern
                Darussalam Gontor dengan lebih cepat. Klik produk untuk langsung
                menuju halaman pembelian resmi.
              </p>
            </div>
          </div>
        </section>

        {/* Catalog Filter, Sort & Grid */}
        <section
          aria-label="Etalase Katalog Produk"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
        >
          {/* Filter Bar & Sort Dropdown */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter kategori produk"
            >
              {FILTER_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36504B] ${
                      isActive
                        ? 'bg-[#36504B] text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-[#36504B]/40 hover:text-[#36504B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <span className="text-xs font-medium text-slate-500 tabular-nums sm:text-sm">
                Menampilkan {filteredProducts.length} dari {PRODUCTS.length}{' '}
                produk
              </span>

              <div className="relative flex items-center">
                <ArrowUpDown
                  className="pointer-events-none absolute left-3 h-4 w-4 text-slate-500"
                  aria-hidden="true"
                />
                <label htmlFor="sort-select" className="sr-only">
                  Urutkan harga produk
                </label>
                <select
                  id="sort-select"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="min-h-[40px] cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs font-medium text-slate-700 transition-colors hover:border-[#36504B]/40 focus:border-[#36504B] focus:outline-none focus:ring-2 focus:ring-[#36504B]/15 sm:text-sm"
                >
                  <option value="default">Urutkan: Default</option>
                  <option value="price-asc">
                    Harga: Terendah ke Tertinggi
                  </option>
                  <option value="price-desc">
                    Harga: Tertinggi ke Terendah
                  </option>
                </select>
                <span
                  className="pointer-events-none absolute right-3 text-[10px] text-slate-400"
                  aria-hidden="true"
                >
                  ▼
                </span>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#36504B]/30 hover:shadow-md"
                >
                  {/* 1:1 Image Frame */}
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="relative aspect-square w-full cursor-pointer overflow-hidden border-b border-slate-100 bg-white p-4 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#36504B]"
                    aria-label={`Lihat detail ${product.name}`}
                  >
                    <ProductImage
                      product={product}
                      imageClassName="group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#36504B]/75">
                      {product.category}
                    </p>

                    <h2 className="mt-1.5 font-sans text-[15px] font-semibold leading-snug text-slate-900">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="line-clamp-2 cursor-pointer text-left transition-colors hover:text-[#36504B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36504B]"
                      >
                        {product.name}
                      </button>
                    </h2>

                    <p className="mt-auto pt-4 text-lg font-bold tabular-nums text-[#36504B]">
                      {formatRupiah(product.price)}
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-4 flex flex-col gap-2">
                      <a
                        href={product.shopeeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#EE4D2D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#d84122] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2D]"
                      >
                        <ShoppingCart
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="whitespace-nowrap">Beli di Shopee</span>
                      </a>

                      <a
                        href={STORE_LINKS.instagramDm}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleCopyInquiry(product)}
                        className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#36504B] transition-colors hover:border-[#36504B]/40 hover:bg-[#36504B]/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36504B]"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="whitespace-nowrap">Tanya via DM IG</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
              <p className="font-display text-xl font-semibold text-[#36504B]">
                Produk tidak ditemukan
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                Tidak ada produk yang cocok dengan kata kunci &ldquo;
                {searchQuery}&rdquo; pada kategori {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#36504B] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2a3f3b]"
              >
                Tampilkan Semua Produk
              </button>
            </div>
          )}
        </section>

        {/* Banner Ajakan Jelajah Produk Lainnya */}
        <section
          aria-labelledby="explore-more-heading"
          className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8"
        >
          <div className="overflow-hidden rounded-2xl bg-[#36504B] px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto mb-4 h-0.5 w-14 bg-[#D4AF37]" />
              <h2
                id="explore-more-heading"
                className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Mencari Buku KMI atau Perlengkapan Lainnya?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Katalog di atas merupakan 5 produk pilihan terpopuler. Untuk
                melihat ratusan koleksi kitab KMI lainnya, Mushaf Al-Qur&apos;an,
                hingga alat tulis lengkap, silakan kunjungi etalase resmi toko:
              </p>

              <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href={STORE_LINKS.shopeeCatalog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#1d2d2a] transition-colors hover:bg-[#c5a02e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap"
                >
                  <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Lihat Semua Produk di Shopee</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={STORE_LINKS.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
                >
                  <Store className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kunjungi Website Utama Toko</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Transparent Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-display text-base font-bold text-[#36504B]">
                LA TANSA * Affiliate
              </p>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                LA TANSA * Affiliate adalah katalog kurasi digital (perantara
                informasi) untuk mempermudah akses ke produk resmi La Tansa
                Bookstore &amp; Stationery (@tokobuku.latansa). Seluruh
                transaksi pembayaran, konfirmasi stok, dan pengiriman barang
                dilakukan langsung melalui akun resmi penjual di Shopee maupun
                Instagram.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 sm:text-sm">
              <a
                href={STORE_LINKS.shopeeCatalog}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#36504B] hover:underline whitespace-nowrap"
              >
                Shopee Resmi
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={STORE_LINKS.instagramProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#36504B] hover:underline whitespace-nowrap"
              >
                Instagram @tokobuku.latansa
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={STORE_LINKS.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#36504B] hover:underline whitespace-nowrap"
              >
                Website Toko
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAskViaDm={handleCopyInquiry}
      />

      {/* Clipboard Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-lg border border-[#D4AF37]/40 bg-[#36504B] px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4AF37] text-[#1d2d2a]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
