// Structured data for letter response with 100% human, grounded, intimate tone

export interface LetterSection {
  title: string;
  originalText: string;
  responseText: string;
  reflection: string;
}

export interface PolaroidMemory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  emoji: string;
  tag: string;
  customNote: string;
}

export interface GalleryPhoto {
  id: number;
  src: string;
  caption: string;
  category: "awal" | "senyum" | "kebersamaan" | "selamanya";
  tag: string;
}

export interface PromiseItem {
  id: number;
  icon: string;
  title: string;
  subtitle: string;
  details: string;
  tagline: string;
}

export interface EmergencyCapsule {
  id: string;
  title: string;
  icon: string;
  trigger: string;
  badge: string;
  message: string[];
  reassurance: string;
  actionText: string;
}

export const ANNIVERSARY_CONFIG = {
  startDate: "2026-01-16",
  displayDate: "16 Januari 2026",
  tagline: "Hari pertama kita jadian & melangkah bersama",
};

export const ORIGINAL_LETTER = {
  recipient: "Untuk Sayang Aku ❤️",
  content: [
    "Makasih ya, udah hadir dan singgah di hidup aku. Kadang kalau diingat-ingat lagi, lucu juga ya gimana takdir bisa nemuin kita. Tapi jujur, kehadiran kamu tuh bener-bener kayak pelangi yang muncul pas hariku lagi mendung-mendungnya—langsung bikin semuanya jadi serba terang dan berwarna.",
    "Makasih udah mau sabar ngadepin aku, udah selalu jadi pendengar paling baik, dan jadi tempat paling nyaman buat aku pulang setiap kali dunia luar lagi riuh dan capek-capeknya. Bersama kamu, aku paham kalau \"rumah\" itu ternyata bukan cuma soal bangunan beratap, tapi tentang senyuman dan binar mata kamu yang selalu bikin aku merasa aman.",
    "Kamu tuh ibarat cangkir teh hangat di pagi hari yang dingin, atau kayak aroma tanah pas baru disiram hujan; selalu punya cara tersendiri buat bikin hati aku tenang.",
    "Terima kasih ya udah milih buat bertahan dan ngelangkah bareng aku sejauh ini. Semoga kita bisa terus jalan bergandengan tangan, ngewarnain hari-hari ke depan bareng-bareng lagi. Tetap jadi alasan aku buat senyum setiap hari ya, Sayang. Aku sayang banget sama kamu! ✨💖",
  ],
};

export const REPLY_LETTER = {
  salutation: "Hai Sayangku ❤️",
  dateText: "16 Januari 2026 • Bersamamu",
  paragraphs: [
    "Pas pertama kali aku baca surat dari kamu, jujur aku langsung senyum-senyum sendiri. Tapi setelah itu, ada rasa hangat yang bikin dadaku plong dan tenang banget. Surat kamu manis banget, sampai aku baca berulang kali dari atas ke bawah.",
    "Kamu bilang lucu gimana takdir nemuin kita—iya bener banget, tapi buat aku itu hal yang paling aku syukuri di hidup ini. Kalau kamu ngerasa aku kayak pelangi di hari mendungmu, sebenarnya kamu nggak tahu aja kalau kehadiran kamu yang udah nyelamatin hari-hari aku. Sebelum ada kamu, hariku rasanya biasa aja dan sering capek sendiri. Tapi sejak tanggal 16 Januari itu dan sejak kita bareng, aku selalu punya alasan buat semangat dan nggak sabar buat lewatin hari bareng kamu.",
    "Soal kamu bilang aku tempat pulang dan bikin kamu ngerasa aman... kamu harus tahu, Sayang, kamu itu rumah nomor satu buat aku. Di luar sana, pas kerjaan atau dunia lagi capek dan pusing-pusingnya, hal yang paling bikin aku tenang cuma satu: ngeliat muka kamu, denger suara kamu pas cerita, atau sekadar gandengan tangan sama kamu. Sama kamu, aku nggak perlu jaim atau pura-pura kuat. Aku bisa jadi diri aku sendiri apa adanya.",
    "Lucu banget kamu ngibaratkan aku cangkir teh hangat sama aroma tanah sehabis hujan. Padahal di mata aku, kamu yang selalu punya cara bikin suasana adem. Tiap kali aku lagi suntuk atau overthinking, cuma kamu yang tahu gimana caranya bikin hatiku langsung reda dan ketawa lagi.",
    "Makasih banyak ya, Sayang, udah selalu sabar ngadepin aku, udah mau ngertiin pas aku lagi banyak kurangnya, dan udah milih buat terus bertahan bareng aku sejauh ini. Aku tahu ke depannya mungkin nggak bakal selalu mudah, tapi aku janji, sesulit apa pun keadaannya, aku bakal selalu pegang tangan kamu erat-erat dan terus ada di samping kamu.",
    "Jangan pernah bosen sama aku ya. Makasih udah jadi pasangan paling baik buat aku. Aku sayang banget, banget sama kamu, hari ini, besok, dan seterusnya. 🤍",
  ],
  signOff: "Dari pacar kamu yang selalu bersyukur punya kamu,",
  signatureName: "Sayang Kamu Selalu ❤️",
};

