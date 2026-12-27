export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Pengertian Labioshisis',
    question: 'Apakah labioshisis sama dengan bibir sumbing?',
    answer:
      'Ya, labioshisis adalah istilah medis untuk celah bibir (sering disebut bibir sumbing di masyarakat). Dalam edukasi kesehatan, istilah celah bibir atau labioshisis digunakan agar lebih netral dan tidak menstigma.',
  },
  {
    id: 'faq-2',
    category: 'Faktor Risiko',
    question: 'Apakah memiliki faktor risiko berarti bayi pasti mengalami labioshisis?',
    answer:
      'Tidak. Faktor risiko hanya menunjukkan hal-hal yang dapat meningkatkan kemungkinan terjadinya suatu kondisi, bukan penyebab pasti pada setiap individu.',
  },
  {
    id: 'faq-3',
    category: 'Upaya Pencegahan',
    question: 'Apakah website ini dapat menggantikan pemeriksaan dokter atau bidan?',
    answer:
      'Tidak. Website ini merupakan media edukasi kesehatan untuk kader Posyandu dan masyarakat. Pemeriksaan kehamilan rutin dan konsultasi dengan tenaga kesehatan tetap diperlukan.',
  },
  {
    id: 'faq-4',
    category: 'Edukasi Kader',
    question: 'Bagaimana sikap terbaik kader saat menjelaskan topik ini kepada ibu hamil?',
    answer:
      'Gunakan bahasa yang sederhana, ramah, dan empatik. Fokus pada langkah positif menjaga kesehatan ibu dan janin, serta hindari kalimat yang menyalahkan atau menakut-nakuti.',
  },
  {
    id: 'faq-5',
    category: 'Penggunaan Website',
    question: 'Apakah hasil kuis pada website ini disimpan ke server?',
    answer:
      'Tidak. Seluruh perhitungan skor kuis dilakukan secara langsung pada perangkat Anda dan tidak ada data pribadi yang disimpan atau dikirim ke server.',
  },
];
