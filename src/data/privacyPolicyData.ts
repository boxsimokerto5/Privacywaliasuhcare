export type Language = 'id' | 'en';

export interface PolicyListItem {
  label?: string;
  code?: string;
  description: string;
}

export interface PolicySection {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  intro?: string;
  paragraphs?: string[];
  items?: PolicyListItem[];
}

export interface QuickFact {
  label: string;
  value: string;
  note: string;
}

export interface LocalizedPolicyContent {
  htmlTitle: string;
  nav: {
    summary: string;
    dataPermissions: string;
    deletion: string;
    contact: string;
    printButton: string;
  };
  languageLabel: string;
  meta: {
    lastUpdatedLabel: string;
    lastUpdated: string;
    audienceBadge: string;
    heroTitle: string;
    dropCapLetter: string;
    introRestPrefix: string;
    introPackageLabel: string;
    introRestSuffix: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    logoAlt: string;
    logoCaption: string;
  };
  quickFacts: QuickFact[];
  toc: {
    mobileLabel: string;
    articlesUnit: string;
    searchLabel: string;
    searchPlaceholder: string;
    mobileSearchPlaceholder: string;
    clearSearchAria: string;
    sectionListTitle: string;
    packageIdentityTitle: string;
    copyPackageButton: string;
    copiedPackageButton: string;
    emptyTitle: string;
    emptyHint: string;
    resetSearchButton: string;
  };
  sections: PolicySection[];
  contactUi: {
    emailHeading: string;
    copyEmailButton: string;
    copiedButton: string;
    phoneHeading: string;
    whatsappButton: string;
    copyPhoneButton: string;
    closingNote: string;
  };
  footer: {
    title: string;
    updatedPrefix: string;
    backToTop: string;
  };
}

export const PACKAGE_ID = 'com.waliasuhcare.gecckocreator';

export const DEVELOPER_CONTACT = {
  email: 'eccko.w4@gmail.com',
  phoneDisplay: '0857-5573-5676',
  phoneHref: 'tel:+6285755735676',
  whatsappHref: 'https://wa.me/6285755735676',
};