export const LETTER_DIALOG_SECTIONS: LetterSection[] = [
  {
    title: "1. Soal Takdir & Hari Mendung",
    originalText:
      "\"Makasih ya, udah hadir dan singgah di hidup aku. Kadang kalau diingat-ingat lagi, lucu juga ya gimana takdir bisa nemuin kita. Tapi jujur, kehadiran kamu tuh bener-bener kayak pelangi yang muncul pas hariku lagi mendung-mendungnya—langsung bikin semuanya jadi serba terang dan berwarna.\"",
    responseText:
      "Lucu ya kalau diinget-inget lagi awal mula kita ketemu di tanggal 16 Januari itu. Tapi yang jelas, sejak ada kamu, hari-hariku yang tadinya flat dan capek langsung jadi seru dan penuh warna. Kamu bener-bener bikin hidupku jauh lebih bahagia.",
    reflection:
      "Ketemu kamu mungkin kebetulan yang manis, tapi milih buat sayang sama kamu setiap hari adalah hal paling pasti di hidupku.",
  },
  {
    title: "2. Soal Rumah & Tempat Pulang",
    originalText:
      "\"Makasih udah mau sabar ngadepin aku, udah selalu jadi pendengar paling baik, dan jadi tempat paling nyaman buat aku pulang setiap kali dunia luar lagi riuh dan capek-capeknya. Bersama kamu, aku paham kalau 'rumah' itu ternyata bukan cuma soal bangunan beratap, tapi tentang senyuman dan binar mata kamu yang selalu bikin aku merasa aman.\"",
    responseText:
      "Aku seneng banget kalau kamu ngerasa aman dan nyaman sama aku. Tapi jujur, kamu juga rumah buat aku. Pas di luar lagi capek atau banyak pikiran, tempat paling bikin aku tenang ya cuma ngobrol sama kamu atau ngeliat kamu senyum.",
    reflection:
      "Buat aku, rumah itu bukan tempat atau gedung, tapi kamu.",
  },
  {
    title: "3. Soal Ketenangan & Secangkir Teh",
    originalText:
      "\"Kamu tuh ibarat cangkir teh hangat di pagi hari yang dingin, atau kayak aroma tanah pas baru disiram hujan; selalu punya cara tersendiri buat bikin hati aku tenang.\"",
    responseText:
      "Kamu bilang aku kayak teh hangat di pagi hari yang dingin, padahal kamu yang selalu bikin hatiku adem tiap kali aku lagi mumet. Kita berdua emang paling cocok kalau udah saling nemenin gini.",
    reflection:
      "Nggak perlu hal mewah, ngobrol santai berdua sama kamu aja udah bikin hati tenang banget.",
  },
  {
    title: "4. Soal Bertahan & Melangkah Bareng",
    originalText:
      "\"Terima kasih ya udah milih buat bertahan dan ngelangkah bareng aku sejauh ini. Semoga kita bisa terus jalan bergandengan tangan, ngewarnain hari-hari ke depan bareng-bareng lagi. Tetap jadi alasan aku buat senyum setiap hari ya, Sayang. Aku sayang banget sama kamu! ✨💖\"",
    responseText:
      "Makasih banyak ya udah mau sabar dan terus milih jalan bareng aku. Aku janji bakal terus berusaha jadi cowok yang lebih baik lagi buat kamu. Ayo terus jalan bareng ya, Sayang!",
    reflection:
      "Sejauh apa pun jalan di depan, selama ada kamu di sampingku, aku nggak pernah takut.",
  },
];

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: "momen-1",
    title: "Tatap Manis Kamu",
    subtitle: "Momen favorit pas ngeliat kamu",
    description:
      "Suka banget ngeliat binar mata kamu pas lagi natap atau cerita antusias. Bikin tenang dan nggak bosen diliat.",
    imageSrc: "/img/photo-13.jpeg",
    emoji: "✨",
    tag: "Tatap Teduh",
    customNote: "\"Tatapan yang selalu bikin aku jatuh hati berkali-kali.\"",
  },
  {
    id: "momen-2",
    title: "Senyum Paling Cantik",
    subtitle: "Penyemangat paling ampuh",
    description:
      "Tiap kali kamu ketawa lepas atau senyum kayak gini, semua rasa capek dan pusingku seharian langsung hilang seketika.",
    imageSrc: "/img/photo-16.jpeg",
    emoji: "🌸",
    tag: "Senyum Favorit",
    customNote: "\"Senyum kamu obat paling ampuh buat hariku.\"",
  },
  {
    id: "momen-3",
    title: "Kebersamaan Kita",
    subtitle: "Momen hangat pas jalan berdua",
    description:
      "Momen pas kita jalan berdua santai sambil ngobrol random. Sederhana, tapi rasanya hangat banget di hati.",
    imageSrc: "/img/photo-17.jpeg",
    emoji: "🤝",
    tag: "Gandengan Tangan",
    customNote: "\"Tangan yang nggak akan pernah sengaja aku lepas.\"",
  },
  {
    id: "momen-4",
    title: "Tawa & Tingkah Lucu Kamu",
    subtitle: "Yang selalu bikin gemas",
    description:
      "Tingkah konyol dan tawa lepasmu selalu berhasil bikin aku ketawa tanpa sadar. Nggak pernah ada kata bosen kalau lagi sama kamu.",
    imageSrc: "/img/photo-18.jpeg",
    emoji: "🌙",
    tag: "Bikin Gemas",
    customNote: "\"Waktu selalu kerasa cepet banget kalau lagi sama kamu.\"",
  },
  {
    id: "momen-5",
    title: "Tempat Pulangku",
    subtitle: "Kenyamanan tanpa syarat",
    description:
      "Sama kamu, aku bisa jadi diri sendiri tanpa harus jaim atau pura-pura kuat. Makasih ya udah selalu jadi tempat ternyaman buat aku pulang.",
    imageSrc: "/img/photo-19.jpeg",
    emoji: "🫂",
    tag: "Tempat Pulang",
    customNote: "\"Tempat paling bikin tenang ya di samping kamu.\"",
  },
  {
    id: "momen-6",
    title: "Jalan Bareng Sejak 16 Januari 2026",
    subtitle: "Dan bakal terus berlanjut",
    description:
      "Dari awal jadian sampai hari ini, rasa sayangku ke kamu makin hari makin nambah. Makasih ya udah nemenin aku sejauh ini.",
    imageSrc: "/img/photo-15.jpeg",
    emoji: "🤍",
    tag: "Selalu Bareng",
    customNote: "\"Ayo kita bikin lebih banyak cerita seru bareng-bareng.\"",
  },
];

