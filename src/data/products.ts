export type ProductCategory =
  | 'Souvenir 100 Th Gontor'
  | 'KMI Kelas 1'
  | 'KMI Kelas 6';

export type FilterCategory = 'Semua Produk' | ProductCategory;

export type SortOption = 'default' | 'price-asc' | 'price-desc';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  shopeeUrl: string;
  description: string;
  type: 'calendar' | 'book';
}

export const FILTER_CATEGORIES: FilterCategory[] = [
  'Semua Produk',
  'Souvenir 100 Th Gontor',
  'KMI Kelas 1',
  'KMI Kelas 6',
];

export const PRODUCTS: Product[] = [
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

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const STORE_LINKS = {
  instagramProfile: 'https://www.instagram.com/tokobuku.latansa/',
  instagramDm: 'https://ig.me/m/tokobuku.latansa',
  shopeeCatalog: 'https://shopee.co.id/tokobukulatansagontor#product_list',
  officialWebsite: 'https://sites.google.com/gontor.ac.id/tokobukulatansa/shop',
};
