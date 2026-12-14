import type { Dictionary } from "./types";

export const dictionaryID: Dictionary = {
  navbar: {
    brand: "Portofolio",
    items: [
      { label: "Tentang", href: "#intro" },
      { label: "Karya", href: "#works" },
      { label: "Prestasi", href: "#achievements" },
      { label: "Pengalaman", href: "#experience" },
      { label: "Kontak", href: "#contact" },
    ],
  },
  hero: {
    sectionBadge: "Bagian [01]",
    greeting: "Halo!",
  },
  intro: {
    sectionTag: "Bagian [02]",
    figureTag: "[ Fig. 01 ]",
    portraitLabel: "Potret",
    headline:
      "Mobile & Frontend Developer yang berfokus pada implementasi fitur, integrasi API, dan arsitektur aplikasi yang terstruktur.",
    paragraphs: [
      "Saya **Muhammad Haqil Abdillah**, mahasiswa Teknik Informatika Universitas Kuningan yang berfokus pada **Mobile Development** serta **Frontend Development** untuk implementasi fitur dan integrasi API. Saya membangun aplikasi mobile yang fungsional dan terhubung penuh dengan layanan backend menggunakan Flutter, Dart, Kotlin, React, Next.js, dan TypeScript.",
      "Selain pengembangan fitur aplikasi dan integrasi API, saya juga memiliki potensi di bidang **Internet of Things (IoT)** serta aktif dalam organisasi kampus dan komunitas guna mengasah kepemimpinan dan kolaborasi tim. Dengan pendekatan yang adaptif dan fokus pada penyelesaian masalah (*problem solving*), saya terus mendalami praktik rekayasa perangkat lunak modern dalam berbagai proyek pengembangan.",
      "Bagi saya, kualitas aplikasi bertumpu pada logika fitur yang rapi, alur data yang konsisten, dan pengalaman pengguna yang mulus. Setiap baris kode disusun terencana untuk menerjemahkan kebutuhan sistem yang kompleks menjadi aplikasi yang andal, efisien, dan bernilai guna.",
    ],
    institution: "UNIVERSITAS KUNINGAN",
    major: "TEKNIK INFORMATIKA",
    downloadCv: "Unduh CV",
  },
  skills: {
    sectionTag: "Bagian [03]",
    title: "Keahlian Teknis",
  },
  works: {
    sectionTag: "Bagian [04]",
    title: "Karya Pilihan",
    viewMore: "Lihat Lebih Banyak",
    viewLess: "Tampilkan Lebih Sedikit",
    items: [
      {
        id: "jejak-karya",
        title: "Jejak Karya",
        category: "Mobile Application",
        description:
          "Aplikasi mobile eksplorasi dan katalogisasi karya seni rupa serta artefak bersejarah berbasis kurasi terpadu. Menghadirkan pengalaman penjelajahan galeri digital yang imersif melalui kategorisasi medium, arsip detail informasi karya, serta antarmuka visual yang tenang dan intuitif guna memudahkan apresiasi seni bagi publik.",
      },
      {
        id: "informatika-umc",
        title: "Profil Program Studi Teknik Informatika UMC",
        category: "Web Platform",
        description:
          "Perancangan dan pengembangan website profil institusi Program Studi Teknik Informatika Universitas Muhammadiyah Cirebon. Menghadirkan identitas visual modern, integrasi informasi kurikulum akademik, fasilitas peminatan, serta alur pendaftaran mahasiswa yang responsif lintas perangkat.",
      },
      {
        id: "lensa-cerdas",
        title: "Lensa Cerdas",
        category: "Mobile Application",
        description:
          "Aplikasi mobile pemindaian dan peringkas dokumen cerdas berbasis kecerdasan buatan (Vision AI). Memadukan pemindaian optik dokumen fisik dengan konversi teks presisi, pengekstraksian poin-poin utama secara instan, serta manajemen arsip aktivitas penelusuran dokumen.",
      },
      {
        id: "sipas-windusengkahan",
        title: "SIPAS Desa Windusengkahan",
        category: "E-Government",
        description:
          "Sistem Informasi Pelayanan Administrasi Surat berbasis web untuk warga Balai Desa Windusengkahan. Menghadirkan alur pengajuan surat online yang transparan, otomasi pembuatan draf persuratan, serta efisiensi tata kelola arsip kependudukan desa secara terpusat.",
      },
      {
        id: "kasep",
        title: "KASEP — Kontrol Anak Sehat dan Edukasi Posyandu",
        category: "Healthcare Platform",
        description:
          "Platform pemantauan tumbuh kembang balita dan layanan posyandu digital berbasis web. Mengintegrasikan pencatatan parameter gizi anak, kalkulasi kurva pertumbuhan standar kesehatan, analisis pencegahan stunting, serta pusat edukasi interaktif bagi orang tua.",
      },
      {
        id: "cv-generator",
        title: "CV Generator",
        category: "Web Application",
        description:
          "Aplikasi berbasis web untuk pembuatan Curriculum Vitae (CV) terstandarisasi secara otomatis dalam hitungan menit. Dilengkapi formulir input data terstruktur, kalkulasi tata letak dokumen, serta integrasi pustaka TCPDF guna menghasilkan berkas PDF yang presisi, rapi, dan siap digunakan.",
      },
    ],
  },
  achievements: {
    sectionTag: "Bagian [05]",
    title: "Prestasi & Penghargaan",
    zoomLabel: "Perbesar",
    modalDocTag: "Dokumentasi Prestasi",
    modalClose: "Tutup",
    items: [
      {
        id: "achievement-01",
        year: "2026",
        title: "Juara 1 Lomba Web Design Tingkat Nasional",
        category: "Tingkat Nasional",
        organizer: "Universitas Muhammadiyah Cirebon",
        description:
          "Meraih Juara 1 dalam kompetisi Lomba Web Design Tingkat Nasional pada perhelatan Dies Natalis HIMASANTIKA Universitas Muhammadiyah Cirebon. Proyek ini memadukan estetika tipografi editorial yang presisi, sistem desain modular, dan arsitektur frontend modern yang responsif di berbagai perangkat. Fokus utama mencakup hierarki informasi yang intuitif, optimasi performa rendering antarmuka, serta kepatuhan standar aksesibilitas web guna menghadirkan pengalaman pengguna (UX) yang mulus, dinamis, dan bernilai guna tinggi.",
      },
      {
        id: "achievement-02",
        year: "2026",
        title: "Juara 2 Lomba PKM-PM Olimpiade Mahasiswa",
        category: "Tingkat Universitas",
        organizer: "Universitas Kuningan",
        description:
          "Meraih Juara 2 dalam ajang Olimpiade Intelektual Mahasiswa bidang Program Kreativitas Mahasiswa Pengabdian kepada Masyarakat (PKM-PM) di Universitas Kuningan. Mengembangkan inovasi sistem IoT Smart Komposter guna mengatasi problematika pencemaran limbah eceng gondok. Mengintegrasikan telemetri sensorik mikrokontroler untuk pemantauan suhu, kelembapan, dan gas dekomposisi secara real-time, mentransformasikan limbah gulma air menjadi pupuk organik bernilai ekonomis guna mendorong pemberdayaan warga setempat.",
      },
    ],
  },
  scholarships: {
    sectionTag: "Bagian [06]",
    title: "Beasiswa & Program",
    items: [
      {
        id: "scholarship-bi",
        year: "2026",
        title: "Penerima Beasiswa Bank Indonesia",
        category: "Beasiswa",
        organizer: "Bank Indonesia",
        description:
          "Terpilih sebagai penerima Beasiswa Bank Indonesia bagi mahasiswa berprestasi sekaligus anggota aktif Generasi Baru Indonesia (GenBI) Cirebon Komisariat Universitas Kuningan.",
      },
      {
        id: "scholarship-dbs",
        year: "2026",
        title:
          "Penerima Beasiswa Progresif Alur AI Engineer — Coding Camp 2026 powered by DBS Foundation",
        category: "Beasiswa",
        organizer: "DBS Foundation & Dicoding Indonesia",
        description:
          "Terpilih sebagai penerima beasiswa progresif pada alur AI Engineer dalam program pelatihan intensif Coding Camp 2026 powered by DBS Foundation yang berfokus pada pengembangan kecerdasan buatan dan rekayasa perangkat lunak modern.",
      },
    ],
  },
  certifications: {
    sectionTag: "Bagian [07]",
    title: "Sertifikasi & Lisensi",
    showMore: "Lihat Lebih Banyak ({count} Sertifikat)",
    showLess: "Tampilkan Lebih Sedikit",
    viewCertificate: "Lihat sertifikat",
    prevCertificate: "Sertifikat sebelumnya",
    nextCertificate: "Sertifikat berikutnya",
    closeModal: "Tutup tampilan sertifikat",
    items: [
      {
        id: "cert-juara1-web",
        title: "Juara 1 Lomba Web Design Tingkat Nasional",
        issuer: "Universitas Muhammadiyah Cirebon",
        date: "Sep 2026",
      },
      {
        id: "cert-juara2-pkm",
        title: "Juara 2 Lomba PKM-PM Olimpiade Mahasiswa",
        issuer: "Universitas Kuningan",
        date: "Jun 2026",
      },
      {
        id: "cert-aws-ai-academy",
        title: "AWS AI Academy 2026 (Level Dasar & Pemula)",
        issuer: "AWS & Dicoding Indonesia",
        date: "Sep 2026",
      },
      {
        id: "cert-genai-azure",
        title: "Membangun Aplikasi Gen AI dengan Microsoft Azure",
        issuer: "Dicoding Indonesia",
        date: "Agu 2026",
      },
      {
        id: "cert-ds-fabric",
        title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
        issuer: "Dicoding Indonesia",
        date: "Agu 2026",
      },
      {
        id: "cert-sdd-kiro",
        title: "Spec-Driven Development dengan Kiro",
        issuer: "Dicoding Indonesia",
        date: "Agu 2026",
      },
      {
        id: "cert-ignite-2026",
        title: "Panitia IoT Generation Initiative & Tech Exhibition (IGNITE)",
        issuer: "Universitas Kuningan",
        date: "Agu 2026",
      },
      {
        id: "cert-pm-cihirup-2026",
        title: "Panitia Pengabdian Masyarakat (Desa Cihirup)",
        issuer: "Universitas Kuningan",
        date: "Jul 2026",
      },
      {
        id: "cert-ekraf-bootcamp",
        title: "Productivity with AI Bootcamp — Badan Ekraf Digital Talent 2026",
        issuer: "Badan Ekonomi Kreatif RI & Dicoding",
        date: "Mei 2026",
      },
      {
        id: "cert-ekraf-partisipasi",
        title: "Badan Ekraf Digital Talent 2026 — Program Pelatihan",
        issuer: "Badan Ekonomi Kreatif RI & Dicoding",
        date: "Mei 2026",
      },
      {
        id: "cert-dart",
        title: "Memulai Pemrograman dengan Dart",
        issuer: "Dicoding Indonesia",
        date: "Apr 2026",
      },
      {
        id: "cert-mobile-dev",
        title: "Belajar Dasar Pengembangan Aplikasi Mobile",
        issuer: "Dicoding Indonesia",
        date: "Apr 2026",
      },
      {
        id: "cert-ml-pemula",
        title: "Belajar Machine Learning untuk Pemula",
        issuer: "Dicoding Indonesia",
        date: "Mar 2026",
      },
      {
        id: "cert-python",
        title: "Memulai Pemrograman dengan Python",
        issuer: "Dicoding Indonesia",
        date: "Jan 2026",
      },
      {
        id: "cert-financial",
        title: "Introduction to Financial Literacy",
        issuer: "Dicoding Indonesia",
        date: "Jan 2026",
      },
      {
        id: "cert-aws-genai",
        title: "Belajar Dasar Cloud dan Gen AI di AWS",
        issuer: "Dicoding Indonesia",
        date: "Jan 2026",
      },
      {
        id: "cert-ai",
        title: "Belajar Dasar AI",
        issuer: "Dicoding Indonesia",
        date: "Jan 2026",
      },
      {
        id: "cert-technoversary-2025",
        title: "Panitia Techno Versary 2025",
        issuer: "Universitas Kuningan",
        date: "Des 2025",
      },
      {
        id: "cert-pemateri-pbk-2025",
        title: "Pemateri Workshop & Seminar Teknologi Digital Future Tech",
        issuer: "Paguyuban Barudak Komputer (PBK)",
        date: "Nov 2025",
      },
      {
        id: "cert-mentor-connect-code",
        title: "Mentor Connect & Code 2025",
        issuer: "Universitas Kuningan",
        date: "Okt 2025",
      },
      {
        id: "cert-panitia-connect-code",
        title: "Panitia Connect & Code 2025",
        issuer: "Universitas Kuningan",
        date: "Okt 2025",
      },
      {
        id: "cert-pkkmb-2025",
        title: "Panitia PKKMB Fakultas Ilmu Komputer 2025",
        issuer: "Universitas Kuningan",
        date: "Sep 2025",
      },
      {
        id: "cert-pm-ciputat-2025",
        title: "Panitia Pengabdian Masyarakat (Desa Ciputat)",
        issuer: "Universitas Kuningan",
        date: "Jun 2025",
      },
    ],
  },
  experience: {
    sectionTag: "Bagian [08]",
    title: "Pengalaman",
    items: [
      {
        id: "exp-safrenz",
        company: "PT Karya Inovasi Hantara (Safrenz)",
        role: "Mobile & Frontend Developer — Magang",
        period: "2026 — Sekarang",
        mode: "Remote",
        highlights: [
          "Implementasi fitur aplikasi mobile dan alur frontend.",
          "Integrasi REST API serta pengelolaan state dan alur data.",
          "Kolaborasi remote untuk pengujian fitur dan perbaikan bug.",
        ],
      },
    ],
  },
  organizations: {
    sectionTag: "Bagian [09]",
    title: "Pengalaman Organisasi",
    items: [
      {
        id: "org-hima-ti",
        name: "Himpunan Mahasiswa Teknik Informatika (HIMA TI)",
        roles: [
          {
            id: "hima-keorganisasian-2025",
            role: "Divisi Keorganisasian — Anggota",
            period: "Periode 2025",
            items: [
              {
                id: "hima-1",
                title: "Ketua Pelaksana Program Kerja Wengi Sabanda Sariksa",
                meta: "Cijoho, April 2025",
              },
              {
                id: "hima-2",
                title: "Koordinator Seksi Humas Malam Bina Iman dan Takwa",
                meta: "Mushola FKOM Universitas Kuningan, Juni 2025",
              },
              {
                id: "hima-3",
                title: "Pengabdian Masyarakat - Moderator Seminar Pengelolaan Sampah",
                meta: "Ciputat, Mei 2025",
              },
              {
                id: "hima-4",
                title: "Mentor Peserta PKKMB FKOM Universitas Kuningan",
                meta: "FKOM Universitas Kuningan, September 2025",
              },
              {
                id: "hima-5",
                title:
                  "Mentor Peserta Connect and Code - Kaderisasi Mahasiswa baru Program Studi",
                meta: "Lempong Balong, September - Oktober 2025",
              },
              {
                id: "hima-6",
                title:
                  "Pameran Virtual Reality dan Robotika PKKMB Universitas Kuningan",
                meta: "Sekretariat Ekraf, Juni 2025",
              },
              {
                id: "hima-7",
                title:
                  "Pameran Virtual Reality di DKVest FKOM Universitas Kuningan",
                meta: "FKOM Universitas Kuningan, Oktober 2025",
              },
              {
                id: "hima-8",
                title: "Panitia Techno Versary",
                meta: "FKOM, SC Universitas Kuningan, November - Desember 2025",
              },
            ],
          },
          {
            id: "hima-bph-2026",
            role: "Badan Pengurus Harian — Sekretaris Umum II",
            period: "Periode 2026",
          },
          {
            id: "hima-ppk-2026",
            role: "Ketua PPK Ormawa HIMA TI",
            period: "Periode 2026",
          },
        ],
      },
      {
        id: "org-pbk",
        name: "Paguyuban Barudak Komputer (PBK)",
        roles: [
          {
            id: "pbk-eksternal-2025",
            role: "Divisi Hubungan Eksternal — Anggota",
            period: "Periode 2025",
            items: [
              {
                id: "pbk-1",
                title:
                  "Ketua Pelaksana Seminar Blockchain dan Fundamental Pemrograman",
                meta: "Aula FKOM Universitas Kuningan, Februari 2025",
              },
              {
                id: "pbk-2",
                title: "Pemateri Workshop Internet of Things dan Robotika",
                meta: "Lab RPL FKOM Universitas Kuningan, November 2025",
              },
              {
                id: "pbk-3",
                title:
                  "Pemateri Virtual Reality dan Robotika Perkemahan Wirakarya Kuningan",
                meta: "Subang, Desember 2025",
              },
            ],
          },
          {
            id: "pbk-akademis-2026",
            role: "Divisi Akademis — Anggota",
            period: "Periode 2026",
          },
        ],
      },
      {
        id: "org-genbi",
        name: "Generasi Baru Indonesia (GenBI) Cirebon Komisariat Universitas Kuningan",
        roles: [
          {
            id: "genbi-pubsos-2026",
            role: "Divisi Publikasi dan Sosialisasi — Anggota",
            period: "Periode 2026",
          },
        ],
      },
    ],
  },
  contact: {
    sectionTag: "Bagian [10]",
    inquiriesTag: "Inquiries & Collaboration",
    heading: "Mari Terhubung & Membangun Solusi Digital Bersama.",
    availabilityTag: "Ketersediaan Kolaborasi",
    availabilityDesc:
      "Terbuka untuk kolaborasi pengembangan aplikasi mobile, implementasi fitur frontend dan integrasi API, proyek pendukung berbasis IoT, serta peluang magang dan riset teknologi.",
    emailTag: "Kirim Surel Langsung",
    copyEmail: "Salin Email",
    copiedEmail: "Tersalin ✓",
    channels: {
      repoLabel: "Repositori",
      repoName: "GitHub",
      linkedinLabel: "Jejaring Profesional",
      linkedinName: "LinkedIn",
      instaLabel: "Dokumentasi Visual",
      instaName: "Instagram",
      locationLabel: "Domisili & Basis",
      locationName: "Kuningan, Jawa Barat",
      locationTimezone: "Indonesia · GMT+7",
    },
  },
};
