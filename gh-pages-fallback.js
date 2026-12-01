(function () {
  if (document.querySelector('meta[name="vite-active"]')) return;

  var PRODUCTS = [
    {
      id: 'kalender-2027-100-tahun-gontor',
      name: 'Kalender Tahun 2027 Special Peringatan 100 Tahun Pondok Modern Darussalam Gontor',
      category: 'Souvenir 100 Th Gontor',
      price: 30000,
      image:
        'https://down-id.img.susercontent.com/file/id-11134207-81zte-mtg4j1ebhblycc',
      shopeeUrl:
        'https://shopee.co.id/Kalender-Tahun-2027-Special-Peringatan-100-Tahun-Pondok-Modern-Darussalam-Gontor-i.359848163.4377305610',
      description:
        'Kalender edisi khusus peringatan 100 Tahun Pondok Modern Darussalam Gontor (tersedia model meja/dinding).',
      type: 'calendar',
    },
    {
      id: 'kumpulan-doa-kmi-1',
      name: "KUMPULAN DO'A (KMI 1)",
      category: 'KMI Kelas 1',
      price: 16500,
      image:
        'https://down-id.img.susercontent.com/file/id-11134207-7rasa-m5mels4a78x415',
      shopeeUrl:
        "https://shopee.co.id/KUMPULAN-DO'A-(KMI-1)-i.359848163.8304587127",
      description:
        "Buku pegangan wajib santri KMI Kelas 1 berisi kumpulan doa harian dan wirid resmi Kulliyatu-l-Mu'allimin Al-Islamiyah.",
      type: 'book',
    },
    {
      id: 'durusullughah-1-kmi-1',
      name: 'DURUSULLUGHAH 1 (KMI 1)',
      category: 'KMI Kelas 1',
      price: 34800,
      image:
        'https://down-id.img.susercontent.com/file/id-11134207-7rasa-m5mels4a1mnc5f',
      shopeeUrl:
        'https://shopee.co.id/DURUSULLUGHAH-1-(KMI-1)-i.359848163.9504335679',
      description:
        'Buku pelajaran dasar bahasa Arab metode langsung (Direct Method) untuk santri KMI Kelas 1 Gontor.',
      type: 'book',
    },
    {
      id: 'nisaiyah-1-kmi-1',
      name: 'NISAIYAH 1 (KMI 1)',
      category: 'KMI Kelas 1',
      price: 37300,
      image:
        'https://down-id.img.susercontent.com/file/id-11134207-7rasf-m5mels49ytigf0',
      shopeeUrl:
        'https://shopee.co.id/NISAIYAH-1-(KMI-1)-i.359848163.9404585936',
      description:
        'Buku materi keputrian dan pendidikan khusus santriwati KMI Kelas 1 Pondok Modern Darussalam Gontor.',
      type: 'book',
    },
    {
      id: 'ilmu-nahwu-5-kmi-6',
      name: 'ILMU NAHWU 5 (KMI 6)',
      category: 'KMI Kelas 6',
      price: 18300,
      image:
        'https://down-id.img.susercontent.com/file/id-11134207-7rasj-m5nzxgg87qhf43',
      shopeeUrl:
        'https://shopee.co.id/ILMU-NAHWU-5-(KMI-6)-i.359848163.7572167514',
      description:
        'Buku lanjutan tata bahasa Arab (Qawaid/Nahwu) tingkat akhir untuk siswa KMI Kelas 6.',
      type: 'book',
    },
  ];

  var CATEGORIES = [
    'Semua Produk',
    'Souvenir 100 Th Gontor',
    'KMI Kelas 1',
    'KMI Kelas 6',
  ];

  var STORE_LINKS = {
    instagramProfile: 'https://www.instagram.com/tokobuku.latansa/',
    instagramDm: 'https://ig.me/m/tokobuku.latansa',
    shopeeCatalog: 'https://shopee.co.id/tokobukulatansagontor#product_list',
    officialWebsite:
      'https://sites.google.com/gontor.ac.id/tokobukulatansa/shop',
  };

  var state = {
    searchQuery: '',
    selectedCategory: 'Semua Produk',
    sortOption: 'default',
    activeProduct: null,
    toastMessage: null,
    toastTimer: null,
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRupiah(amount) {
    return 'Rp ' + Number(amount).toLocaleString('id-ID');
  }

  var styleEl = document.createElement('style');
  styleEl.textContent =
    "body{font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0f172a;} .font-display,h1,h2,h3{font-family:'Playfair Display',Georgia,serif;}";
  document.head.appendChild(styleEl);

  function loadScript(src, onload) {
    var s = document.createElement('script');
    s.src = src;
    s.onload = onload;
    document.head.appendChild(s);
  }

  function getFilteredProducts() {
    var query = state.searchQuery.trim().toLowerCase();
    var filtered = PRODUCTS.filter(function (p) {
      var catOk =
        state.selectedCategory === 'Semua Produk' ||
        p.category === state.selectedCategory;
      var searchOk =
        query === '' ||
        p.name.toLowerCase().indexOf(query) !== -1 ||
        p.category.toLowerCase().indexOf(query) !== -1;
      return catOk && searchOk;
    });

    if (state.sortOption === 'price-asc') {
      return filtered.slice().sort(function (a, b) {
        return a.price - b.price;
      });
    }
    if (state.sortOption === 'price-desc') {
      return filtered.slice().sort(function (a, b) {
        return b.price - a.price;
      });
    }
    return filtered;
  }

  function showToast(msg) {
    state.toastMessage = msg;
    renderToast();
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      state.toastMessage = null;
      renderToast();
    }, 3500);
  }

  function copyInquiry(product) {
    var text =
      'Halo Kak, saya melihat produk ' +
      product.name +
      ' seharga ' +
      formatRupiah(product.price) +
      ' dari katalog web kurasi, apakah stoknya masih tersedia?';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {}
      document.body.removeChild(ta);
    }
    showToast('Pesan tersalin! Silakan paste di DM Instagram');
  }

  function iconSvg(name, cls) {
    var attrs =
      'class="' +
      (cls || 'h-4 w-4') +
      '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    if (name === 'search') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>'
      );
    }
    if (name === 'instagram') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>'
      );
    }
    if (name === 'cart') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>'
      );
    }
    if (name === 'message') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>'
      );
    }
    if (name === 'shield') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
      );
    }
    if (name === 'external') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>'
      );
    }
    if (name === 'store') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>'
      );
    }
    if (name === 'x') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
      );
    }
    if (name === 'check') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>'
      );
    }
    if (name === 'sort') {
      return (
        '<svg ' +
        attrs +
        ' viewBox="0 0 24 24"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>'
      );
    }
    return '';
  }

  function renderFallbackImageMarkup(product) {
    return (
      '<div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#36504B] via-[#2b403c] to-[#1e2f2c] p-6 text-center text-white">' +
      '<span class="mb-1.5 text-[11px] font-medium uppercase tracking-widest text-[#D4AF37]">' +
      escapeHtml(product.category) +
      '</span>' +
      '<p class="font-display line-clamp-3 text-sm font-semibold leading-snug text-white">' +
      escapeHtml(product.name) +
      '</p>' +
      '<span class="mt-3 text-[11px] text-white/60">La Tansa Bookstore &amp; Stationery</span>' +
      '</div>'
    );
  }

  function renderCatalogOnly() {
    var list = getFilteredProducts();
    var countEl = document.getElementById('fb-count');
    if (countEl) {
      countEl.textContent =
        'Menampilkan ' + list.length + ' dari ' + PRODUCTS.length + ' produk';
    }

    var filterWrap = document.getElementById('fb-filters');
    if (filterWrap) {
      filterWrap.innerHTML = CATEGORIES.map(function (cat) {
        var active = state.selectedCategory === cat;
        return (
          '<button type="button" data-cat="' +
          escapeHtml(cat) +
          '" class="min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ' +
          (active
            ? 'bg-[#36504B] text-white shadow-sm'
            : 'border border-slate-200 bg-white text-slate-700 hover:border-[#36504B]/40 hover:text-[#36504B]') +
          '">' +
          escapeHtml(cat) +
          '</button>'
        );
      }).join('');
    }

    var grid = document.getElementById('fb-grid');
    if (!grid) return;

    if (list.length === 0) {
      grid.className = 'mt-8';
      grid.innerHTML =
        '<div class="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">' +
        '<p class="font-display text-xl font-semibold text-[#36504B]">Produk tidak ditemukan</p>' +
        '<p class="mx-auto mt-2 max-w-md text-sm text-slate-600">Tidak ada produk yang cocok dengan pencarian Anda.</p>' +
        '<button id="fb-reset" type="button" class="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#36504B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2a3f3b]">Tampilkan Semua Produk</button>' +
        '</div>';
      var resetBtn = document.getElementById('fb-reset');
      if (resetBtn) {
        resetBtn.onclick = function () {
          state.searchQuery = '';
          state.selectedCategory = 'Semua Produk';
          state.sortOption = 'default';
          var inp = document.getElementById('fb-search');
          if (inp) inp.value = '';
          var sel = document.getElementById('fb-sort');
          if (sel) sel.value = 'default';
          renderCatalogOnly();
        };
      }
      return;
    }

    grid.className =
      'mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
    grid.innerHTML = list
      .map(function (p) {
        return (
          '<article class="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#36504B]/30 hover:shadow-md">' +
          '<button type="button" data-open="' +
          escapeHtml(p.id) +
          '" class="relative aspect-square w-full cursor-pointer overflow-hidden border-b border-slate-100 bg-white p-4 text-left">' +
          '<img src="' +
          escapeHtml(p.image) +
          '" alt="' +
          escapeHtml(p.name) +
          '" referrerpolicy="no-referrer" loading="lazy" data-fallback-id="' +
          escapeHtml(p.id) +
          '" class="h-full w-full object-contain bg-white transition-transform duration-200 group-hover:scale-[1.03]" />' +
          '</button>' +
          '<div class="flex flex-1 flex-col p-5">' +
          '<p class="text-[11px] font-semibold uppercase tracking-wider text-[#36504B]/75">' +
          escapeHtml(p.category) +
          '</p>' +
          '<h2 class="mt-1.5 font-sans text-[15px] font-semibold leading-snug text-slate-900">' +
          '<button type="button" data-open="' +
          escapeHtml(p.id) +
          '" class="line-clamp-2 cursor-pointer text-left transition-colors hover:text-[#36504B]">' +
          escapeHtml(p.name) +
          '</button></h2>' +
          '<p class="mt-auto pt-4 text-lg font-bold tabular-nums text-[#36504B]">' +
          escapeHtml(formatRupiah(p.price)) +
          '</p>' +
          '<div class="mt-4 flex flex-col gap-2">' +
          '<a href="' +
          escapeHtml(p.shopeeUrl) +
          '" target="_blank" rel="noopener noreferrer" class="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#EE4D2D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#d84122]">' +
          iconSvg('cart', 'h-4 w-4 shrink-0') +
          '<span class="whitespace-nowrap">Beli di Shopee</span></a>' +
          '<a href="' +
          escapeHtml(STORE_LINKS.instagramDm) +
          '" target="_blank" rel="noopener noreferrer" data-dm="' +
          escapeHtml(p.id) +
          '" class="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#36504B] transition-colors hover:border-[#36504B]/40 hover:bg-[#36504B]/[0.04]">' +
          iconSvg('message', 'h-4 w-4 shrink-0') +
          '<span class="whitespace-nowrap">Tanya via DM IG</span></a>' +
          '</div></div></article>'
        );
      })
      .join('');

    var imgs = grid.querySelectorAll('img[data-fallback-id]');
    imgs.forEach(function (img) {
      img.onerror = function () {
        var pid = img.getAttribute('data-fallback-id');
        var prod = PRODUCTS.find(function (x) {
          return x.id === pid;
        });
        if (prod && img.parentElement) {
          img.parentElement.innerHTML = renderFallbackImageMarkup(prod);
        }
      };
    });
  }

  function renderModal() {
    var mount = document.getElementById('fb-modal');
    if (!mount) return;
    var p = state.activeProduct;
    if (!p) {
      mount.innerHTML = '';
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    mount.innerHTML =
      '<div id="fb-backdrop" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true">' +
      '<div id="fb-dialog" class="relative w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">' +
      '<button id="fb-close" type="button" aria-label="Tutup detail produk" class="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-600 hover:bg-slate-100 hover:text-slate-900">' +
      iconSvg('x', 'h-5 w-5') +
      '</button>' +
      '<div class="grid grid-cols-1 md:grid-cols-2">' +
      '<div class="aspect-square w-full border-b border-slate-100 bg-white p-6 md:border-b-0 md:border-r">' +
      '<img id="fb-modal-img" src="' +
      escapeHtml(p.image) +
      '" alt="' +
      escapeHtml(p.name) +
      '" referrerpolicy="no-referrer" class="h-full w-full object-contain bg-white" />' +
      '</div>' +
      '<div class="flex flex-col justify-between p-6 md:p-7">' +
      '<div>' +
      '<p class="text-xs font-semibold uppercase tracking-wider text-[#36504B]/80">' +
      escapeHtml(p.category) +
      '</p>' +
      '<h2 class="font-display mt-2 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">' +
      escapeHtml(p.name) +
      '</h2>' +
      '<p class="mt-3 text-2xl font-bold tabular-nums text-[#36504B]">' +
      escapeHtml(formatRupiah(p.price)) +
      '</p>' +
      '<div class="my-4 h-px w-full bg-slate-100"></div>' +
      '<p class="text-sm leading-relaxed text-slate-600">' +
      escapeHtml(p.description) +
      '</p>' +
      '</div>' +
      '<div class="mt-6 space-y-2.5">' +
      '<a href="' +
      escapeHtml(p.shopeeUrl) +
      '" target="_blank" rel="noopener noreferrer" class="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#EE4D2D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#d84122]">' +
      iconSvg('cart', 'h-4 w-4 shrink-0') +
      '<span>Beli di Shopee</span>' +
      iconSvg('external', 'h-3.5 w-3.5 shrink-0 opacity-80') +
      '</a>' +
      '<a href="' +
      escapeHtml(STORE_LINKS.instagramDm) +
      '" target="_blank" rel="noopener noreferrer" data-dm="' +
      escapeHtml(p.id) +
      '" class="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#36504B]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#36504B] hover:border-[#36504B]/50 hover:bg-[#36504B]/[0.04]">' +
      iconSvg('message', 'h-4 w-4 shrink-0') +
      '<span>Tanya via DM IG</span>' +
      '</a>' +
      '<p class="pt-1 text-center text-xs text-slate-500">Transaksi &amp; pengiriman diproses langsung oleh akun resmi La Tansa Bookstore.</p>' +
      '</div></div></div></div></div>';

    var modalImg = document.getElementById('fb-modal-img');
    if (modalImg) {
      modalImg.onerror = function () {
        if (modalImg.parentElement) {
          modalImg.parentElement.innerHTML = renderFallbackImageMarkup(p);
        }
      };
    }
    var closeBtn = document.getElementById('fb-close');
    if (closeBtn) {
      closeBtn.onclick = function () {
        state.activeProduct = null;
        renderModal();
      };
    }
    var backdrop = document.getElementById('fb-backdrop');
    if (backdrop) {
      backdrop.onclick = function (e) {
        if (e.target === backdrop) {
          state.activeProduct = null;
          renderModal();
        }
      };
    }
  }

  function renderToast() {
    var el = document.getElementById('fb-toast');
    if (!el) return;
    if (!state.toastMessage) {
      el.innerHTML = '';
      return;
    }
    el.innerHTML =
      '<div role="status" aria-live="polite" class="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-lg border border-[#D4AF37]/40 bg-[#36504B] px-4 py-3 text-sm font-medium text-white shadow-lg">' +
      '<span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4AF37] text-[#1d2d2a]">' +
      iconSvg('check', 'h-3.5 w-3.5') +
      '</span><span>' +
      escapeHtml(state.toastMessage) +
      '</span></div>';
  }

  function renderShell() {
    var root = document.getElementById('root');
    if (!root) return;

    root.innerHTML =
      '<div class="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">' +
      '<header class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">' +
      '<div class="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 md:py-3.5 lg:px-8">' +
      '<div class="flex flex-wrap items-center justify-between gap-3 md:flex-nowrap md:gap-8">' +
      '<a href="#top" class="flex shrink-0 flex-col">' +
      '<span class="font-display text-lg font-bold tracking-wide text-[#36504B] sm:text-xl">LA TANSA * Affiliate</span>' +
      '<span class="text-[11px] font-medium text-slate-500 sm:text-xs">Katalog Kurasi La Tansa Bookstore</span>' +
      '</a>' +
      '<div class="order-3 w-full md:order-2 md:max-w-md md:flex-1">' +
      '<div class="relative flex items-center">' +
      '<span class="pointer-events-none absolute left-3 text-slate-400">' +
      iconSvg('search', 'h-4 w-4') +
      '</span>' +
      '<input id="fb-search" type="text" placeholder="Cari buku KMI, kalender, atau kategori..." class="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#36504B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36504B]/15 md:h-10" />' +
      '</div></div>' +
      '<div class="order-2 shrink-0 md:order-3">' +
      '<a href="' +
      escapeHtml(STORE_LINKS.instagramProfile) +
      '" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#36504B]/20 bg-[#36504B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2a3f3b] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-sm whitespace-nowrap shrink-0">' +
      '<span class="text-[#D4AF37]">' +
      iconSvg('instagram', 'h-4 w-4') +
      '</span>' +
      '<span class="hidden sm:inline">Instagram @tokobuku.latansa</span>' +
      '<span class="sm:hidden">@tokobuku.latansa</span>' +
      '</a></div></div></div></header>' +
      '<main id="top" class="flex-1">' +
      '<section class="border-b border-slate-200/70 bg-white">' +
      '<div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">' +
      '<div class="max-w-3xl">' +
      '<div class="inline-flex items-center gap-2 rounded-md border border-[#36504B]/20 bg-[#36504B]/[0.04] px-3 py-1.5 text-xs font-medium text-[#36504B]">' +
      '<span class="text-[#D4AF37]">' +
      iconSvg('shield', 'h-3.5 w-3.5') +
      '</span>' +
      '<span>Platform Kurasi &amp; Perantara Resmi • Transaksi Langsung ke Toko Penjual</span>' +
      '</div>' +
      '<h1 class="font-display mt-5 text-3xl font-bold tracking-tight text-[#36504B] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">Katalog Pilihan LA TANSA * Affiliate</h1>' +
      '<p class="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]">Temukan buku pelajaran KMI dan souvenir resmi Pondok Modern Darussalam Gontor dengan lebih cepat. Klik produk untuk langsung menuju halaman pembelian resmi.</p>' +
      '</div></div></section>' +
      '<section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">' +
      '<div class="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">' +
      '<div id="fb-filters" class="flex flex-wrap items-center gap-2"></div>' +
      '<div class="flex items-center justify-between gap-4 sm:justify-end">' +
      '<span id="fb-count" class="text-xs font-medium text-slate-500 tabular-nums sm:text-sm"></span>' +
      '<div class="relative flex items-center">' +
      '<span class="pointer-events-none absolute left-3 text-slate-500">' +
      iconSvg('sort', 'h-4 w-4') +
      '</span>' +
      '<select id="fb-sort" class="min-h-[40px] cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs font-medium text-slate-700 hover:border-[#36504B]/40 focus:border-[#36504B] focus:outline-none sm:text-sm">' +
      '<option value="default">Urutkan: Default</option>' +
      '<option value="price-asc">Harga: Terendah ke Tertinggi</option>' +
      '<option value="price-desc">Harga: Tertinggi ke Terendah</option>' +
      '</select>' +
      '<span class="pointer-events-none absolute right-3 text-[10px] text-slate-400">▼</span>' +
      '</div></div></div>' +
      '<div id="fb-grid"></div>' +
      '</section>' +
      '<section class="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">' +
      '<div class="overflow-hidden rounded-2xl bg-[#36504B] px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12">' +
      '<div class="mx-auto max-w-3xl text-center">' +
      '<div class="mx-auto mb-4 h-0.5 w-14 bg-[#D4AF37]"></div>' +
      '<h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">Mencari Buku KMI atau Perlengkapan Lainnya?</h2>' +
      '<p class="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">Katalog di atas merupakan 5 produk pilihan terpopuler. Untuk melihat ratusan koleksi kitab KMI lainnya, Mushaf Al-Qur&apos;an, hingga alat tulis lengkap, silakan kunjungi etalase resmi toko:</p>' +
      '<div class="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">' +
      '<a href="' +
      escapeHtml(STORE_LINKS.shopeeCatalog) +
      '" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#1d2d2a] hover:bg-[#c5a02e] whitespace-nowrap">' +
      iconSvg('cart', 'h-4 w-4 shrink-0') +
      '<span>Lihat Semua Produk di Shopee</span>' +
      iconSvg('external', 'h-3.5 w-3.5 shrink-0') +
      '</a>' +
      '<a href="' +
      escapeHtml(STORE_LINKS.officialWebsite) +
      '" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 whitespace-nowrap">' +
      iconSvg('store', 'h-4 w-4 shrink-0') +
      '<span>Kunjungi Website Utama Toko</span>' +
      iconSvg('external', 'h-3.5 w-3.5 shrink-0') +
      '</a></div></div></div></section>' +
      '</main>' +
      '<footer class="border-t border-slate-200 bg-white">' +
      '<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">' +
      '<div class="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">' +
      '<div class="max-w-2xl space-y-2">' +
      '<p class="font-display text-base font-bold text-[#36504B]">LA TANSA * Affiliate</p>' +
      '<p class="text-xs leading-relaxed text-slate-600 sm:text-sm">LA TANSA * Affiliate adalah katalog kurasi digital (perantara informasi) untuk mempermudah akses ke produk resmi La Tansa Bookstore &amp; Stationery (@tokobuku.latansa). Seluruh transaksi pembayaran, konfirmasi stok, dan pengiriman barang dilakukan langsung melalui akun resmi penjual di Shopee maupun Instagram.</p>' +
      '</div>' +
      '<div class="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 sm:text-sm">' +
      '<a href="' +
      escapeHtml(STORE_LINKS.shopeeCatalog) +
      '" target="_blank" rel="noopener noreferrer" class="hover:text-[#36504B] hover:underline whitespace-nowrap">Shopee Resmi</a>' +
      '<span class="text-slate-300">·</span>' +
      '<a href="' +
      escapeHtml(STORE_LINKS.instagramProfile) +
      '" target="_blank" rel="noopener noreferrer" class="hover:text-[#36504B] hover:underline whitespace-nowrap">Instagram @tokobuku.latansa</a>' +
      '<span class="text-slate-300">·</span>' +
      '<a href="' +
      escapeHtml(STORE_LINKS.officialWebsite) +
      '" target="_blank" rel="noopener noreferrer" class="hover:text-[#36504B] hover:underline whitespace-nowrap">Website Toko</a>' +
      '</div></div></div></footer>' +
      '<div id="fb-modal"></div>' +
      '<div id="fb-toast"></div>' +
      '</div>';

    var searchInput = document.getElementById('fb-search');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.searchQuery = e.target.value;
        renderCatalogOnly();
      });
    }

    var sortSelect = document.getElementById('fb-sort');
    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        state.sortOption = e.target.value;
        renderCatalogOnly();
      });
    }

    document.addEventListener('click', function (e) {
      var catBtn = e.target.closest('[data-cat]');
      if (catBtn) {
        state.selectedCategory = catBtn.getAttribute('data-cat');
        renderCatalogOnly();
        return;
      }

      var openBtn = e.target.closest('[data-open]');
      if (openBtn) {
        var id = openBtn.getAttribute('data-open');
        state.activeProduct =
          PRODUCTS.find(function (p) {
            return p.id === id;
          }) || null;
        renderModal();
        return;
      }

      var dmBtn = e.target.closest('[data-dm]');
      if (dmBtn) {
        var pid = dmBtn.getAttribute('data-dm');
        var prod = PRODUCTS.find(function (p) {
          return p.id === pid;
        });
        if (prod) copyInquiry(prod);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.activeProduct) {
        state.activeProduct = null;
        renderModal();
      }
    });

    renderCatalogOnly();
  }

  loadScript('https://cdn.tailwindcss.com', function () {
    renderShell();
  });
})();
