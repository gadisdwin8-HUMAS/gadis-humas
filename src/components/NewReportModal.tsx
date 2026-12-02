import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  LaporanKeluhan,
  LevelKrisis,
  Sentimen,
  SumberKanal,
} from '../types/humas';
import { waktuSekarangWIB } from '../utils/format';

interface NewReportModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (laporan: LaporanKeluhan) => void;
}

const KANAL_LIST: SumberKanal[] = [
  'Instagram',
  'X (Twitter)',
  'TikTok',
  'Facebook',
  'WhatsApp Pengaduan',
  'Email Resmi',
  'Portal Berita',
];

export const NewReportModal: React.FC<NewReportModalProps> = ({
  open,
  onClose,
  onSubmit,
}) => {
  const [judul, setJudul] = useState('');
  const [kanal, setKanal] = useState<SumberKanal>('WhatsApp Pengaduan');
  const [pelapor, setPelapor] = useState('');
  const [akunPelapor, setAkunPelapor] = useState('');
  const [kategori, setKategori] = useState('Gangguan Sistem & Layanan');
  const [lokasi, setLokasi] = useState('');
  const [sentimen, setSentimen] = useState<Sentimen>('Negatif');
  const [levelKrisis, setLevelKrisis] = useState<LevelKrisis>('Waspada');
  const [isiLengkap, setIsiLengkap] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim() || !isiLengkap.trim()) return;

    const nomor = Math.floor(10 + Math.random() * 89);
    const waktu = waktuSekarangWIB();
    const baru: LaporanKeluhan = {
      id: `lap-${Date.now()}`,
      kode: `KLS-2411-${nomor}`,
      judul: judul.trim(),
      ringkasan: isiLengkap.trim().slice(0, 140) + (isiLengkap.length > 140 ? '...' : ''),
      isiLengkap: isiLengkap.trim(),
      pelapor: pelapor.trim() || 'Masyarakat Umum',
      akunPelapor: akunPelapor.trim() || '-',
      kanal,
      kategori,
      lokasi: lokasi.trim() || 'Nasional',
      waktuMasuk: waktu,
      sentimen,
      levelKrisis,
      alasanKrisis:
        levelKrisis === 'Berpotensi Krisis' || levelKrisis === 'Krisis Aktif'
          ? 'Ditandai saat penerimaan laporan karena berpotensi memengaruhi reputasi atau layanan publik luas.'
          : 'Penilaian awal oleh petugas penerima laporan.',
      status: 'Baru Masuk',
      picUnit: 'Tim Pemantauan Humas',
      jangkauanEstimasi: kanal === 'WhatsApp Pengaduan' || kanal === 'Email Resmi' ? 1200 : 8500,
      faktorRisiko: {
        kecepatanViral: levelKrisis === 'Krisis Aktif' ? 'Tinggi' : 'Sedang',
        sensitivitasIsu: sentimen === 'Negatif' ? 'Tinggi' : 'Rendah',
        keterlibatanMedia: kanal === 'Portal Berita',
      },
      tindakLanjut: [
        {
          id: `tl-${Date.now()}`,
          waktu,
          petugas: 'Operator Humas',
          unit: 'Layanan Pengaduan',
          catatan: 'Laporan keluhan dicatat ke dalam sistem pemantauan.',
        },
      ],
    };

    onSubmit(baru);
    setJudul('');
    setPelapor('');
    setAkunPelapor('');
    setLokasi('');
    setIsiLengkap('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-tambah-laporan"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex max-h-[92dvh] w-full max-w-xl flex-col rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
          <div className="h-1.5 w-10 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 sm:px-6">
          <h2 id="modal-tambah-laporan" className="text-base font-bold text-slate-900 sm:text-lg">
            Catat Laporan Keluhan Baru
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
          <div>
            <label htmlFor="judul-laporan" className="mb-1 block text-xs font-semibold text-slate-700">
              Judul / Pokok Keluhan *
            </label>
            <input
              id="judul-laporan"
              type="text"
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Contoh: Kendala akses formulir pengajuan online"
              className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="kanal-laporan" className="mb-1 block text-xs font-semibold text-slate-700">
                Kanal Masuk
              </label>
              <select
                id="kanal-laporan"
                value={kanal}
                onChange={(e) => setKanal(e.target.value as SumberKanal)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {KANAL_LIST.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="kategori-laporan" className="mb-1 block text-xs font-semibold text-slate-700">
                Kategori Isu
              </label>
              <select
                id="kategori-laporan"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="Gangguan Sistem & Layanan">Gangguan Sistem & Layanan</option>
                <option value="Disinformasi & Reputasi">Disinformasi & Reputasi</option>
                <option value="Fasilitas & Pelayanan Tatap Muka">Fasilitas & Pelayanan Tatap Muka</option>
                <option value="Kendala Teknis Aplikasi">Kendala Teknis Aplikasi</option>
                <option value="Informasi Layanan">Informasi Layanan</option>
                <option value="Hubungan Media & Pers">Hubungan Media & Pers</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="nama-pelapor" className="mb-1 block text-xs font-semibold text-slate-700">
                Nama Pelapor
              </label>
              <input
                id="nama-pelapor"
                type="text"
                value={pelapor}
                onChange={(e) => setPelapor(e.target.value)}
                placeholder="Nama warga / akun"
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="lokasi-laporan" className="mb-1 block text-xs font-semibold text-slate-700">
                Wilayah / Unit Terkait
              </label>
              <input
                id="lokasi-laporan"
                type="text"
                value={lokasi}
                onChange={(e) => setLokasi(e.target.value)}
                placeholder="Contoh: Cabang Timur / Nasional"
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="sentimen-awal" className="mb-1 block text-xs font-semibold text-slate-700">
                Sentimen Awal
              </label>
              <select
                id="sentimen-awal"
                value={sentimen}
                onChange={(e) => setSentimen(e.target.value as Sentimen)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="Negatif">Negatif</option>
                <option value="Netral">Netral</option>
                <option value="Positif">Positif</option>
              </select>
            </div>
            <div>
              <label htmlFor="level-awal" className="mb-1 block text-xs font-semibold text-slate-700">
                Penilaian Awal Potensi Krisis
              </label>
              <select
                id="level-awal"
                value={levelKrisis}
                onChange={(e) => setLevelKrisis(e.target.value as LevelKrisis)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="Bukan Krisis">Bukan Krisis</option>
                <option value="Waspada">Waspada</option>
                <option value="Berpotensi Krisis">Berpotensi Krisis</option>
                <option value="Krisis Aktif">Krisis Aktif</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="isi-keluhan" className="mb-1 block text-xs font-semibold text-slate-700">
              Kronologi / Isi Keluhan Lengkap *
            </label>
            <textarea
              id="isi-keluhan"
              required
              rows={3}
              value={isiLengkap}
              onChange={(e) => setIsiLengkap(e.target.value)}
              placeholder="Tuliskan detail keluhan masyarakat yang diterima..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Simpan Laporan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
