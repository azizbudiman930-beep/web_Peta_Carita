document.addEventListener('DOMContentLoaded', () => {
  // 1. Efek Scroll Navbar & Menu Mobile
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navMenu.classList.remove('active'));
    });
  }

  // 2. Data & Interaksi Roadmap 2018 - 2026
  const roadmapData = {
    '2018': {
      year: 'Tahun 2018',
      phase: 'Fase Inisiasi & Pemetaan Awal',
      title: 'Identifikasi Kelompok Masyarakat Pesisir Sukarame',
      desc: 'Pemetaan awal potensi sumber daya pesisir dan identifikasi kelompok masyarakat penggerak konservasi serta pelaku wisata bahari di Desa Sukarame, Kecamatan Carita sebagai fondasi pengelolaan partisipatif.',
      focus: 'Inventarisasi potensi ekosistem karang, lamun, dan kelembagaan lokal.',
      actor: 'LPRL/LPSPL Serang, Kelompok Masyarakat Sukarame, SMPN 3 Carita, SMA Almizan.',
      output: 'Terpetakannya aktor pengelola lokal & penanaman awal 160 bibit karang.'
    },
    '2019': {
      year: 'Tahun 2019',
      phase: 'Fase Penguatan Kelembagaan',
      title: 'Pembentukan Kelompok & Monitoring Ekosistem Awal',
      desc: 'Penguatan kapasitas kelompok masyarakat pengelola ekosistem pesisir serta mulai masuknya dukungan program rehabilitasi dari pemerintah daerah.',
      focus: 'Pendampingan kelembagaan dan pemantauan tingkat kelulushidupan bibit karang.',
      actor: 'LPRL Serang, DKP Provinsi Banten, Kelompok Masyarakat Sukarame.',
      output: 'Penambahan 100 bibit transplantasi karang dan penguatan tata kelola kelompok.'
    },
    '2020': {
      year: 'Tahun 2020',
      phase: 'Fase Kemitraan CSR Perdana',
      title: 'Kolaborasi CSR BUMN & Lembaga Sosial',
      desc: 'Perluasan skema pembiayaan konservasi melalui kemitraan tanggung jawab sosial perusahaan (CSR) dan lembaga filantropi untuk mempercepat pemulihan terumbu karang.',
      focus: 'Transplantasi terumbu karang skala kolaboratif bersama mitra BUMN dan lembaga sosial.',
      actor: 'PT Pertamina Tanjung Gerem, LAZ Al-Azhar, LPRL Serang, Masyarakat Lokal.',
      output: 'Penanaman bibit karang bersama Pertamina Tanjung Gerem dan 100 bibit dari LAZ Al-Azhar.'
    },
    '2021': {
      year: 'Tahun 2021',
      phase: 'Fase Penyelarasan Regulasi Ruang Laut',
      title: 'Adaptasi Kebijakan KKPRL (PermenKP No. 28/2021)',
      desc: 'Penyesuaian tata kelola pemanfaatan ruang laut seiring terbitnya PermenKP No. 28 Tahun 2021 serta masuknya mitra sektor industri dalam rehabilitasi ekosistem.',
      focus: 'Sinkronisasi izin pemanfaatan ruang laut (KKPRL) dan perluasan mitra CSR swasta.',
      actor: 'PT Krakatau Posco, LPRL Serang, Kelompok Pengelola Sukarame.',
      output: 'Kolaborasi rehabilitasi terumbu karang bersama PT Krakatau Posco.'
    },
    '2022': {
      year: 'Tahun 2022',
      phase: 'Fase Pengembangan Coral Stock Center (CSC)',
      title: 'Monitoring CSC Sukarame & Perluasan Edukasi',
      desc: 'Pemantauan berkala Coral Stock Center (CSC) untuk memastikan ketersediaan stok bibit karang mandiri sekaligus melibatkan sektor pendidikan dan BUMN survei.',
      focus: 'Monev Coral Stock Center (CSC) dan pelibatan pelajar serta mitra BUMN.',
      actor: 'PT ID Survey, LPRL Serang, SMPN 3 Carita, SMA Almizan.',
      output: 'Dokumentasi Monev CSC Juli 2022 & penambahan bibit karang bersama PT ID Survey.'
    },
    '2023-2024': {
      year: 'Tahun 2023–2024',
      phase: 'Fase Konsolidasi & Pemulihan Ekosistem',
      title: 'Tutupan Terumbu Karang Mencapai 54% (Kategori Baik)',
      desc: 'Hasil pemantauan konsisten menunjukkan pemulihan tutupan karang hidup mencapai 54% (kategori baik) yang menopang nilai manfaat jasa ekosistem Rp 3,51 Miliar/tahun.',
      focus: 'Konsolidasi 3.195 bibit karang tertanam dan valuasi ekonomi jasa ekosistem.',
      actor: 'LPRL Serang, DKP Banten, PT Pertamina, PT ID Survey, PT Krakatau Posco.',
      output: 'Valuasi jasa ekosistem Rp 3,51 M/tahun & konsolidasi 3.195 bibit karang.'
    },
    '2025': {
      year: 'Tahun 2025',
      phase: 'Fase Evaluasi POLA BATIK KANG SUTA',
      title: 'Evaluasi Efektivitas KKPRL 17,31 Ha',
      desc: 'Evaluasi menyeluruh terhadap izin KKPRL eksisting seluas 17,31 Ha guna menyusun skema pemanfaatan ruang laut yang lebih presisi dan berdampak langsung pada ekonomi warga.',
      focus: 'Kajian rasionalisasi luasan KKPRL dan pemetaan kebutuhan ruang usaha wisata bahari.',
      actor: 'LPRL Serang, Pemerintah Desa Sukarame, Pelaku Wisata & Nelayan Lokal.',
      output: 'Rekomendasi rasionalisasi KKPRL dari 17,31 Ha menjadi 3,19 Ha.'
    },
    '2026': {
      year: 'Tahun 2026',
      phase: 'Fase Transformasi • PETA CARITA',
      title: 'Penyusunan Master Plan Kawasan & Rasionalisasi KKPRL 3,19 Ha',
      desc: 'Transformasi menuju pengelolaan berbasis Wilayah Perencanaan (Master Plan) selaras Pasal 56 PermenKP 28/2021, membagi 5 zona pemanfaatan serta membuka ruang investasi wisata bahari.',
      focus: 'Finalisasi Master Plan, KKPRL 3,19 Ha, perlindungan lamun 1,08 Ha, & FGD CSR/Investasi.',
      actor: 'LPRL Serang, Pemprov Banten, IPB University, Dunia Usaha/BUMN, Masyarakat Sukarame.',
      output: 'Master Plan Terpadu Sukarame, kepastian berusaha lokal, dan portal PETA CARITA.'
    }
  };

  const timelineTabs = document.querySelectorAll('#timelineTabs .year-btn');
  timelineTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      timelineTabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const data = roadmapData[btn.dataset.year];
      if (data) {
        document.getElementById('rmYear').textContent = data.year;
        document.getElementById('rmPhase').textContent = data.phase;
        document.getElementById('rmTitle').textContent = data.title;
        document.getElementById('rmDesc').textContent = data.desc;
        document.getElementById('rmFocus').textContent = data.focus;
        document.getElementById('rmActor').textContent = data.actor;
        document.getElementById('rmOutput').textContent = data.output;
      }
    });
  });

  // 3. Peta Master Plan & Zonasi (Terhubung ke folder assets/img/)
  const mapFiles = {
    ilustrasi: {
      src: 'assets/img/ilustrasi-kawasan.jpg',
      caption: '<strong>Visualisasi Optimalisasi Ruang Laut dalam PETA CARITA:</strong> Integrasi perikanan tangkap (bagan apung, rumpon), wisata bahari (ponton wisata, snorkeling), perlindungan terumbu karang (54% kategori baik), perikanan budidaya, dan pelestarian lamun.'
    },
    kkprl: {
      src: 'assets/img/peta-kkprl.jpg',
      caption: '<strong>Peta Wilayah Perencanaan & Usulan KKPRL (3,19 Ha):</strong> Delineasi penyesuaian izin KKPRL LPRL Serang dari 17,31 Ha menjadi 3,19 Ha yang difokuskan untuk ponton wisata apung, transplantasi terumbu karang, dan rehabilitasi padang lamun.'
    },
    wisata: {
      src: 'assets/img/peta-wisata.jpg',
      fallback: 'assets/img/peta-kkprl.jpg',
      caption: '<strong>Peta Zonasi Wisata Bahari (Skala 1:5.000):</strong> Pembagian koridor zona wisata Scuba Diving (4,70 Ha), zona Snorkeling (4,62 Ha), dan zona pemanfaatan umum tambat boat wisata (4,24 Ha).'
    },
    karang: {
      src: 'assets/img/peta-karang.jpg',
      caption: '<strong>Peta Sebaran Ekosistem Terumbu Karang Sukarame:</strong> Kondisi tutupan karang hidup mencapai 54% (kategori baik) dengan konsolidasi penanaman 3.195 bibit karang hasil kolaborasi multipihak.'
    },
    lamun: {
      src: 'assets/img/peta-lamun.jpg',
      caption: '<strong>Peta Sebaran Ekosistem Padang Lamun (1,08 Ha):</strong> Alokasi zona perlindungan dan rehabilitasi padang lamun perairan dangkal sebagai habitat asuhan biota laut dan penyimpan karbon biru pesisir.'
    }
  };

  const activeMapImg = document.getElementById('activeMapImg');
  const activeMapCaption = document.getElementById('activeMapCaption');
  const mapSwitchTabs = document.querySelectorAll('#mapSwitchTabs .map-pill');

  function setMapView(key) {
    const info = mapFiles[key];
    if (!info || !activeMapImg) return;

    mapSwitchTabs.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.map === key);
    });

    activeMapImg.onerror = function () {
      if (info.fallback && this.src.indexOf(info.fallback) === -1) {
        this.src = info.fallback;
      }
    };
    activeMapImg.src = info.src;
    if (activeMapCaption) activeMapCaption.innerHTML = info.caption;
  }

  mapSwitchTabs.forEach(tab => {
    tab.addEventListener('click', () => setMapView(tab.dataset.map));
  });

  const zoneDetails = {
    kkprl: {
      title: 'Usulan KKPRL LPRL Serang (3,19 Ha)',
      desc: 'Area izin KKPRL yang dirasionalisasi dari sebelumnya 17,31 Ha menjadi 3,19 Ha agar tepat guna untuk ponton wisata apung, rehabilitasi padang lamun, dan transplantasi terumbu karang.',
      activity: 'Aktivitas: Ponton Wisata, Karang & Lamun',
      mapKey: 'kkprl'
    },
    diving: {
      title: 'Zona Wisata Scuba Diving (4,70 Ha)',
      desc: 'Koridor wisata selam pada ekosistem terumbu karang dengan tutupan 54% (kategori baik) yang dikelola bersama operator selam dan kelompok masyarakat lokal.',
      activity: 'Aktivitas: Wisata Selam & Pemantauan Karang',
      mapKey: 'karang'
    },
    snorkeling: {
      title: 'Zona Wisata Snorkeling (4,62 Ha)',
      desc: 'Zona wisata perairan dangkal yang aman bagi wisatawan umum sekaligus sarana edukasi konservasi terumbu karang.',
      activity: 'Aktivitas: Snorkeling & Eduwisata Bahari',
      mapKey: 'wisata'
    },
    umum: {
      title: 'Zona Pemanfaatan Umum (4,24 Ha)',
      desc: 'Ruang berusaha dan aktivitas ekonomi warga meliputi tambat perahu wisata, bagan apung, rumpon, serta alur perikanan tangkap nelayan Sukarame.',
      activity: 'Aktivitas: Tambat Boat, Bagan Apung & Perikanan',
      mapKey: 'kkprl'
    },
    lamun: {
      title: 'Rehabilitasi Lamun & Zona Inti (3,75 Ha)',
      desc: 'Terdiri atas Zona Rehabilitasi Padang Lamun (1,08 Ha) sebagai penyimpan karbon biru serta Zona Inti Perlindungan (2,67 Ha).',
      activity: 'Aktivitas: Perlindungan Lamun & Karbon Biru',
      mapKey: 'lamun'
    }
  };

  const zoneButtons = document.querySelectorAll('#zoneButtons .zone-item');
  zoneButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      zoneButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const z = zoneDetails[btn.dataset.zone];
      if (z) {
        document.getElementById('zdTitle').textContent = z.title;
        document.getElementById('zdDesc').textContent = z.desc;
        document.getElementById('zdActivity').textContent = z.activity;
        setMapView(z.mapKey);
      }
    });
  });

  // 4. Interaksi Valuasi Ekonomi Jasa Ekosistem
  const sectorInfo = {
    tangkap: {
      title: 'Sektor Perikanan Tangkap (Rp 2.771.093.837/thn):',
      text: 'Ekosistem terumbu karang dan padang lamun menjadi daerah asuhan (nursery ground) ikan karang dan pelagis kecil yang menopang bagan apung, rumpon, serta nelayan Sukarame.'
    },
    pantai: {
      title: 'Sektor Pelindung Pantai & Penahan Abrasi (Rp 639.000.000/thn):',
      text: 'Struktur terumbu karang dan padang lamun meredam energi gelombang laut sehingga melindungi permukiman pesisir dan infrastruktur wisata Desa Sukarame dari abrasi.'
    },
    wisata: {
      title: 'Sektor Wisata Bahari & Ekowisata (Rp 103.600.000/thn):',
      text: 'Keindahan terumbu karang dengan tutupan 54% (kategori baik) menarik wisatawan snorkeling dan diving yang menggerakkan ekonomi jasa pemandu dan perahu warga.'
    }
  };

  const sectorRows = document.querySelectorAll('.sector-row.interactive-bar');
  const sectorCallout = document.getElementById('sectorCallout');
  sectorRows.forEach(row => {
    row.addEventListener('click', () => {
      sectorRows.forEach(r => r.classList.remove('active'));
      row.classList.add('active');
      const info = sectorInfo[row.dataset.sector];
      if (info && sectorCallout) {
        sectorCallout.innerHTML = `<strong>${info.title}</strong><p>${info.text}</p>`;
      }
    });
  });

  // 5. Filter Tabel Mitra Transplantasi Karang
  const partnerFilter = document.getElementById('partnerFilter');
  const coralRows = document.querySelectorAll('#coralTable tbody tr');
  if (partnerFilter) {
    partnerFilter.addEventListener('change', () => {
      const val = partnerFilter.value;
      coralRows.forEach(tr => {
        tr.style.display = (val === 'all' || tr.dataset.cat === val) ? '' : 'none';
      });
    });
  }

  // 6. Lightbox Perbesar Peta & Foto Galeri
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const openActiveMapZoom = document.getElementById('openActiveMapZoom');

  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.classList.add('active');
  }

  if (openActiveMapZoom && activeMapImg) {
    openActiveMapZoom.addEventListener('click', () => openLightbox(activeMapImg.src));
    activeMapImg.addEventListener('click', () => openLightbox(activeMapImg.src));
  }

  document.querySelectorAll('.photo-card img').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src));
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) lightbox.classList.remove('active');
    });
  }

  // 7. Formulir Minat Kolaborasi
  const collabForm = document.getElementById('collabForm');
  const formFeedback = document.getElementById('formFeedback');
  if (collabForm && formFeedback) {
    collabForm.addEventListener('submit', e => {
      e.preventDefault();
      const nama = document.getElementById('nama').value.trim();
      const instansi = document.getElementById('instansi').value.trim();
      formFeedback.textContent = `Terima kasih, ${nama} (${instansi}). Pengajuan sinergi Anda telah tercatat untuk tindak lanjut FGD PETA CARITA 2026.`;
      collabForm.reset();
    });
  }
});