export const POLICY_CONTENT: Record<Language, LocalizedPolicyContent> = {
  id: {
    htmlTitle: 'Kebijakan Privasi — Waliasuh Care',
    nav: {
      summary: 'Ringkasan',
      dataPermissions: 'Data & Izin',
      deletion: 'Penghapusan',
      contact: 'Kontak',
      printButton: 'Cetak Kebijakan',
    },
    languageLabel: 'Bahasa',
    meta: {
      lastUpdatedLabel: 'Terakhir diperbarui: Desember 2026',
      lastUpdated: 'Desember 2026',
      audienceBadge: 'Pengguna Dewasa (18+)',
      heroTitle: 'Kebijakan Privasi — Waliasuh Care',
      dropCapLetter: 'K',
      introRestPrefix: 'ebijakan Privasi ini menjelaskan bagaimana aplikasi',
      introPackageLabel: 'ID Paket',
      introRestSuffix:
        'mengumpulkan, menggunakan, menyimpan, dan melindungi data pengguna saat Anda menggunakan aplikasi ini.',
      disclaimerTitle: 'Penafian (Disclaimer)',
      disclaimerBody:
        'Waliasuh Care adalah alat bantu dokumentasi operasional yang dikembangkan secara independen. Aplikasi ini bukan aplikasi resmi milik Kementerian Sosial Republik Indonesia maupun institusi Sekolah Rakyat.',
      logoAlt: 'Logo resmi aplikasi Waliasuh Care',
      logoCaption: 'Identitas resmi aplikasi mobile Waliasuh Care',
    },
    quickFacts: [
      {
        label: 'Target Pengguna',
        value: 'Dewasa (Usia 18+)',
        note: 'Admin Sekolah, Wali Asuh, Guru, & Orang Tua',
      },
      {
        label: 'Isolasi Lingkungan',
        value: 'Kode Sekolah (Tenant)',
        note: 'Data tidak dipublikasikan lintas sekolah',
      },
      {
        label: 'Transmisi Data',
        value: 'HTTPS Terenkripsi',
        note: 'Penyimpanan lokal & sinkronisasi server',
      },
      {
        label: 'Penghapusan Data',
        value: 'Mandiri & Maks. 7 Hari Kerja',
        note: 'Langsung di aplikasi atau melalui email resmi',
      },
    ],
    toc: {
      mobileLabel: 'Daftar Isi Kebijakan',
      articlesUnit: 'Pasal',
      searchLabel: 'Cari dalam kebijakan',
      searchPlaceholder: 'Kata kunci (mis. kamera, iklan)',
      mobileSearchPlaceholder:
        'Cari pasal atau topik (mis. kamera, tabungan, hapus akun)...',
      clearSearchAria: 'Hapus kata kunci',
      sectionListTitle: 'Daftar Pasal',
      packageIdentityTitle: 'Identitas Paket Aplikasi',
      copyPackageButton: 'Salin ID Paket',
      copiedPackageButton: 'ID Paket tersalin',
      emptyTitle: 'Tidak ada pasal yang cocok dengan',
      emptyHint:
        'Coba kata kunci lain seperti kesehatan, kamera, TopOn, tabungan, atau penghapusan akun.',
      resetSearchButton: 'Tampilkan Semua Pasal',
    },
    sections: [
      {
        id: 'target-pengguna',
        number: '01',
        shortTitle: 'Target Pengguna',
        title: 'Target Pengguna Aplikasi',
        paragraphs: [
          'Waliasuh Care ditujukan untuk pengguna dewasa (usia 18 tahun ke atas) yang berperan sebagai Administrator Sekolah, Wali Asuh, Guru Pembimbing, atau Orang Tua/Wali Murid. Aplikasi ini tidak ditujukan untuk digunakan secara langsung oleh anak-anak.',
        ],
      },
      {
        id: 'data-dikelola',
        number: '02',
        shortTitle: 'Data yang Dikelola',
        title: 'Data yang Dikelola dan Dikumpulkan',
        intro:
          'Aplikasi hanya memproses data yang diperlukan untuk mendukung dokumentasi pembinaan asrama dan portal komunikasi orang tua:',
        items: [
          {
            label: 'Data Akun & Pengelola',
            description:
              'Nama lengkap, nama pengguna (username), kata sandi terenkripsi, peran akun (Admin Sekolah, Wali Asuh, Guru, Orang Tua), nomor telepon (jika diisi), dan kode identitas sekolah (tenant).',
          },
          {
            label: 'Data Operasional Siswa (diinput oleh pengelola berwenang)',
            description:
              'Nama siswa, NIS/NIK, kelas, asrama, kontak darurat/orang tua, catatan layanan kesehatan dan rujukan faskes, pendataan ibadah/puasa/haid, jadwal kunjungan orang tua, catatan konseling, serta pencatatan tabungan titipan pribadi.',
          },
          {
            label: 'Foto & Dokumen Pilihan Pengguna',
            description:
              'Gambar atau dokumen (seperti PDF atau CSV) yang dipilih secara manual oleh pengguna melalui pemilih media/dokumen resmi sistem Android.',
          },
          {
            label: 'Data Teknis & Iklan (oleh SDK Pihak Ketiga)',
            description:
              'Advertising ID (AD_ID), informasi dasar perangkat (model dan versi sistem operasi), alamat IP koneksi jaringan, serta data interaksi iklan.',
          },
        ],
      },
      {
        id: 'tujuan-penggunaan',
        number: '03',
        shortTitle: 'Tujuan Penggunaan',
        title: 'Tujuan Penggunaan Data',
        intro: 'Data digunakan untuk:',
        items: [
          {
            description:
              'Menyediakan pencatatan kesehatan, ibadah, konseling, tabungan titipan, kunjungan orang tua, dan laporan administrasi asrama.',
          },
          {
            description:
              'Menyinkronkan data secara terisolasi di lingkungan sekolah masing-masing.',
          },
          {
            description:
              'Menampilkan informasi perkembangan siswa dan jadwal kunjungan di Portal Orang Tua sesuai izin akses dari pengelola.',
          },
          {
            description:
              'Mengirimkan notifikasi operasional dan memastikan aplikasi berjalan pada versi terbaru melalui Google Play.',
          },
          {
            description:
              'Menayangkan iklan melalui jaringan periklanan pihak ketiga agar aplikasi tetap dapat digunakan secara gratis.',
          },
        ],
      },
      {
        id: 'izin-perangkat',
        number: '04',
        shortTitle: 'Izin Perangkat',
        title: 'Izin Perangkat yang Digunakan',
        items: [
          {
            label: 'Internet & Status Jaringan',
            code: 'INTERNET, ACCESS_NETWORK_STATE',
            description:
              'Untuk sinkronisasi data server, pembaruan aplikasi, dan layanan iklan.',
          },
          {
            label: 'Kamera (Opsional)',
            code: 'CAMERA',
            description:
              'Hanya digunakan untuk memindai kode QR/Barcode pada kartu siswa secara lokal di perangkat saat absensi atau layanan.',
          },
          {
            label: 'Notifikasi & Getar',
            code: 'POST_NOTIFICATIONS, VIBRATE',
            description:
              'Untuk pengingat jadwal kunjungan, operan shift, dan info penting sekolah.',
          },
          {
            label: 'ID Iklan',
            code: 'AD_ID',
            description:
              'Digunakan oleh mitra jaringan iklan untuk penayangan dan pengukuran performa iklan.',
          },
        ],
      },
      {
        id: 'penyimpanan-keamanan',
        number: '05',
        shortTitle: 'Keamanan & Isolasi',
        title: 'Penyimpanan, Keamanan, dan Isolasi Data',
        items: [
          {
            description:
              'Data disimpan secara lokal di perangkat dan disinkronkan melalui koneksi terenkripsi HTTPS ke server yang terisolasi berdasarkan kode sekolah masing-masing.',
          },
          {
            description:
              'Catatan sensitif seperti tabungan titipan dan konseling dibatasi aksesnya sesuai peran pengguna dan tidak dipublikasikan lintas sekolah.',
          },
          {
            description:
              'Kami tidak pernah menjual, menyewakan, atau membagikan identitas siswa maupun catatan kesehatan kepada jaringan pengiklan atau pihak komersial mana pun.',
          },
        ],
      },
      {
        id: 'layanan-pihak-ketiga',
        number: '06',
        shortTitle: 'Layanan Pihak Ketiga',
        title: 'Layanan Pihak Ketiga',
        intro:
          'Aplikasi ini menggunakan layanan pihak ketiga dengan kebijakan privasi masing-masing:',
        items: [
          {
            label: 'Google Play Services & Firebase',
            description: 'App Check dan Google Play In-App Updates.',
          },
          {
            label: 'Layanan Iklan TopOn (AnyThink)',
            description:
              'Beserta mitra mediasi Meta Audience Network dan Liftoff Monetize (Vungle).',
          },
        ],
      },
      {
        id: 'penghapusan-akun',
        number: '07',
        shortTitle: 'Penghapusan Akun',
        title: 'Penghapusan Akun dan Data',
        intro: 'Pengguna dapat menghapus akun dan data kapan saja:',
        items: [
          {
            label: 'Penghapusan Mandiri oleh Wali Asuh',
            description:
              'Wali Asuh dapat menghapus akun pribadinya langsung melalui menu Profil -> Hapus Akun Saya di dalam aplikasi.',
          },
          {
            label: 'Penghapusan oleh Administrator Sekolah',
            description:
              'Administrator Sekolah dapat mengubah/menghapus data siswa dan akun pengelola, atau menghapus akun Admin beserta seluruh data sekolah secara permanen melalui Portal Admin -> Hapus Akun Admin & Data Sekolah Permanen.',
          },
          {
            label: 'Permintaan Penghapusan Manual',
            description:
              'Permintaan penghapusan data secara manual juga dapat diajukan melalui email kontak di bawah ini dan akan diproses maksimal dalam 7 hari kerja.',
          },
        ],
      },
      {
        id: 'perubahan-kebijakan',
        number: '08',
        shortTitle: 'Perubahan Kebijakan',
        title: 'Perubahan Kebijakan Privasi',
        paragraphs: [
          'Kebijakan Privasi ini dapat diperbarui sewaktu-waktu dan tanggal pembaruan terbaru akan dicantumkan di bagian atas halaman ini.',
        ],
      },
      {
        id: 'kontak-pengembang',
        number: '09',
        shortTitle: 'Kontak Pengembang',
        title: 'Kontak Pengembang',
        paragraphs: [
          'Terima kasih telah menggunakan aplikasi kami dan semoga bermanfaat.',
        ],
      },
    ],
    contactUi: {
      emailHeading: 'Email Resmi Pengembang',
      copyEmailButton: 'Salin Email',
      copiedButton: 'Disalin',
      phoneHeading: 'Telepon / WhatsApp',
      whatsappButton: 'Hubungi via WhatsApp',
      copyPhoneButton: 'Salin Nomor',
      closingNote:
        'Terima kasih telah menggunakan aplikasi kami dan semoga bermanfaat.',
    },
    footer: {
      title: 'Waliasuh Care · Dokumen Kebijakan Privasi Resmi',
      updatedPrefix: 'Diperbarui',
      backToTop: 'Kembali ke Atas',
    },
  },

  en: {
    htmlTitle: 'Privacy Policy — Waliasuh Care',
    nav: {
      summary: 'Overview',
      dataPermissions: 'Data & Permissions',
      deletion: 'Account Deletion',
      contact: 'Contact',
      printButton: 'Print Policy',
    },
    languageLabel: 'Language',
    meta: {
      lastUpdatedLabel: 'Last updated: December 2026',
      lastUpdated: 'December 2026',
      audienceBadge: 'Adult Users (18+)',
      heroTitle: 'Privacy Policy — Waliasuh Care',
      dropCapLetter: 'T',
      introRestPrefix: 'his Privacy Policy explains how the',
      introPackageLabel: 'Package ID',
      introRestSuffix:
        'application collects, uses, stores, and protects user data when you use this application.',
      disclaimerTitle: 'Disclaimer',
      disclaimerBody:
        'Waliasuh Care is an independently developed operational documentation tool. This application is not an official application of the Ministry of Social Affairs of the Republic of Indonesia or the Sekolah Rakyat institution.',
      logoAlt: 'Official Waliasuh Care application logo',
      logoCaption: 'Official mobile application identity of Waliasuh Care',
    },
    quickFacts: [
      {
        label: 'Target Audience',
        value: 'Adults (Ages 18+)',
        note: 'School Admins, Dormitory Guardians, Teachers, & Parents',
      },
      {
        label: 'Environment Isolation',
        value: 'School Code (Tenant)',
        note: 'Data is never shared or published across schools',
      },
      {
        label: 'Data Transmission',
        value: 'Encrypted HTTPS',
        note: 'Local storage & isolated server synchronization',
      },
      {
        label: 'Data Deletion',
        value: 'In-App & Up to 7 Business Days',
        note: 'Directly inside the app or via official email request',
      },
    ],
    toc: {
      mobileLabel: 'Policy Table of Contents',
      articlesUnit: 'Sections',
      searchLabel: 'Search within policy',
      searchPlaceholder: 'Keyword (e.g. camera, ads)',
      mobileSearchPlaceholder:
        'Search sections or topics (e.g. camera, savings, delete account)...',
      clearSearchAria: 'Clear keyword',
      sectionListTitle: 'Sections',
      packageIdentityTitle: 'Application Package ID',
      copyPackageButton: 'Copy Package ID',
      copiedPackageButton: 'Package ID copied',
      emptyTitle: 'No sections match',
      emptyHint:
        'Try another keyword such as health, camera, TopOn, savings, or account deletion.',
      resetSearchButton: 'Show All Sections',
    },
    sections: [
      {
        id: 'target-pengguna',
        number: '01',
        shortTitle: 'Target Audience',
        title: 'Target Application Users',
        paragraphs: [
          'Waliasuh Care is intended for adult users (aged 18 and older) serving as School Administrators, Dormitory Guardians (Wali Asuh), Supervising Teachers, or Parents/Legal Guardians. This application is not intended for direct use by children.',
        ],
      },
      {
        id: 'data-dikelola',
        number: '02',
        shortTitle: 'Data Collected',
        title: 'Data Managed and Collected',
        intro:
          'The application only processes data necessary to support dormitory guidance documentation and the parent communication portal:',
        items: [
          {
            label: 'Account & Administrator Data',
            description:
              'Full name, username, encrypted password, account role (School Admin, Dormitory Guardian, Teacher, Parent), phone number (if provided), and school identity code (tenant).',
          },
          {
            label: 'Student Operational Data (entered by authorized staff)',
            description:
              'Student name, student/national ID (NIS/NIK), grade/class, dormitory, emergency/parent contact, health service and clinic referral records, worship/fasting/menstruation logs, parent visit schedules, counseling notes, and personal entrusted savings records.',
          },
          {
            label: 'User-Selected Photos & Documents',
            description:
              'Images or documents (such as PDF or CSV files) manually selected by the user through the official Android system media/document picker.',
          },
          {
            label: 'Technical & Advertising Data (by Third-Party SDKs)',
            description:
              'Advertising ID (AD_ID), basic device information (device model and OS version), network connection IP address, and ad interaction data.',
          },
        ],
      },
      {
        id: 'tujuan-penggunaan',
        number: '03',
        shortTitle: 'Purpose of Use',
        title: 'Purpose of Data Usage',
        intro: 'Data is used to:',
        items: [
          {
            description:
              'Provide recording of health services, worship activities, counseling, entrusted savings, parent visits, and dormitory administrative reports.',
          },
          {
            description:
              'Synchronize data in an isolated manner within each school’s respective environment.',
          },
          {
            description:
              'Display student progress information and visit schedules in the Parent Portal according to access permissions granted by administrators.',
          },
          {
            description:
              'Deliver operational notifications and ensure the application runs on the latest version via Google Play.',
          },
          {
            description:
              'Serve advertisements through third-party advertising networks so the application remains free to use.',
          },
        ],
      },
      {
        id: 'izin-perangkat',
        number: '04',
        shortTitle: 'Device Permissions',
        title: 'Device Permissions Used',
        items: [
          {
            label: 'Internet & Network State',
            code: 'INTERNET, ACCESS_NETWORK_STATE',
            description:
              'Used for server data synchronization, application updates, and advertising services.',
          },
          {
            label: 'Camera (Optional)',
            code: 'CAMERA',
            description:
              'Used strictly to scan QR/Barcode codes on student cards locally on the device during attendance or service check-ins.',
          },
          {
            label: 'Notifications & Vibration',
            code: 'POST_NOTIFICATIONS, VIBRATE',
            description:
              'Used for visit schedule reminders, shift handover alerts, and important school announcements.',
          },
          {
            label: 'Advertising ID',
            code: 'AD_ID',
            description:
              'Used by advertising network partners for ad delivery and performance measurement.',
          },
        ],
      },
      {
        id: 'penyimpanan-keamanan',
        number: '05',
        shortTitle: 'Storage & Security',
        title: 'Data Storage, Security, and Isolation',
        items: [
          {
            description:
              'Data is stored locally on the device and synchronized over encrypted HTTPS connections to servers isolated by each school’s unique school code.',
          },
          {
            description:
              'Sensitive records such as entrusted savings and counseling notes are access-restricted by user role and are never published across schools.',
          },
          {
            description:
              'We never sell, rent, or share student identities or health records with advertising networks or any commercial third parties.',
          },
        ],
      },
      {
        id: 'layanan-pihak-ketiga',
        number: '06',
        shortTitle: 'Third-Party Services',
        title: 'Third-Party Services',
        intro:
          'This application uses third-party services governed by their respective privacy policies:',
        items: [
          {
            label: 'Google Play Services & Firebase',
            description: 'App Check and Google Play In-App Updates.',
          },
          {
            label: 'TopOn (AnyThink) Ad Services',
            description:
              'Along with mediation partners Meta Audience Network and Liftoff Monetize (Vungle).',
          },
        ],
      },
      {
        id: 'penghapusan-akun',
        number: '07',
        shortTitle: 'Account Deletion',
        title: 'Account and Data Deletion',
        intro: 'Users may delete their accounts and data at any time:',
        items: [
          {
            label: 'Self-Service Deletion by Dormitory Guardians',
            description:
              'Dormitory Guardians (Wali Asuh) can delete their personal account directly via the Profile -> Delete My Account menu inside the application.',
          },
          {
            label: 'Deletion by School Administrators',
            description:
              'School Administrators can edit or delete student records and staff accounts, or permanently delete the Admin account along with all school data via Admin Portal -> Permanently Delete Admin Account & School Data.',
          },
          {
            label: 'Manual Deletion Requests',
            description:
              'Manual data deletion requests may also be submitted via the contact email below and will be processed within a maximum of 7 business days.',
          },
        ],
      },
      {
        id: 'perubahan-kebijakan',
        number: '08',
        shortTitle: 'Policy Updates',
        title: 'Changes to This Privacy Policy',
        paragraphs: [
          'This Privacy Policy may be updated from time to time, and the latest update date will always be displayed at the top of this page.',
        ],
      },
      {
        id: 'kontak-pengembang',
        number: '09',
        shortTitle: 'Developer Contact',
        title: 'Developer Contact',
        paragraphs: [
          'Thank you for using our application, and we hope it is helpful.',
        ],
      },
    ],
    contactUi: {
      emailHeading: 'Official Developer Email',
      copyEmailButton: 'Copy Email',
      copiedButton: 'Copied',
      phoneHeading: 'Phone / WhatsApp',
      whatsappButton: 'Contact via WhatsApp',
      copyPhoneButton: 'Copy Number',
      closingNote:
        'Thank you for using our application, and we hope it is helpful.',
    },
    footer: {
      title: 'Waliasuh Care · Official Privacy Policy Document',
      updatedPrefix: 'Updated',
      backToTop: 'Back to Top',
    },
  },
};
