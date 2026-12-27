export interface ReferenceItem {
  id: string;
  authorOrInstitution: string;
  year: string;
  title: string;
  sourceName: string;
  url?: string;
  status: 'Placeholder' | 'Tervalidasi';
}

export const references: ReferenceItem[] = [
  {
    id: 'REF-01',
    authorOrInstitution: 'Hasna Syakira Khansa Sari (Poltekkes Kemenkes Bandung)',
    year: '2026',
    title: 'Efektivitas Website Edukasi terhadap Pengetahuan dan Kemampuan Kader Posyandu Dahlia dalam Menyampaikan Informasi Pencegahan Faktor Risiko Labioshisis',
    sourceName: 'Skripsi Program Studi Terapi Gigi Program Sarjana Terapan, Jurusan Kesehatan Gigi',
    status: 'Tervalidasi',
  },
  {
    id: 'REF-02',
    authorOrInstitution: 'Arwa Babal',
    year: '2023',
    title: 'Embriologi dan Pembentukan Labioshisis (Minggu ke-4 sampai ke-8 Kehamilan)',
    sourceName: 'Dikutip dalam BAB II Tinjauan Pustaka Skripsi',
    status: 'Tervalidasi',
  },
  {
    id: 'REF-03',
    authorOrInstitution: 'Kadek A Suryadharma',
    year: '2025',
    title: 'Faktor Risiko Genetik dan Lingkungan pada Celah Bibir dengan atau Tanpa Keterlibatan Langit-langit',
    sourceName: 'Dikutip dalam BAB II Tinjauan Pustaka Skripsi',
    status: 'Tervalidasi',
  },
  {
    id: 'REF-04',
    authorOrInstitution: 'Karlina Intan',
    year: '2020',
    title: 'Pengertian Kelainan Kongenital dan Upaya Pencegahan (Asam Folat 400 mcg/hari, Gizi, ANC, Bebas Rokok & Alkohol)',
    sourceName: 'Dikutip dalam BAB II Tinjauan Pustaka Skripsi',
    status: 'Tervalidasi',
  },
  {
    id: 'REF-05',
    authorOrInstitution: 'Jilly Natalia Lobo',
    year: '2012',
    title: 'Pengertian Labioshisis dan Upaya Pencegahan Faktor Risiko',
    sourceName: 'Dikutip dalam BAB I & BAB II Skripsi',
    status: 'Tervalidasi',
  },
  {
    id: 'REF-06',
    authorOrInstitution: 'Kadek Tia Indah Purwitsari, et al.',
    year: '2019',
    title: 'Faktor Kesehatan Ibu, Obat-obatan, dan Paparan Lingkungan Selama Kehamilan',
    sourceName: 'Dikutip dalam BAB I Latar Belakang Skripsi',
    status: 'Tervalidasi',
  },
  {
    id: 'REF-07',
    authorOrInstitution: 'Artathi Eka Suryandari',
    year: '2017',
    title: 'Tantangan Koordinasi, Pernapasan, dan Menyusui pada Bayi dengan Bibir Sumbing',
    sourceName: 'Dikutip dalam BAB I Latar Belakang Skripsi',
    status: 'Tervalidasi',
  },
];
