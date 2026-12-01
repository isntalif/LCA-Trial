const INSTRUMENT = [
  {
    "dimension": "Planning and Control",
    "tool": "Last Planner System (LPS)",
    "code": "PC-LPS-1",
    "statement": "Rencana tahapan pekerjaan disusun bersama pihak pelaksana yang bertanggung jawab untuk menyepakati urutan pekerjaan, serah-terima hasil antarpekerjaan, dan target waktu penyelesaian tahapan utama.",
    "recommendation": "Susun sesi pull planning bersama pelaksana; dokumentasikan urutan, serah-terima dan milestone."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Last Planner System (LPS)",
    "code": "PC-LPS-2",
    "statement": "Rencana pekerjaan untuk beberapa minggu ke depan disusun dan diperbarui secara berkala untuk mengetahui pekerjaan yang akan dilaksanakan, persyaratan yang harus dipenuhi, dan kendala yang perlu diselesaikan.",
    "recommendation": "Tetapkan siklus lookahead dan perbarui daftar pekerjaan serta prasyaratnya."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Last Planner System (LPS)",
    "code": "PC-LPS-3",
    "statement": "Kendala pekerjaan dicatat dalam daftar kendala yang memuat penanggung jawab dan batas waktu penyelesaian, kemudian dipantau sebelum pekerjaan disepakati untuk dilaksanakan.",
    "recommendation": "Buat constraint log dengan PIC, tenggat, dan status penyelesaian; tinjau sebelum komitmen."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Last Planner System (LPS)",
    "code": "PC-LPS-4",
    "statement": "Rencana kerja mingguan hanya memuat pekerjaan yang kebutuhan gambar kerja, material, tenaga kerja, peralatan, dan area kerjanya telah siap serta telah disepakati oleh pelaksana yang bertanggung jawab.",
    "recommendation": "Gunakan checklist kesiapan sebelum memasukkan pekerjaan ke weekly work plan."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Last Planner System (LPS)",
    "code": "PC-LPS-5",
    "statement": "Hasil evaluasi mingguan, berupa persentase pekerjaan yang selesai sesuai komitmen dan penyebab pekerjaan yang tidak selesai, digunakan untuk memperbaiki rencana kerja minggu berikutnya.",
    "recommendation": "Hitung PPC, catat alasan pekerjaan tidak selesai dan sepakati perbaikan mingguan."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Line of Balance / Location-Based Management System (LOB/LBMS)",
    "code": "PC-LOB-1",
    "statement": "Pekerjaan berulang dibagi ke dalam zona kerja dengan batas dan volume pekerjaan yang jelas sebagai dasar penyusunan jadwal berbasis lokasi.",
    "recommendation": "Definisikan zona dan kuantitas per zona pada gambar serta jadwal."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Line of Balance / Location-Based Management System (LOB/LBMS)",
    "code": "PC-LOB-2",
    "statement": "Urutan pekerjaan dan perpindahan tim antarzona kerja disusun dalam jadwal yang menunjukkan lokasi serta waktu pelaksanaan, berdasarkan hubungan antarpekerjaan dan kecepatan penyelesaian pekerjaan.",
    "recommendation": "Susun grafik waktu-lokasi berdasarkan urutan, dependensi dan laju tim."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Line of Balance / Location-Based Management System (LOB/LBMS)",
    "code": "PC-LOB-3",
    "statement": "Kecepatan rencana penyelesaian antarjenis pekerjaan diselaraskan dalam jadwal berbasis lokasi agar tim tidak saling menghambat pada zona kerja yang sama.",
    "recommendation": "Bandingkan laju antarjenis pekerjaan dan atur jarak antartim untuk menghindari benturan."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Line of Balance / Location-Based Management System (LOB/LBMS)",
    "code": "PC-LOB-4",
    "statement": "Kemajuan aktual setiap jenis pekerjaan pada masing-masing zona kerja dipantau dan dibandingkan dengan garis rencana pada grafik penjadwalan berbasis lokasi.",
    "recommendation": "Catat progres aktual per zona dan plot pada grafik waktu-lokasi."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Line of Balance / Location-Based Management System (LOB/LBMS)",
    "code": "PC-LOB-5",
    "statement": "Penyimpangan kecepatan atau urutan pekerjaan pada setiap zona kerja digunakan untuk memperbarui perkiraan waktu penyelesaian dan menentukan penyesuaian sumber daya, urutan pelaksanaan, atau jeda antarpekerjaan.",
    "recommendation": "Perbarui proyeksi selesai dan sepakati penyesuaian sumber daya atau urutan berdasarkan deviasi."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Just-in-Time Material Planning and Delivery (JIT)",
    "code": "PC-JIT-1",
    "statement": "Jenis, jumlah, dan waktu kedatangan material ditentukan berdasarkan kebutuhan pekerjaan dalam rencana kerja jangka pendek.",
    "recommendation": "Turunkan kebutuhan jenis, jumlah dan waktu material dari rencana jangka pendek."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Just-in-Time Material Planning and Delivery (JIT)",
    "code": "PC-JIT-2",
    "statement": "Jadwal pengiriman material disepakati bersama pemasok berdasarkan kesiapan area pemasangan, akses pengiriman, dan urutan pelaksanaan pekerjaan.",
    "recommendation": "Sepakati jadwal pengiriman dengan pemasok berdasarkan kesiapan lokasi dan akses."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Just-in-Time Material Planning and Delivery (JIT)",
    "code": "PC-JIT-3",
    "statement": "Material dikirim ke area penggunaannya dalam jumlah sesuai kebutuhan aktual dan mendekati waktu pemasangan, dengan mempertimbangkan kapasitas penyimpanan sementara di proyek.",
    "recommendation": "Atur pengiriman dalam lot sesuai kebutuhan pemasangan dan kapasitas penyimpanan."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Just-in-Time Material Planning and Delivery (JIT)",
    "code": "PC-JIT-4",
    "statement": "Kesiapan material untuk digunakan diperiksa sebelum waktu kebutuhan, meliputi status pengiriman, kelengkapan material, dan kesesuaiannya dengan persyaratan pekerjaan.",
    "recommendation": "Periksa status kirim, kelengkapan dan spesifikasi sebelum tanggal kebutuhan."
  },
  {
    "dimension": "Planning and Control",
    "tool": "Just-in-Time Material Planning and Delivery (JIT)",
    "code": "PC-JIT-5",
    "statement": "Masalah pengiriman material, seperti keterlambatan, jumlah yang tidak sesuai kebutuhan, atau kerusakan saat pengiriman, dievaluasi bersama pemasok untuk menetapkan perbaikan pengiriman berikutnya.",
    "recommendation": "Catat masalah pengiriman dan evaluasi tindakan korektif bersama pemasok."
  },
  {
    "dimension": "Flow Management",
    "tool": "Takt Planning and Control",
    "code": "FM-TP-1",
    "statement": "Lingkup pekerjaan dibagi ke dalam zona kerja yang memiliki batas dan beban pekerjaan yang jelas untuk mengatur perpindahan tim secara berurutan.",
    "recommendation": "Petakan zona serta beban pekerjaan masing-masing sebagai dasar pembagian takt."
  },
  {
    "dimension": "Flow Management",
    "tool": "Takt Planning and Control",
    "code": "FM-TP-2",
    "statement": "Selang waktu target perpindahan pekerjaan antarzona kerja ditetapkan sebagai acuan agar setiap tim mengikuti ritme pelaksanaan yang telah disepakati.",
    "recommendation": "Tentukan interval perpindahan tim yang realistis dan disepakati."
  },
  {
    "dimension": "Flow Management",
    "tool": "Takt Planning and Control",
    "code": "FM-TP-3",
    "statement": "Urutan tim dari setiap jenis pekerjaan ditetapkan untuk berpindah antarzona kerja secara teratur, dengan persyaratan serah-terima hasil pekerjaan yang jelas kepada tim berikutnya.",
    "recommendation": "Susun urutan tim antarzona dan definisikan kriteria serah-terima."
  },
  {
    "dimension": "Flow Management",
    "tool": "Takt Planning and Control",
    "code": "FM-TP-4",
    "statement": "Beban pekerjaan setiap tim disesuaikan dengan kemampuan kerja aktual agar pekerjaan dapat diserahkan kepada tim berikutnya sesuai selang waktu perpindahan antarzona kerja yang ditetapkan.",
    "recommendation": "Ukur kapasitas tim dan seimbangkan beban sesuai interval takt."
  },
  {
    "dimension": "Flow Management",
    "tool": "Takt Planning and Control",
    "code": "FM-TP-5",
    "statement": "Kemajuan setiap zona kerja dipantau dalam interval waktu pendek, lalu penyimpangan ditangani melalui penyesuaian kemampuan tim, urutan pekerjaan, pembagian beban kerja, atau cadangan waktu untuk menjaga ritme pelaksanaan.",
    "recommendation": "Pantau kemajuan per zona dan sesuaikan kapasitas, beban atau buffer ketika terjadi deviasi."
  },
  {
    "dimension": "Flow Management",
    "tool": "Value Stream Mapping (VSM)",
    "code": "FM-VSM-1",
    "statement": "Sebelum menyusun peta aliran nilai, tim menetapkan batas awal dan akhir proses serta kebutuhan pihak atau pekerjaan berikutnya yang menerima hasil proses tersebut.",
    "recommendation": "Tentukan batas proses dan kebutuhan penerima hasil sebelum pemetaan."
  },
  {
    "dimension": "Flow Management",
    "tool": "Value Stream Mapping (VSM)",
    "code": "FM-VSM-2",
    "statement": "Aliran material dan informasi aktual dipetakan menggunakan data waktu proses, waktu tunggu, total waktu penyelesaian, perpindahan, serta jumlah material atau pekerjaan yang belum selesai diproses.",
    "recommendation": "Buat current state map dari observasi waktu, perpindahan, aliran informasi dan WIP."
  },
  {
    "dimension": "Flow Management",
    "tool": "Value Stream Mapping (VSM)",
    "code": "FM-VSM-3",
    "statement": "Aktivitas ditelaah untuk membedakan kegiatan yang memberi nilai pada hasil pekerjaan dari pemborosan, seperti menunggu, pemindahan yang tidak diperlukan, pekerjaan ulang, dan penumpukan pekerjaan yang belum selesai.",
    "recommendation": "Identifikasi aktivitas bernilai dan pemborosan berdasarkan peta aktual."
  },
  {
    "dimension": "Flow Management",
    "tool": "Value Stream Mapping (VSM)",
    "code": "FM-VSM-4",
    "statement": "Peta kondisi aliran pekerjaan yang dituju disusun dengan target terukur untuk mengurangi pemborosan dan memperpendek total waktu penyelesaian proses.",
    "recommendation": "Susun future state map dengan target waktu dan pengurangan waste terukur."
  },
  {
    "dimension": "Flow Management",
    "tool": "Value Stream Mapping (VSM)",
    "code": "FM-VSM-5",
    "statement": "Perbaikan aliran pekerjaan dilaksanakan berdasarkan peta kondisi yang dituju, kemudian hasilnya dibandingkan dengan target perbaikan yang telah ditetapkan.",
    "recommendation": "Uji perbaikan future state dan bandingkan capaian aktual dengan target."
  },
  {
    "dimension": "Flow Management",
    "tool": "Kanban / Pull System",
    "code": "FM-KAN-1",
    "statement": "Pekerjaan baru dimulai atau material diminta ketika pekerjaan berikutnya membutuhkan dan siap menerima hasil pekerjaan atau material tersebut.",
    "recommendation": "Definisikan pemicu mulai pekerjaan atau permintaan material berdasarkan kebutuhan proses berikutnya."
  },
  {
    "dimension": "Flow Management",
    "tool": "Kanban / Pull System",
    "code": "FM-KAN-2",
    "statement": "Sinyal fisik atau digital memuat informasi jenis pekerjaan atau material, jumlah, lokasi, dan status sebagai dasar pemberian izin memulai pekerjaan atau memasok material.",
    "recommendation": "Terapkan kartu atau sinyal digital yang mencatat jenis, jumlah, lokasi dan status."
  },
  {
    "dimension": "Flow Management",
    "tool": "Kanban / Pull System",
    "code": "FM-KAN-3",
    "statement": "Aturan pengendalian aliran ditetapkan sesuai penerapannya, berupa batas jumlah pekerjaan yang boleh berlangsung bersamaan atau batas persediaan yang memicu pengisian kembali material.",
    "recommendation": "Tentukan batas WIP atau titik pengisian kembali material sesuai karakter aliran."
  },
  {
    "dimension": "Flow Management",
    "tool": "Kanban / Pull System",
    "code": "FM-KAN-4",
    "statement": "Status sinyal pengendalian pekerjaan atau material diperbarui secara rutin, dan hambatan atau keterlambatan segera disampaikan kepada pihak yang berwenang untuk ditangani.",
    "recommendation": "Perbarui sinyal secara rutin dan sepakati jalur eskalasi hambatan."
  },
  {
    "dimension": "Flow Management",
    "tool": "Kanban / Pull System",
    "code": "FM-KAN-5",
    "statement": "Aturan pengendalian pekerjaan atau pasokan material diperbaiki berdasarkan data total waktu penyelesaian, jumlah pekerjaan yang belum selesai, kekurangan material, dan keterlambatan.",
    "recommendation": "Tinjau data lead time, WIP, kekurangan dan keterlambatan untuk memperbaiki aturan pull."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "5S",
    "code": "WO-5S-1",
    "statement": "Material, peralatan, dan perlengkapan yang tidak diperlukan dipisahkan dari area kerja.",
    "recommendation": "Lakukan pemilahan dan pindahkan barang yang tidak diperlukan dari area kerja."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "5S",
    "code": "WO-5S-2",
    "statement": "Material dan peralatan yang diperlukan ditempatkan pada lokasi yang telah ditetapkan sehingga mudah ditemukan, digunakan, dan dikembalikan.",
    "recommendation": "Tetapkan lokasi penyimpanan berlabel dan aturan pengembalian alat."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "5S",
    "code": "WO-5S-3",
    "statement": "Area kerja, material, dan peralatan dibersihkan serta diperiksa secara rutin untuk mempertahankan kondisi kerja yang aman dan teratur.",
    "recommendation": "Jadwalkan pembersihan dan inspeksi area kerja serta peralatan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "5S",
    "code": "WO-5S-4",
    "statement": "Standar penataan, penyimpanan, kebersihan, dan penandaan area kerja ditetapkan serta diterapkan secara konsisten.",
    "recommendation": "Buat standar visual penataan, kebersihan dan penandaan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "5S",
    "code": "WO-5S-5",
    "statement": "Penerapan pemilahan barang, penataan barang, pembersihan area, penggunaan standar penataan, dan pembiasaan kedisiplinan diperiksa secara berkala serta diperbaiki ketika ditemukan ketidaksesuaian.",
    "recommendation": "Lakukan audit 5S berkala dan tetapkan tindak lanjut atas ketidaksesuaian."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Standardized Work",
    "code": "WO-SW-1",
    "statement": "Pekerjaan berulang atau pekerjaan dengan kondisi pelaksanaan yang serupa memiliki standar yang menetapkan urutan kerja, target waktu, kebutuhan sumber daya, serta titik pemeriksaan mutu dan keselamatan.",
    "recommendation": "Dokumentasikan urutan kerja, target waktu, sumber daya dan titik cek mutu serta keselamatan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Standardized Work",
    "code": "WO-SW-2",
    "statement": "Standar kerja disusun dengan melibatkan personel pelaksana berdasarkan pengamatan kondisi kerja aktual dan hasil pengujian metode kerja.",
    "recommendation": "Libatkan pelaksana dalam observasi dan uji metode sebelum menyusun standar."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Standardized Work",
    "code": "WO-SW-3",
    "statement": "Petunjuk kerja berupa tulisan atau gambar tersedia di lokasi pekerjaan dan dipahami oleh pekerja yang menggunakannya.",
    "recommendation": "Sediakan instruksi visual atau tertulis di titik penggunaan dan cek pemahaman."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Standardized Work",
    "code": "WO-SW-4",
    "statement": "Cara kerja dan waktu pelaksanaan aktual dibandingkan dengan standar untuk menemukan perbedaan, penyimpangan, atau kebutuhan bantuan bagi tim pelaksana.",
    "recommendation": "Observasi pelaksanaan aktual dan bandingkan dengan standar untuk menemukan kebutuhan bantuan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Standardized Work",
    "code": "WO-SW-5",
    "statement": "Perbaikan metode yang terbukti efektif dimasukkan ke dalam standar kerja terbaru, dengan perubahan yang tercatat dan disampaikan kepada pelaksana terkait.",
    "recommendation": "Perbarui standar yang terbukti lebih efektif, catat revisi dan sosialisasikan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Poka-Yoke / Fail-Safe",
    "code": "WO-PY-1",
    "statement": "Tahapan pekerjaan yang berisiko menimbulkan kesalahan, cacat, pekerjaan ulang, atau insiden diidentifikasi sebelum pekerjaan dimulai.",
    "recommendation": "Identifikasi risiko kesalahan pada setiap tahapan sebelum pekerjaan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Poka-Yoke / Fail-Safe",
    "code": "WO-PY-2",
    "statement": "Mekanisme pencegah kesalahan, misalnya alat bantu pembatas posisi pemasangan atau pengunci, diterapkan untuk mencegah kesalahan atau mendeteksinya langsung sebelum pekerjaan dilanjutkan.",
    "recommendation": "Rancang dan uji alat bantu pencegah atau pendeteksi kesalahan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Poka-Yoke / Fail-Safe",
    "code": "WO-PY-3",
    "statement": "Mekanisme pencegah kesalahan ditempatkan pada tahapan kerja yang berisiko agar kesalahan dapat dicegah atau diketahui sebelum pekerjaan diteruskan ke tahap berikutnya.",
    "recommendation": "Tempatkan mekanisme pada titik risiko sebelum pekerjaan diteruskan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Poka-Yoke / Fail-Safe",
    "code": "WO-PY-4",
    "statement": "Fungsi mekanisme pencegah kesalahan diuji, dan pekerja memahami tindakan yang harus dilakukan ketika mekanisme tersebut menunjukkan adanya kesalahan.",
    "recommendation": "Uji fungsi mekanisme dan latih pekerja mengenai respons ketika terjadi kesalahan."
  },
  {
    "dimension": "Workplace Organization",
    "tool": "Poka-Yoke / Fail-Safe",
    "code": "WO-PY-5",
    "statement": "Kegagalan, kelemahan, atau pengabaian mekanisme pencegah kesalahan dicatat dan digunakan untuk memperbaiki rancangan mekanisme serta standar kerja.",
    "recommendation": "Catat kegagalan dan pengabaian mekanisme lalu revisi desain dan standar."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "Kaizen melalui PDCA",
    "code": "CI-PDCA-1",
    "statement": "Masalah atau peluang perbaikan ditetapkan bersama personel pelaksana berdasarkan data kondisi awal dan target hasil yang dapat diukur.",
    "recommendation": "Sepakati masalah dan target perbaikan berdasarkan data kondisi awal."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "Kaizen melalui PDCA",
    "code": "CI-PDCA-2",
    "statement": "Rencana perbaikan disusun berdasarkan penelusuran akar penyebab masalah, dengan menetapkan tindakan yang diperlukan, penanggung jawab, dan batas waktu penyelesaian.",
    "recommendation": "Telusuri akar penyebab dan susun rencana tindakan, PIC serta tenggat."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "Kaizen melalui PDCA",
    "code": "CI-PDCA-3",
    "statement": "Tindakan perbaikan diuji atau diterapkan pada proses pekerjaan yang sesuai dengan rencana perbaikan.",
    "recommendation": "Uji tindakan perbaikan pada proses yang ditetapkan."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "Kaizen melalui PDCA",
    "code": "CI-PDCA-4",
    "statement": "Hasil tindakan perbaikan diperiksa menggunakan data dan dibandingkan dengan target yang telah ditetapkan.",
    "recommendation": "Ukur hasil percobaan dan bandingkan dengan target."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "Kaizen melalui PDCA",
    "code": "CI-PDCA-5",
    "statement": "Hasil perbaikan yang efektif dijadikan standar kerja; tindakan yang belum berhasil ditinjau melalui siklus perencanaan, pelaksanaan, pemeriksaan, dan tindak lanjut berikutnya, dengan pembelajaran yang dicatat.",
    "recommendation": "Standarkan hasil efektif atau ulangi PDCA; dokumentasikan pembelajaran."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "A3 Problem Solving",
    "code": "CI-A3-1",
    "statement": "Masalah dibahas bersama pihak terkait berdasarkan fakta lapangan dan dampaknya terhadap sasaran proyek, kemudian dirumuskan secara jelas dalam lembar penyelesaian masalah terstruktur.",
    "recommendation": "Rumuskan masalah dan dampaknya berdasarkan fakta dalam lembar A3."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "A3 Problem Solving",
    "code": "CI-A3-2",
    "statement": "Kondisi aktual dan selisihnya terhadap target ditampilkan dalam lembar penyelesaian masalah menggunakan data atau gambar pendukung yang relevan.",
    "recommendation": "Tampilkan kondisi aktual dan kesenjangan target dengan data atau visual."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "A3 Problem Solving",
    "code": "CI-A3-3",
    "statement": "Analisis akar penyebab dalam lembar penyelesaian masalah menjelaskan hubungan yang logis antara masalah, bukti lapangan, dan penyebab utamanya.",
    "recommendation": "Gunakan analisis akar penyebab berbasis bukti dan cek hubungan sebab-akibat."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "A3 Problem Solving",
    "code": "CI-A3-4",
    "statement": "Setiap tindakan perbaikan dalam lembar penyelesaian masalah memuat penanggung jawab, jadwal pelaksanaan, dan hasil yang diharapkan.",
    "recommendation": "Tetapkan countermeasure, PIC, jadwal dan hasil yang diharapkan."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "A3 Problem Solving",
    "code": "CI-A3-5",
    "statement": "Lembar penyelesaian masalah diperbarui berdasarkan hasil tindak lanjut, pemeriksaan keberhasilan tindakan, pembaruan standar kerja, dan pembelajaran yang diperoleh.",
    "recommendation": "Perbarui A3 dengan hasil tindak lanjut, perubahan standar dan pelajaran."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "First Run Study (FRS)",
    "code": "CI-FRS-1",
    "statement": "Pekerjaan baru, berisiko tinggi, atau berulang dipilih untuk dikaji pada pelaksanaan pertamanya sebelum metode kerja digunakan secara luas.",
    "recommendation": "Pilih pekerjaan baru, berulang atau berisiko untuk first run study."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "First Run Study (FRS)",
    "code": "CI-FRS-2",
    "statement": "Sebelum pelaksanaan pertama, tim pelaksana menyepakati metode, urutan pekerjaan, kebutuhan sumber daya, serta kriteria mutu dan keselamatan.",
    "recommendation": "Sepakati metode percobaan, sumber daya serta kriteria mutu dan keselamatan."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "First Run Study (FRS)",
    "code": "CI-FRS-3",
    "statement": "Pelaksanaan pertama atau percobaan pekerjaan diamati secara sistematis dengan mencatat waktu, produktivitas, hambatan, mutu, dan kondisi keselamatan selama proses berlangsung.",
    "recommendation": "Observasi pelaksanaan pertama dan catat waktu, produktivitas, hambatan, mutu serta keselamatan."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "First Run Study (FRS)",
    "code": "CI-FRS-4",
    "statement": "Tim membandingkan hasil pelaksanaan pertama dengan kriteria yang ditetapkan untuk menemukan pemborosan, perbedaan waktu atau hasil kerja, dan peluang perbaikan.",
    "recommendation": "Bandingkan hasil percobaan dengan kriteria dan identifikasi pemborosan."
  },
  {
    "dimension": "Continuous Improvement",
    "tool": "First Run Study (FRS)",
    "code": "CI-FRS-5",
    "statement": "Metode kerja yang diperbaiki berdasarkan hasil pelaksanaan pertama ditetapkan sebagai standar tertulis dan digunakan pada pekerjaan berikutnya.",
    "recommendation": "Dokumentasikan metode hasil perbaikan dan gunakan sebagai standar pekerjaan berikutnya."
  },
  {
    "dimension": "People and Culture",
    "tool": "Daily Huddle Meeting (DHM)",
    "code": "PE-DHM-1",
    "statement": "Rapat koordinasi harian dilakukan secara singkat pada waktu yang disepakati di dekat area kerja untuk menyelaraskan pekerjaan dan membahas hambatan pelaksanaan.",
    "recommendation": "Tetapkan waktu dan lokasi huddle singkat setiap hari kerja."
  },
  {
    "dimension": "People and Culture",
    "tool": "Daily Huddle Meeting (DHM)",
    "code": "PE-DHM-2",
    "statement": "Mandor, perwakilan subkontraktor, dan pihak terkait terlibat aktif dalam pembahasan sesuai kebutuhan koordinasi pekerjaan hari tersebut.",
    "recommendation": "Undang mandor, subkontraktor dan pihak terkait sesuai agenda."
  },
  {
    "dimension": "People and Culture",
    "tool": "Daily Huddle Meeting (DHM)",
    "code": "PE-DHM-3",
    "statement": "Pelaksana lapangan dapat menyampaikan rencana harian, perkembangan pekerjaan, kendala, dan kebutuhan sumber daya secara terbuka serta memperoleh tanggapan dalam rapat.",
    "recommendation": "Gunakan agenda yang memberi ruang pelaksana menyampaikan rencana, progres dan kendala."
  },
  {
    "dimension": "People and Culture",
    "tool": "Daily Huddle Meeting (DHM)",
    "code": "PE-DHM-4",
    "statement": "Setiap masalah yang memerlukan tindak lanjut ditetapkan penanggung jawab, batas waktu penyelesaian, dan pihak yang harus dihubungi bila masalah belum dapat diselesaikan.",
    "recommendation": "Catat tindakan, PIC, tenggat dan jalur eskalasi setiap masalah."
  },
  {
    "dimension": "People and Culture",
    "tool": "Daily Huddle Meeting (DHM)",
    "code": "PE-DHM-5",
    "statement": "Tindak lanjut dari rapat sebelumnya ditinjau dalam rapat harian berikutnya untuk menyesuaikan rencana kerja.",
    "recommendation": "Mulai huddle berikutnya dengan tinjauan tindak lanjut sebelumnya."
  },
  {
    "dimension": "People and Culture",
    "tool": "Big Room / Obeya",
    "code": "PE-BR-1",
    "statement": "Perwakilan lintas fungsi dan jenis pekerjaan bertemu secara rutin dalam ruang kolaborasi bersama, baik secara langsung maupun melalui sarana digital.",
    "recommendation": "Jadwalkan sesi kolaborasi lintas fungsi pada ruang fisik atau digital bersama."
  },
  {
    "dimension": "People and Culture",
    "tool": "Big Room / Obeya",
    "code": "PE-BR-2",
    "statement": "Informasi tujuan, target tahapan pekerjaan, hubungan antarpekerjaan, kendala, dan keputusan utama ditampilkan dalam satu ruang informasi bersama dan digunakan untuk koordinasi lintas fungsi.",
    "recommendation": "Bangun ruang informasi bersama berisi target, dependensi, kendala dan keputusan."
  },
  {
    "dimension": "People and Culture",
    "tool": "Big Room / Obeya",
    "code": "PE-BR-3",
    "statement": "Pihak yang memiliki informasi dan kewenangan mengambil keputusan hadir atau dapat dihubungi selama sesi kolaborasi lintas fungsi berlangsung.",
    "recommendation": "Pastikan pengambil keputusan hadir atau tersedia untuk dihubungi."
  },
  {
    "dimension": "People and Culture",
    "tool": "Big Room / Obeya",
    "code": "PE-BR-4",
    "statement": "Konflik dan ketergantungan pekerjaan antarbagian dicatat, diberi penanggung jawab serta batas waktu, dan dipantau penyelesaiannya bersama pihak terkait.",
    "recommendation": "Kelola log konflik dan dependensi dengan PIC, tenggat serta status."
  },
  {
    "dimension": "People and Culture",
    "tool": "Big Room / Obeya",
    "code": "PE-BR-5",
    "statement": "Tim meninjau efektivitas pertemuan kolaborasi untuk memperbaiki aturan kerja bersama, pola komunikasi, dan cara mengambil keputusan.",
    "recommendation": "Evaluasi efektivitas sesi dan revisi aturan komunikasi serta pengambilan keputusan."
  },
  {
    "dimension": "People and Culture",
    "tool": "Gemba Walk / Lean Leadership Walk",
    "code": "PE-GW-1",
    "statement": "Pimpinan atau manajer proyek mengunjungi tempat kerja secara terjadwal untuk memahami proses yang berlangsung dan hambatan yang dihadapi pekerja.",
    "recommendation": "Tetapkan jadwal kunjungan lapangan oleh pimpinan proyek."
  },
  {
    "dimension": "People and Culture",
    "tool": "Gemba Walk / Lean Leadership Walk",
    "code": "PE-GW-2",
    "statement": "Selama kunjungan lapangan, pimpinan mengamati langsung aliran pekerjaan, kondisi area kerja, dan hambatan di lokasi pekerjaan, bukan hanya membaca laporan.",
    "recommendation": "Gunakan observasi langsung atas aliran, area dan hambatan selama kunjungan."
  },
  {
    "dimension": "People and Culture",
    "tool": "Gemba Walk / Lean Leadership Walk",
    "code": "PE-GW-3",
    "statement": "Pekerja diberi kesempatan menjelaskan masalah dan mengusulkan perbaikan dalam suasana tanpa menyalahkan.",
    "recommendation": "Gunakan pertanyaan terbuka dan fasilitasi saran pekerja tanpa menyalahkan."
  },
  {
    "dimension": "People and Culture",
    "tool": "Gemba Walk / Lean Leadership Walk",
    "code": "PE-GW-4",
    "statement": "Temuan kunjungan lapangan ditelusuri akar penyebabnya bersama pekerja sebelum ditetapkan tindakan perbaikan, penanggung jawab, batas waktu, dan pihak yang menangani masalah bila belum terselesaikan.",
    "recommendation": "Telusuri akar penyebab bersama pekerja dan sepakati tindakan, PIC, tenggat serta eskalasi."
  },
  {
    "dimension": "People and Culture",
    "tool": "Gemba Walk / Lean Leadership Walk",
    "code": "PE-GW-5",
    "statement": "Hasil tindak lanjut kunjungan lapangan diperiksa kembali untuk melihat perbaikan cara kerja dan berkurangnya masalah berulang, lalu digunakan sebagai bahan pembimbingan, penghargaan atas kontribusi pekerja, dan pembelajaran tim.",
    "recommendation": "Verifikasi tindak lanjut dan gunakan hasilnya untuk coaching serta pembelajaran."
  },
  {
    "dimension": "Visual Management",
    "tool": "Visual Boards / Visual Management",
    "code": "VM-VB-1",
    "statement": "Papan informasi atau tampilan informasi digital mudah diakses dan dipahami oleh pelaksana yang membutuhkan informasi tersebut.",
    "recommendation": "Tempatkan papan visual di lokasi yang mudah diakses dan uji pemahaman pengguna."
  },
  {
    "dimension": "Visual Management",
    "tool": "Visual Boards / Visual Management",
    "code": "VM-VB-2",
    "statement": "Rencana, target, dan kemajuan aktual pekerjaan ditampilkan secara jelas dan diperbarui sesuai kondisi proyek.",
    "recommendation": "Tampilkan rencana, target dan progres aktual; tetapkan frekuensi pembaruan."
  },
  {
    "dimension": "Visual Management",
    "tool": "Visual Boards / Visual Management",
    "code": "VM-VB-3",
    "statement": "Indikator waktu, mutu, keselamatan, produktivitas, atau kelancaran aliran pekerjaan ditampilkan secara visual untuk membantu pelaksana mengenali penyimpangan.",
    "recommendation": "Gunakan indikator visual yang relevan untuk menandai deviasi waktu, mutu, keselamatan atau aliran."
  },
  {
    "dimension": "Visual Management",
    "tool": "Visual Boards / Visual Management",
    "code": "VM-VB-4",
    "statement": "Kendala, penyimpangan, tindakan perbaikan, penanggung jawab, dan status penyelesaiannya ditampilkan pada papan informasi atau tampilan digital serta diperbarui secara rutin.",
    "recommendation": "Tampilkan kendala, tindakan, PIC dan status secara rutin pada papan."
  },
  {
    "dimension": "Visual Management",
    "tool": "Visual Boards / Visual Management",
    "code": "VM-VB-5",
    "statement": "Informasi pada papan atau tampilan digital digunakan secara aktif dalam koordinasi dan pengambilan keputusan pelaksanaan pekerjaan.",
    "recommendation": "Jadikan papan visual sebagai rujukan rapat dan dokumentasi keputusan."
  },
  {
    "dimension": "Visual Management",
    "tool": "Andon / Visual Abnormality Signal",
    "code": "VM-AND-1",
    "statement": "Kondisi yang harus segera diberi tanda peringatan ditetapkan dengan jelas, misalnya masalah keselamatan, mutu, material, peralatan, atau kelancaran pekerjaan.",
    "recommendation": "Definisikan kondisi abnormal yang memerlukan peringatan segera."
  },
  {
    "dimension": "Visual Management",
    "tool": "Andon / Visual Abnormality Signal",
    "code": "VM-AND-2",
    "statement": "Pekerja memiliki kewenangan memberikan tanda peringatan kondisi tidak normal secara cepat tanpa hambatan atau takut disalahkan karena melaporkan masalah.",
    "recommendation": "Berikan kewenangan pekerja untuk memicu peringatan tanpa menyalahkan pelapor."
  },
  {
    "dimension": "Visual Management",
    "tool": "Andon / Visual Abnormality Signal",
    "code": "VM-AND-3",
    "statement": "Tanda peringatan menunjukkan lokasi, jenis, dan status masalah serta diteruskan kepada pihak yang bertanggung jawab menanganinya.",
    "recommendation": "Standarkan sinyal lokasi, jenis, status dan penerima yang bertanggung jawab."
  },
  {
    "dimension": "Visual Management",
    "tool": "Andon / Visual Abnormality Signal",
    "code": "VM-AND-4",
    "statement": "Penanganan tanda peringatan mengikuti ketentuan penanggung jawab, batas waktu tanggap, tindakan awal, dan pihak yang harus dihubungi bila masalah belum dapat diselesaikan.",
    "recommendation": "Tetapkan prosedur respons, batas waktu, tindakan awal dan jalur eskalasi."
  },
  {
    "dimension": "Visual Management",
    "tool": "Andon / Visual Abnormality Signal",
    "code": "VM-AND-5",
    "statement": "Setiap kejadian yang memicu tanda peringatan dicatat bersama waktu tanggap, tindakan penyelesaian, dan penyebab masalah berulang untuk memperbaiki proses kerja.",
    "recommendation": "Catat kejadian, waktu tanggap serta penyebab berulang dan gunakan untuk perbaikan."
  },
  {
    "dimension": "Visual Management",
    "tool": "BIM-enabled Visual Management / 4D BIM",
    "code": "VM-BIM-1",
    "statement": "BIM yang memuat informasi pekerjaan sesuai desain terbaru dapat diakses dan digunakan oleh pelaksana untuk memahami pekerjaan serta kebutuhan koordinasi di lapangan.",
    "recommendation": "Pastikan model BIM terbaru dapat diakses oleh pelaksana dan digunakan untuk koordinasi."
  },
  {
    "dimension": "Visual Management",
    "tool": "BIM-enabled Visual Management / 4D BIM",
    "code": "VM-BIM-2",
    "statement": "BIM tiga dimensi dihubungkan dengan jadwal pekerjaan sehingga urutan pelaksanaan pada setiap lokasi dapat ditampilkan sesuai waktu yang direncanakan.",
    "recommendation": "Hubungkan model 3D dengan jadwal untuk visualisasi urutan waktu-lokasi."
  },
  {
    "dimension": "Visual Management",
    "tool": "BIM-enabled Visual Management / 4D BIM",
    "code": "VM-BIM-3",
    "statement": "Sebelum pekerjaan dimulai, BIM digunakan untuk meninjau cara pelaksanaan, hubungan antarbagian pekerjaan, kebutuhan pengiriman dan penempatan material, serta potensi kendala lapangan.",
    "recommendation": "Gunakan model sebelum pelaksanaan untuk meninjau metode, dependensi, logistik dan kendala."
  },
  {
    "dimension": "Visual Management",
    "tool": "BIM-enabled Visual Management / 4D BIM",
    "code": "VM-BIM-4",
    "statement": "Informasi kemajuan pekerjaan atau masalah aktual di lapangan dihubungkan dengan BIM dan diperbarui secara berkala agar informasi pada model sesuai dengan kondisi pelaksanaan.",
    "recommendation": "Perbarui model dengan progres dan isu aktual secara berkala."
  },
  {
    "dimension": "Visual Management",
    "tool": "BIM-enabled Visual Management / 4D BIM",
    "code": "VM-BIM-5",
    "statement": "Tampilan BIM digunakan dalam koordinasi untuk mengambil keputusan pelaksanaan dan mencatat tindak lanjut yang disepakati.",
    "recommendation": "Gunakan visualisasi BIM dalam rapat dan dokumentasikan keputusan serta tindak lanjut."
  }
];
