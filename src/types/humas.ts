export type MenuId =
  | 'dashboard'
  | 'medsos'
  | 'keluhan'
  | 'identifikasi'
  | 'koordinasi'
  | 'klarifikasi'
  | 'sentimen';

export type SumberKanal =
  | 'Instagram'
  | 'X (Twitter)'
  | 'TikTok'
  | 'Facebook'
  | 'WhatsApp Pengaduan'
  | 'Email Resmi'
  | 'Portal Berita';

export type Sentimen = 'Positif' | 'Netral' | 'Negatif';

export type LevelKrisis =
  | 'Bukan Krisis'
  | 'Waspada'
  | 'Berpotensi Krisis'
  | 'Krisis Aktif';

export type StatusPenanganan =
  | 'Baru Masuk'
  | 'Dalam Verifikasi'
  | 'Sedang Ditangani'
  | 'Menunggu Klarifikasi'
  | 'Selesai';

export interface TindakLanjutItem {
  id: string;
  waktu: string;
  petugas: string;
  unit: string;
  catatan: string;
}

export interface FaktorRisiko {
  kecepatanViral: 'Rendah' | 'Sedang' | 'Tinggi';
  sensitivitasIsu: 'Rendah' | 'Sedang' | 'Tinggi';
  keterlibatanMedia: boolean;
}

export interface LaporanKeluhan {
  id: string;
  kode: string;
  judul: string;
  ringkasan: string;
  isiLengkap: string;
  pelapor: string;
  akunPelapor: string;
  kanal: SumberKanal;
  kategori: string;
  lokasi: string;
  waktuMasuk: string;
  sentimen: Sentimen;
  levelKrisis: LevelKrisis;
  alasanKrisis: string;
  status: StatusPenanganan;
  picUnit: string;
  jangkauanEstimasi: number;
  faktorRisiko: FaktorRisiko;
  tindakLanjut: TindakLanjutItem[];
}

export interface PostinganMedsos {
  id: string;
  platform: 'Instagram' | 'X (Twitter)' | 'TikTok' | 'Facebook' | 'Portal Berita';
  penulis: string;
  handle: string;
  waktu: string;
  konten: string;
  sentimen: Sentimen;
  interaksi: number;
  jangkauan: number;
  kataKunci: string;
  sudahDieskalasi: boolean;
  laporanId?: string;
}

export type StatusKlarifikasi = 'Draf' | 'Menunggu Persetujuan' | 'Dipublikasikan';

export interface KlarifikasiItem {
  id: string;
  kode: string;
  laporanId: string;
  judul: string;
  ringkasanIsu: string;
  isiKlarifikasi: string;
  kanalPublikasi: string[];
  juruBicara: string;
  statusPersetujuan: StatusKlarifikasi;
  tanggalDiperbarui: string;
}

export interface DataSentimenHarian {
  hari: string;
  tanggal: string;
  positif: number;
  netral: number;
  negatif: number;
}