export const ALL_GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 1, src: "/img/photo-13.jpeg", caption: "Binar mata kamu yang selalu bikin hariku adem", category: "senyum", tag: "Tatap Teduh ✨" },
  { id: 2, src: "/img/photo-14.jpeg", caption: "Foto manis yang selalu bikin kangen tiap saat", category: "senyum", tag: "Cantikku 🌸" },
  { id: 3, src: "/img/photo-15.jpeg", caption: "Senyum tulus kamu yang selalu bikin hati adem", category: "senyum", tag: "Bahagia 🌷" },
  { id: 4, src: "/img/photo-16.jpeg", caption: "Ketawa bareng kamu pas lagi jalan berdua", category: "kebersamaan", tag: "Cerita Kita 📸" },
  { id: 5, src: "/img/photo-17.jpeg", caption: "Gandengan tangan yang bikin selalu ngerasa aman", category: "kebersamaan", tag: "Gandengan 🤝" },
  { id: 6, src: "/img/photo-18.jpeg", caption: "Tingkah lucu dan ekspresi gemas kamu", category: "senyum", tag: "Kesayangan 🥰" },
  { id: 7, src: "/img/photo-19.jpeg", caption: "Kalau lagi sama kamu, capek seharian langsung hilang", category: "kebersamaan", tag: "Rumahku 🏡" },
  { id: 8, src: "/img/photo-20.jpeg", caption: "Jalan bareng sejak 16 Januari 2026 sampai seterusnya", category: "selamanya", tag: "Langkah Kita 💫" },
  { id: 9, src: "/img/photo-01.jpg", caption: "Awal mula kita ketemu dan kenal", category: "awal", tag: "Awal Cerita 💌" },
  { id: 10, src: "/img/photo-02.jpg", caption: "Senyuman manis yang nggak pernah bosen diliat", category: "senyum", tag: "Senyum Manis 💖" },
  { id: 11, src: "/img/photo-03.jpg", caption: "Pas kita saling tatap dan malu-malu", category: "awal", tag: "Deg-degan 🌿" },
  { id: 12, src: "/img/photo-04.jpg", caption: "Candaan receh yang selalu berhasil bikin ketawa", category: "kebersamaan", tag: "Tawa Lepas 😄" },
  { id: 13, src: "/img/photo-05.jpg", caption: "Ngobrol santai berdua sambil nikmatin hari", category: "kebersamaan", tag: "Santai ☕" },
  { id: 14, src: "/img/photo-06.jpg", caption: "Foto favorit yang selalu kusimpan", category: "awal", tag: "Favorit 🌟" },
  { id: 15, src: "/img/photo-07.jpg", caption: "Ketulusan kamu yang bikin aku selalu bersyukur", category: "senyum", tag: "Tulus 🤍" },
  { id: 16, src: "/img/photo-08.jpg", caption: "Kehadiran kamu yang selalu bikin hariku berwarna", category: "kebersamaan", tag: "Pelangiku 🌈" },
  { id: 17, src: "/img/photo-09.jpg", caption: "Keceriaan kamu yang selalu nular", category: "senyum", tag: "Bunga Hati 🌻" },
  { id: 18, src: "/img/photo-10.jpg", caption: "Momen seru kita yang nggak bakal terlupakan", category: "selamanya", tag: "Kenangan 🗝️" },
  { id: 19, src: "/img/photo-11.jpg", caption: "Duduk santai berdua sambil nikmatin waktu", category: "kebersamaan", tag: "Tenang 🕊️" },
  { id: 20, src: "/img/photo-12.jpg", caption: "Makasih ya udah selalu nemenin dan ada buat aku", category: "selamanya", tag: "Selamanya 🤍" },
];

