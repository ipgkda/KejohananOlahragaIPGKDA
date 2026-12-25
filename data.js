// Data contoh. Gantikan dengan data sebenar anda (atau sambungkan ke API/Google Sheets).
const SUKAN_DATA = {
  kejohanan: {
    nama: "Kejohanan Olahraga Sekolah 2026",
    tempat: "Stadium Universiti, Sintok",
    mula: "2026-08-04T07:30:00+08:00",
    tamat: "2026-08-08T18:00:00+08:00",
    tutupDaftar: "2026-07-31T12:00:00+08:00",
  },
  acara: [
    { id: 1, nama: "100 Meter", kategori: "L18", hari: "Selasa", masa: "08:00", status: "Selesai" },
    { id: 2, nama: "200 Meter", kategori: "P18", hari: "Selasa", masa: "09:30", status: "Berlangsung" },
    { id: 3, nama: "Lompat Jauh", kategori: "L15", hari: "Rabu", masa: "08:00", status: "Akan Datang" },
    { id: 4, nama: "Lontar Peluru", kategori: "L18", hari: "Rabu", masa: "10:00", status: "Akan Datang" },
    { id: 5, nama: "4 x 100 Meter Relay", kategori: "Terbuka", hari: "Khamis", masa: "16:00", status: "Akan Datang" },
  ],
  keputusan: [
    { acara: "100 Meter L18", tempat: 1, nama: "Ahmad Hafiz", sekolah: "SMK Sultan Abdul Halim", masa: "10.52s" },
    { acara: "100 Meter L18", tempat: 2, nama: "Nur Iman", sekolah: "SMK Tunku Abdul Rahman", masa: "10.71s" },
    { acara: "100 Meter L18", tempat: 3, nama: "Zakuan Irfan", sekolah: "SMK Jitra", masa: "10.84s" },
  ],
  pasukan: [
    { nama: "SMK Sultan Abdul Halim", emas: 5, perak: 3, gangsa: 2 },
    { nama: "SMK Tunku Abdul Rahman", emas: 4, perak: 4, gangsa: 1 },
    { nama: "SMK Jitra", emas: 2, perak: 3, gangsa: 4 },
  ],
  rekod: [
    { acara: "100 Meter L18", pemegang: "Haziq Ikhwan", rekod: "10.45s", tahun: 2024 },
    { acara: "Lompat Jauh L15", pemegang: "Danish Rayyan", rekod: "6.82m", tahun: 2023 },
  ],
  pengumuman: [
    "Pendaftaran peserta dibuka mulai 8 Julai 2026.",
    "Undian lorong akan diumumkan 1 hari sebelum kejohanan.",
  ],
};
