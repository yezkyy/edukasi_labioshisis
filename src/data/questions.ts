/**
 * BANK SOAL KUIS INTERAKTIF — KENALI LABIO
 * Disusun berdasarkan materi BAB I, BAB II, dan ruang lingkup instrumen BAB III
 * Skripsi: Hasna Syakira Khansa Sari (Poltekkes Kemenkes Bandung, 2026)
 */

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface QuizQuestion {
  id: string;
  question: string;
  options: Record<OptionKey, string>;
  correctKey: OptionKey;
  points: number;
  explanation: string;
  relatedTopic?: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'Q01',
    question: 'Apa yang dimaksud dengan labioshisis (bibir sumbing)?',
    options: {
      A: 'Kelainan kongenital berupa celah pada bibir bagian atas akibat ketidakberhasilan penyatuan processus frontonasal dan processus maxilaris',
      B: 'Infeksi kulit di sekitar mulut yang menular setelah bayi lahir',
      C: 'Gangguan pendengaran yang muncul saat usia balita',
      D: 'Alergi makanan yang dialami ibu selama masa menyusui',
    },
    correctKey: 'A',
    points: 20,
    explanation:
      'Labioshisis adalah kelainan kongenital berupa celah pada bibir atas akibat ketidakberhasilan perkembangan dan penggabungan processus frontonasal serta processus maxilaris pada masa embrio.',
    relatedTopic: 'Pengertian Labioshisis',
  },
  {
    id: 'Q02',
    question: 'Pada usia kehamilan berapa minggu proses pembentukan bibir janin umumnya berlangsung?',
    options: {
      A: 'Minggu ke-30 sampai ke-36 kehamilan',
      B: 'Minggu ke-4 sampai ke-8 kehamilan',
      C: 'Minggu ke-20 sampai ke-24 kehamilan',
      D: 'Menjelang persalinan pada bulan ke-9',
    },
    correctKey: 'B',
    points: 20,
    explanation:
      'Berdasarkan tinjauan embriologi, perkembangan dan penyatuan jaringan pembentuk bibir janin berlangsung pada minggu ke-4 sampai ke-8 masa kehamilan.',
    relatedTopic: 'Ilustrasi dan Proses Terjadinya',
  },
  {
    id: 'Q03',
    question: 'Manakah yang termasuk faktor risiko lingkungan atau konsumsi obat yang perlu dihindari selama kehamilan?',
    options: {
      A: 'Mengonsumsi ikan, buah, dan sayur setiap hari',
      B: 'Melakukan pemeriksaan kehamilan (Antenatal Care) secara rutin',
      C: 'Kebiasaan merokok, konsumsi alkohol, paparan bahan kimia industri, serta penggunaan obat tanpa resep dokter (seperti fenitoin atau ondansetron tanpa indikasi)',
      D: 'Mengonsumsi asam folat minimal 400 mikrogram per hari',
    },
    correctKey: 'C',
    points: 20,
    explanation:
      'Faktor lingkungan seperti merokok, alkohol, paparan bahan kimia (pabrik, cat, pengrajin kayu), serta obat-obatan tertentu tanpa resep/indikasi medis dapat meningkatkan risiko kelainan kongenital.',
    relatedTopic: 'Faktor Risiko Labioshisis',
  },
  {
    id: 'Q04',
    question: 'Berapa anjuran minimal konsumsi asam folat per hari bagi wanita usia subur sebagai salah satu upaya pencegahan?',
    options: {
      A: '50 mikrogram per hari',
      B: '100 mikrogram per hari',
      C: '400 mikrogram per hari',
      D: '1.000 mikrogram per hari tanpa anjuran dokter',
    },
    correctKey: 'C',
    points: 20,
    explanation:
      'Mengonsumsi asam folat minimal 400 mikrogram per hari bagi wanita usia subur membantu proses pembentukan dan perkembangan sistem saraf serta organ awal janin.',
    relatedTopic: 'Upaya Pencegahan',
  },
  {
    id: 'Q05',
    question: 'Aspek komunikasi apa saja yang penting diperhatikan kader Posyandu saat menyampaikan informasi kepada masyarakat?',
    options: {
      A: 'Keterampilan vokal (artikulasi & intonasi jelas), keterampilan tubuh, serta komunikasi non-verbal yang ramah dan tidak menghakimi',
      B: 'Menggunakan istilah medis yang rumit agar terdengar ilmiah',
      C: 'Menyalahkan ibu jika terdapat faktor risiko di keluarga',
      D: 'Menyampaikan informasi dengan terburu-buru tanpa sesi tanya jawab',
    },
    correctKey: 'A',
    points: 20,
    explanation:
      'Kemampuan kader menyampaikan informasi meliputi keterampilan vokal, keterampilan tubuh, dan komunikasi non-verbal (kontak mata, ekspresi wajah ramah) dengan bahasa yang mudah dipahami dan bebas stigma.',
    relatedTopic: 'Panduan Edukasi Kader',
  },
];