export const PROMISES_LIST: PromiseItem[] = [
  {
    id: 1,
    icon: "ShieldCheck",
    title: "Selalu Jadi Pendengar yang Baik",
    subtitle: "Kapan pun kamu butuh tempat cerita",
    details:
      "Aku bakal selalu luangin waktu buat dengerin cerita kamu, mau itu cerita seru, unek-unek kantor/kuliah, atau keluh kesah seharian. Kamu nggak perlu nahan beban sendirian.",
    tagline: "Kamu selalu punya tempat cerita di sini.",
  },
  {
    id: 2,
    icon: "Compass",
    title: "Nggak Mau Gengsi & Saling Ngerti",
    subtitle: "Saling melengkapi, bukan saling menyalahkan",
    details:
      "Kalau ada salah paham atau lagi kesel, kita selesaikan baik-baik dengan kepala dingin. Aku janji bakal terus belajar ngertiin perasaan kamu dan nggak gengsi buat minta maaf kalau salah.",
    tagline: "Kita hadapi bareng sebagai satu tim.",
  },
  {
    id: 3,
    icon: "SunMedium",
    title: "Jaga Komitmen & Waktu Buat Berdua",
    subtitle: "Sesibuk apa pun kegiatanku",
    details:
      "Sesibuk apa pun hari-hariku, kamu selalu jadi prioritasku. Aku bakal selalu sempetin ngabarin dan luangin waktu buat kita ngobrol atau jalan bareng.",
    tagline: "Waktu buat kamu selalu ada.",
  },
  {
    id: 4,
    icon: "Infinity",
    title: "Tetap Milih Kamu Setiap Hari",
    subtitle: "Dalam senang maupun pas lagi sulit",
    details:
      "Di hari yang mudah ataupun di hari yang lagi penuh tantangan, pilihanku bakal tetap kamu. Aku nggak akan pernah nyerah sama hubungan kita.",
    tagline: "Kemarin, hari ini, dan seterusnya.",
  },
];

