export interface MaterialTopic {
  number: string;
  slug: string;
  href: string;
  title: string;
  shortDesc: string;
  category: 'Dasar' | 'Risiko & Pencegahan' | 'Periode Kehamilan' | 'Kader';
  estimatedTime: string;
}

export const materials: MaterialTopic[] = [
  {
    number: '01',
    slug: 'pengertian',
    href: '/pembelajaran/pengertian/',
    title: 'Pengertian Labioshisis',
    shortDesc: 'Mengenal apa itu labioshisis secara sederhana, ramah, dan bebas stigma bagi masyarakat.',
    category: 'Dasar',
    estimatedTime: '3 menit baca',
  },
  {
    number: '02',
    slug: 'proses-terjadinya',
    href: '/pembelajaran/proses-terjadinya/',
    title: 'Ilustrasi dan Proses Terjadinya',
    shortDesc: 'Memahami bagaimana bibir terbentuk pada masa awal kehamilan melalui ilustrasi edukatif.',
    category: 'Dasar',
    estimatedTime: '4 menit baca',
  },
  {
    number: '03',
    slug: 'faktor-risiko',
    href: '/pembelajaran/faktor-risiko/',
    title: 'Faktor Risiko Labioshisis',
    shortDesc: 'Mengenali berbagai faktor yang dapat meningkatkan risiko, tanpa menyalahkan ibu atau keluarga.',
    category: 'Risiko & Pencegahan',
    estimatedTime: '5 menit baca',
  },
  {
    number: '04',
    slug: 'pencegahan',
    href: '/pembelajaran/pencegahan/',
    title: 'Upaya Pencegahan',
    shortDesc: 'Langkah-langkah menjaga kesehatan yang dapat dilakukan untuk menurunkan risiko.',
    category: 'Risiko & Pencegahan',
    estimatedTime: '4 menit baca',
  },
  {
    number: '05',
    slug: 'sebelum-kehamilan',
    href: '/pembelajaran/sebelum-kehamilan/',
    title: 'Kesehatan Sebelum Kehamilan',
    shortDesc: 'Persiapan kesehatan calon ibu dan keluarga sebelum merencanakan kehamilan.',
    category: 'Periode Kehamilan',
    estimatedTime: '4 menit baca',
  },
  {
    number: '06',
    slug: 'selama-kehamilan',
    href: '/pembelajaran/selama-kehamilan/',
    title: 'Kesehatan Selama Kehamilan',
    shortDesc: 'Perawatan diri, nutrisi, dan pemeriksaan rutin selama masa kehamilan.',
    category: 'Periode Kehamilan',
    estimatedTime: '5 menit baca',
  },
  {
    number: '07',
    slug: 'sesudah-kehamilan',
    href: '/pembelajaran/sesudah-kehamilan/',
    title: 'Kesehatan Sesudah Kehamilan',
    shortDesc: 'Pendampingan ibu, perawatan bayi, dan dukungan tenaga kesehatan pascapersalinan.',
    category: 'Periode Kehamilan',
    estimatedTime: '4 menit baca',
  },
  {
    number: '08',
    slug: 'panduan-kader',
    href: '/pembelajaran/panduan-kader/',
    title: 'Panduan Edukasi Kader',
    shortDesc: 'Cara berkomunikasi yang empatik, contoh dialog, dan video simulasi untuk kader Posyandu.',
    category: 'Kader',
    estimatedTime: '6 menit baca',
  },
];

export function getAdjacentMaterials(slug: string) {
  const index = materials.findIndex((m) => m.slug === slug);
  return {
    current: index >= 0 ? materials[index] : null,
    prev: index > 0 ? materials[index - 1] : null,
    next: index >= 0 && index < materials.length - 1 ? materials[index + 1] : null,
  };
}
