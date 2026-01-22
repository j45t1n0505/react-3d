import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  threejs,
  flowfit,
  java,
  joao_miguel,
  ricardo,
  hugoalves,
  heritage,
  forever,
  beamimg,
} from "../assets";
export const navLinks = [
  {
    id: "about",
    title: "Tentang",
  },
  {
    id: "work",
    title: "Pengalaman Kerja",
  },
  {
    id: "contact",
    title: "Kontak",
  },
];

const services = [
  {
    title: "Pengembang Web",
    icon: web,
  },
  {
    title: "Pengembang JavaScript, React",
    icon: mobile,
  },
  {
    title: "Pengembang Backend, Nodejs, Java",
    icon: backend,
  },
  {
    title: "Tersedia untuk Pekerjaan Magang/Freelance",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "Java",
    icon: java,
  },

  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "Pengembang Full-Stack",
    institution: "BeamWallet",
    icon: backend,
    iconBg: "#383E56",
    date: "Mar 2025 - Agu 2025",
    points: [
      "Pengembang tunggal yang memimpin migrasi situs web perusahaan dari WordPress ke tumpukan React.js modern dengan arsitektur kustom dan CMS terintegrasi.",
      "Menerapkan alur kerja CMS tanpa kepala (Strapi), komponen UI responsif, layanan email transaksional, dan alat analitik (Google Analytics, Meta Pixel), meningkatkan kinerja situs dan keterlibatan pengguna.",
      "Bekerja sama erat dengan tim pemasaran untuk meningkatkan jangkauan online merek, menghasilkan pertumbuhan yang terukur dalam akuisisi pengguna dan lalu lintas situs.",
    ],
    link: "https://beamwallet.com/",
  },
];

const testimonials = [
  {
    testimonial:
      "Pedro telah menjadi teman sejak kami masih tetangga, dan saya telah melihat dedikasi saya dari dekat. Dari proyek sampingan lama kami hingga pekerjaan acak, dia selalu selangkah lebih maju, menguasai teknologi tren sebelum orang lain. Etos kerjanya luar biasa.",
    name: "João Almeida",
    designation: "Pengembang Junior",
    company: "Code For All_",
    image: joao_miguel,
  },
  {
    testimonial:
      "Saya bekerja dengan Pedro pada aplikasi FlowFit, dan kami memenangkan Pencapaian Teknis Terbaik bersama. Dia menuangkan hatinya ke dalamnya - malam larut malam, pengujian tanpa henti - dan keterampilan saya membuat perbedaannya. Hadiah itu sangat layak.",
    name: "Hugo Alves",
    designation: "Pengembang Front End",
    company: "MC Sonae",
    image: hugoalves,
  },
  {
    testimonial:
      "Sebagai teman gym, saya telah melihat kerja keras Pedro secara langsung. Dia adalah pekerja keras dan alami dalam berhubungan dengan orang lain - kualitas yang bersinar dalam proyek pengembangan saya. Dia adalah yang nyata.",
    name: "Ricardo Cerqueira",
    designation: "Pengembang Full Stack",
    company: "Code For All_",
    image: ricardo,
  },
];

const projects = [
  {
    name: "FlowFit – Platform Manajemen Gym",
    description:
      "Platform untuk mengoptimalkan manajemen gym, menampilkan manajemen klien, dasbor interaktif, check-in Kode QR, dan laporan real-time. Dibangun dengan HTML, CSS, JavaScript, Java, Spring Boot, MySQL, dan AWS. Dianugerahi untuk pencapaian teknis yang mengesankan.",
    tags: [
      { name: "Java", color: "green-text-gradient" },
      { name: "Spring Boot", color: "green-text-gradient" },
      { name: "MySQL", color: "green-text-gradient" },
      { name: "AWS", color: "orange-text-gradient" },
      { name: "Javascript", color: "blue-text-gradient" },
      { name: "Node.js", color: "blue-text-gradient" },
    ],
    image: flowfit,
    source_code_link: "https://github.com/AimTheSun/flowfit-webapp",
    live_demo_link: "http://client-flowfit.s3-website-us-east-1.amazonaws.com/",
  },
  {
    name: "BeamWallet – Migrasi Situs Web Perusahaan",
    description:
      "Memimpin migrasi lengkap BeamWallet dari tumpukan WordPress warisan ke aplikasi web berbasis React yang dapat dipertahankan dan berkinerja. Memiliki siklus hidup perangkat lunak lengkap: arsitektur, pengembangan frontend, integrasi dengan CMS tanpa kepala (Strapi), email transaksional, dan analitik (Google Analytics, Meta Pixel). Membangun kembali desain asli sambil meningkatkan responsivitas dan kinerja. Mengoptimalkan SEO dan analitik untuk meningkatkan visibilitas online dan meningkatkan lalu lintas web.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Strapi", color: "green-text-gradient" },
      { name: "Google Analytics", color: "orange-text-gradient" },
      { name: "Meta Pixel", color: "pink-text-gradient" },
    ],
    image: beamimg,
    live_demo_link: "https://beamwallet.com/",
  },
  {
    name: "Forever E-commerce",
    description:
      "Mengembangkan platform e-commerce menggunakan tumpukan MERN (MongoDB, Express.js, React, Node.js) dan Stripe untuk pembayaran. Fitur mencakup penyaringan produk, manajemen keranjang, checkout aman, dan dasbor admin untuk mengelola produk dan pesanan.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "MongoDB", color: "green-text-gradient" },
      { name: "Express.js", color: "green-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "Stripe", color: "pink-text-gradient" },
    ],
    image: forever,
    source_code_link: "https://github.com/AimTheSun/ecommerce-forever",
    live_demo_link: "https://forever-frontend-ochre-rho.vercel.app/",
  },
  {
    name: "Heritage – Halaman Pendaratan",
    description:
      "Halaman pendaratan modern yang dibangun dengan React dan Vite, menggunakan pustaka modern untuk tata letak, kartu, dan tipografi. Desain bersih dan responsif yang cocok untuk startup atau showcase merek pribadi.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Vite", color: "green-text-gradient" },
      { name: "TailwindCSS", color: "pink-text-gradient" },
    ],
    image: heritage,
    source_code_link: "https://github.com/your-repo/heritage", // You can update this
    live_demo_link: "https://heritage-swart.vercel.app",
  },
];
export { services, technologies, experiences, testimonials, projects };
