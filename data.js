
/* ---------- Perkenalan ---------- */
const PROFILE = {
  name: "Muhammad Akhtar Rayyan Surya",                 
  initials: "⬆️",                    
  role: "Mahasiswa Teknik Informatika, UIN Sunan Gunung Djati Bandung, Lulusan SMAN 1 Kota Sukabumi",
  tagline:
    "Saya tertarik pada dunia data analyst dan business analyst. Sejak SMA saya sudah mengerjakan project analisis data dan membangun website full stack dan berkolaborasi menggunakan AI untuk mengefektifkan tugas",
  photo: "assets/foto_profil.png"           
};

/* ---------- Karya ---------- */
// Tambah atau hapus blok { ... } sesuai jumlah karya kamu.
const PROJECTS = [
  {
    title: "Dashboard Analisis Data",
    description:
      "Analisis dataset GDP setiap Negara dari Kaggle yang bertujuan untuk divisualisasikan menjadi dashboard interaktif untuk membantu membaca pola dan mengambil keputusan.",
    tags: ["Data Analysis", "Kaggle", "Looker Studio"],
    image: "assets/data_analis.png",     
    link: "https://lnkd.in/p/g9vQ-Mfk",
    linkLabel: "Lihat project"
  },
  {
    title: "Website Full Stack",
    description:
      "Website full stack yang di peruntukan untuk UMKM dengan mengintegrasikan front end react dan supabse sebagai database dan python sebagai backend",
    tags: ["Full Stack", "Web Devopment", "React", "SupaBase", "Python"],
    image: "assets/website.png",
    link: "https://rayna-react-project.vercel.app",
    linkLabel: "Lihat project"
  }
];

/* ---------- Sertifikasi ---------- */
const CERTIFICATES = [
  {
    title: "Gemini for Student",
    issuer: "Google",
    year: "2026",
    image: "assets/sertifikat_gemini.png", 
    link: ""                          
  },
  {
    title: "Pelatihan AI By Telkom",
    issuer: "Telkom Indonesia",
    year: "2026",
    image: "assets/telkom_sertifikat.png",
    link: ""
  },
  {
    title: "Data Analyst Certified",
    issuer: "RevoU Foundation",
    year: "2024",
    image: "assets/data_analis_revou.png",
    link: ""
  }
];

/* ---------- Service ---------- */
const SERVICES = [
  {
    title: "Analisis data",
    description: "Membersihkan, mengolah, dan membaca data untuk menjadikan bahan pengambilan keputusan yang lebih matang"
  },
  {
    title: "Visualisasi data dalam bentuk dashboard",
    description: "Mengolah data yang sudah di bersihkan dan menyanjikan dalam bentuk dashboard grafik agar lebih mudah dipahami oleh banyak orang"
  },
  {
    title: "Pembuatan website",
    description: "Membuat website full stack berdasarkan kebutuhan dan menyelesaikan masalah bisnis real"
  }
];

/* ---------- Skills (tampil sebagai tag) ---------- */
const SKILLS = [
  { group: "Data Analyst", items: ["Excel", "SQL", "Python", "Looker Studio", "Power BI", "Prompt Engineering"] },
  { group: "Web Development", items: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "SupaBase", "Python", "Prompt Engineering"] },
  { group: "Soft Skill's", items: ["Adaptive", "Efective Comunication", "Problem Solving", "Teamwork"] }
];

/* ---------- Kontak ---------- */
const CONTACTS = [
  { label: "GitHub",    icon: "github",    url: "https://github.com/akhtar-lab-io" },
  { label: "LinkedIn",  icon: "linkedin",  url: "https://www.linkedin.com/in/makhtarrayyan/" },
  { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/akhtrayyan21?gwpx=MXB5OGp4NHdvbXJpbQ==" }
];