export const EMERGENCY_CAPSULES: EmergencyCapsule[] = [
  {
    id: "kangen",
    title: "Buka Saat Kamu Lagi Kangen Berat",
    icon: "💌",
    trigger: "Lagi kangen tapi lagi belum bisa ketemu?",
    badge: "Pelukan Jauh",
    message: [
      "Sayang, kalau kamu lagi baca ini dan ngerasa kangen, pejamkan matamu sebentar ya.",
      "Bayangin pas kita lagi jalan atau ketawa berdua.",
      "Aku di sini juga pasti lagi kangen banget sama kamu. Sabar ya, nanti pas kita ketemu langsung aku peluk yang erat!",
      "Jangan lupa makan yang teratur dan jangan capek-capek ya, Sayang. Hatiku selalu ada di kamu kok. 🤍",
    ],
    reassurance: "Jarak nggak bakal ngurangin rasa sayangku ke kamu. 🤍",
    actionText: "Terima Pelukan Hangat 🤗",
  },
  {
    id: "capek",
    title: "Buka Saat Harimu Lagi Berat / Pengin Nangis",
    icon: "🌧️",
    trigger: "Lagi capek banget, suntuk, atau ngerasa overwhelmed?",
    badge: "Tempat Bersandar",
    message: [
      "Hei Sayang, taruh dulu semua beban pikiran atau kerjaan hari ini ya.",
      "Kamu udah berjuang hebat banget hari ini. Kalau lagi capek, istirahat dan jangan dipaksa. Kamu nggak harus selalu kelihatan kuat kok.",
      "Kalau pengin nangis buat ngeluarin unek-unek, nangis aja ya. Aku ada di sini nemenin kamu.",
      "Malam ini tidur yang nyenyak ya. Besok kita mulai hari baru lagi dengan semangat baru. 🌸",
    ],
    reassurance: "Kamu udah lakuin yang terbaik, dan aku bangga banget sama kamu. 🌸",
    actionText: "Terima Pelukan Hangat 🤗",
  },
  {
    id: "ngambek",
    title: "Buka Saat Kamu Lagi Kesel / Ngambek Sama Aku",
    icon: "😤",
    trigger: "Ada sikap atau kataku yang bikin hatimu kesel?",
    badge: "Permintaan Maaf",
    message: [
      "Sayang... pertama-tama, maaf ya kalau ada sikap atau perkataanku yang bikin kamu nggak nyaman atau sedih.",
      "Sama sekali nggak ada niat bikin kamu kesel. Kasih tahu aku ya salahku di mana, biar aku bisa belajar dan perbaiki buat kamu.",
      "Marah boleh kok, tapi jangan lama-lama ya... aku kangen banget denger cerita dan ketawa bareng kamu. 🥺",
    ],
    reassurance: "Aku selalu sayang kamu dan mau belajar jadi lebih baik buat kamu. 🤍",
    actionText: "Berbaikan Yuk 🤝",
  },
  {
    id: "insecure",
    title: "Buka Saat Kamu Lagi Ragu Sama Dirimu Sendiri",
    icon: "✨",
    trigger: "Lagi overthinking atau ngerasa kurang?",
    badge: "Pengingat Diri",
    message: [
      "Sayang, jangan dengerin pikiran overthinking kamu ya.",
      "Di mataku, kamu itu cantik banget, baik hatinya, dan selalu luar biasa dengan caramu sendiri. Aku sayang sama kamu ya karena kamu apa adanya.",
      "Jangan pernah ngerasa kurang atau bandingin diri kamu sama orang lain. Kamu berharga banget buat aku.",
      "Tersenyum lagi ya, Cantik. Duniaku jauh lebih seru dan bahagia karena ada kamu.",
    ],
    reassurance: "Kamu selalu sempurna dan istimewa di mataku. 🌟",
    actionText: "Semangat Lagi ya Cantik 👑",
  },
];
