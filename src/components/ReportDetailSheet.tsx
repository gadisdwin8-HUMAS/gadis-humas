import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  MessageSquarePlus,
  Send,
  ShieldAlert,
  User,
  X,
} from 'lucide-react';
import {
  LaporanKeluhan,
  LevelKrisis,
  StatusPenanganan,
} from '../types/humas';
import {
  formatAngka,
  getLevelKrisisStyle,
  getSentimenStyle,
  getStatusPenangananStyle,
} from '../utils/format';

interface ReportDetailSheetProps {
  laporan: LaporanKeluhan | null;
  onClose: () => void;
  onUpdateKrisis: (id: string, level: LevelKrisis, alasan: string) => void;
  onUpdateStatus: (id: string, status: StatusPenanganan, picUnit: string) => void;
  onAddTindakLanjut: (
    id: string,
    petugas: string,
    unit: string,
    catatan: string
  ) => void;
  onCreateKlarifikasi?: (laporan: LaporanKeluhan) => void;
}

const LEVEL_OPTIONS: LevelKrisis[] = [
  'Bukan Krisis',
  'Waspada',
  'Berpotensi Krisis',
  'Krisis Aktif',
];

const STATUS_OPTIONS: StatusPenanganan[] = [
  'Baru Masuk',
  'Dalam Verifikasi',
  'Sedang Ditangani',
  'Menunggu Klarifikasi',
  'Selesai',
];

export const ReportDetailSheet: React.FC<ReportDetailSheetProps> = ({
  laporan,
  onClose,
  onUpdateKrisis,
  onUpdateStatus,
  onAddTindakLanjut,
  onCreateKlarifikasi,
}) => {
  const [levelInput, setLevelInput] = useState<LevelKrisis>('Bukan Krisis');
  const [alasanInput, setAlasanInput] = useState('');
  const [statusInput, setStatusInput] = useState<StatusPenanganan>('Baru Masuk');
  const [picInput, setPicInput] = useState('');

  const [petugas, setPetugas] = useState('Sari Wulandari');
  const [unit, setUnit] = useState('Koordinator Humas');
  const [catatan, setCatatan] = useState('');
  const [savedNote, setSavedNote] = useState<string | null>(null);

  useEffect(() => {
    if (laporan) {
      setLevelInput(laporan.levelKrisis);
      setAlasanInput(laporan.alasanKrisis);
      setStatusInput(laporan.status);
      setPicInput(laporan.picUnit);
      setCatatan('');
      setSavedNote(null);
    }
  }, [laporan]);

  if (!laporan) return null;

  const krisisStyle = getLevelKrisisStyle(laporan.levelKrisis);
  const statusStyle = getStatusPenangananStyle(laporan.status);
  const sentimenStyle = getSentimenStyle(laporan.sentimen);

  const showFeedback = (msg: string) => {
    setSavedNote(msg);
    setTimeout(() => setSavedNote(null), 2600);
  };

  const handleSaveKrisis = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateKrisis(laporan.id, levelInput, alasanInput.trim());
    showFeedback('Penilaian potensi krisis diperbarui.');
  };

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStatus(laporan.id, statusInput, picInput.trim() || 'Tim Humas');
    showFeedback('Status penanganan dan unit penanggung jawab disimpan.');
  };

  const handleSubmitTindakLanjut = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catatan.trim()) return;
    onAddTindakLanjut(
      laporan.id,
      petugas.trim() || 'Petugas Humas',
      unit.trim() || 'Tim Humas',
      catatan.trim()
    );
    setCatatan('');
    showFeedback('Catatan tindak lanjut berhasil ditambahkan.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-slate-950/50 backdrop-blur-[2px] lg:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-laporan-title"
    >
      {/* Click outside overlay */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Sheet container: Bottom sheet on mobile, right drawer on desktop */}
      <div className="relative z-10 flex max-h-[92dvh] w-full flex-col rounded-t-2xl bg-white shadow-2xl lg:h-full lg:max-h-full lg:max-w-2xl lg:rounded-none lg:rounded-l-2xl">
        {/* Mobile drag affordance */}
        <div className="flex justify-center pt-2.5 pb-1 lg:hidden">
          <div className="h-1.5 w-10 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        {/* Sticky top header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <span className="font-mono font-medium text-slate-700 tabular-nums">
                {laporan.kode}
              </span>
              <span aria-hidden="true">·</span>
              <span>{laporan.kanal}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{laporan.waktuMasuk}</span>
            </div>
            <h2
              id="detail-laporan-title"
              className="mt-1 text-base font-bold text-slate-900 sm:text-lg"
            >
              {laporan.judul}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail laporan"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Feedback notification */}
        {savedNote && (
          <div className="flex items-center gap-2 border-b border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800 sm:px-6">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>{savedNote}</span>
          </div>
        )}

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6 sm:px-6">
          {/* Status & Metadata Strip */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className={`rounded-xl border p-3 ${krisisStyle.bg} ${krisisStyle.border}`}>
              <div className="text-xs text-slate-600">Tingkat Risiko</div>
              <div className={`mt-1 flex items-center gap-1.5 text-sm font-semibold ${krisisStyle.text}`}>
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{laporan.levelKrisis}</span>
              </div>
            </div>
            <div className={`rounded-xl border p-3 ${statusStyle.bg} ${statusStyle.border}`}>
              <div className="text-xs text-slate-600">Status Penanganan</div>
              <div className={`mt-1 flex items-center gap-1.5 text-sm font-semibold ${statusStyle.text}`}>
                <Clock className="h-4 w-4 shrink-0" />
                <span>{laporan.status}</span>
              </div>
            </div>
            <div className={`rounded-xl border p-3 ${sentimenStyle.bg} ${sentimenStyle.border}`}>
              <div className="text-xs text-slate-600">Sentimen Publik</div>
              <div className={`mt-1 text-sm font-semibold ${sentimenStyle.text}`}>
                {laporan.sentimen} · {formatAngka(laporan.jangkauanEstimasi)} jangkauan
              </div>
            </div>
          </div>

          {/* Detail Isi Laporan */}
          <section className="space-y-3 border-b border-slate-200 pb-6">
            <h3 className="text-sm font-semibold text-slate-900">Rincian Keluhan & Sumber</h3>
            <p className="text-sm leading-relaxed text-slate-700">{laporan.isiLengkap}</p>
            <div className="grid grid-cols-1 gap-2 pt-1 text-xs text-slate-600 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  Pelapor: <strong className="font-medium text-slate-900">{laporan.pelapor}</strong> ({laporan.akunPelapor})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  Lokasi: <strong className="font-medium text-slate-900">{laporan.lokasi}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  Kategori: <strong className="font-medium text-slate-900">{laporan.kategori}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  Faktor Viral: <strong className="font-medium text-slate-900">{laporan.faktorRisiko.kecepatanViral}</strong> · Media:{' '}
                  <strong className="font-medium text-slate-900">
                    {laporan.faktorRisiko.keterlibatanMedia ? 'Sudah Diliput' : 'Belum'}
                  </strong>
                </span>
              </div>
            </div>
          </section>

          {/* Penentuan Potensi Krisis */}
          <section className="space-y-3 border-b border-slate-200 pb-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Penentuan Potensi Krisis
              </h3>
            </div>
            <form onSubmit={handleSaveKrisis} className="space-y-3">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {LEVEL_OPTIONS.map((opt) => {
                  const selected = levelInput === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setLevelInput(opt)}
                      className={`min-h-[44px] rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors text-center ${
                        selected
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              <div>
                <label
                  htmlFor="alasan-krisis"
                  className="mb-1 block text-xs font-medium text-slate-700"
                >
                  Alasan & Pertimbangan Klasifikasi
                </label>
                <textarea
                  id="alasan-krisis"
                  rows={2}
                  value={alasanInput}
                  onChange={(e) => setAlasanInput(e.target.value)}
                  placeholder="Jelaskan dampak isu, kecepatan penyebaran, atau potensi eskalasi media..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Simpan Penilaian Krisis
                </button>
              </div>
            </form>
          </section>

          {/* Pemantauan Status Penanganan */}
          <section className="space-y-3 border-b border-slate-200 pb-6">
            <h3 className="text-sm font-semibold text-slate-900">
              Status Penanganan & Unit Penanggung Jawab
            </h3>
            <form onSubmit={handleSaveStatus} className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="status-penanganan"
                    className="mb-1 block text-xs font-medium text-slate-700"
                  >
                    Status Saat Ini
                  </label>
                  <select
                    id="status-penanganan"
                    value={statusInput}
                    onChange={(e) => setStatusInput(e.target.value as StatusPenanganan)}
                    className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="pic-unit"
                    className="mb-1 block text-xs font-medium text-slate-700"
                  >
                    Unit / PIC Penanggung Jawab
                  </label>
                  <input
                    id="pic-unit"
                    type="text"
                    value={picInput}
                    onChange={(e) => setPicInput(e.target.value)}
                    placeholder="Contoh: Tim Humas & Divisi TI"
                    className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                {onCreateKlarifikasi && (
                  <button
                    type="button"
                    onClick={() => onCreateKlarifikasi(laporan)}
                    className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Siapkan Draf Klarifikasi
                  </button>
                )}
                <button
                  type="submit"
                  className="ml-auto min-h-[44px] rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Perbarui Status
                </button>
              </div>
            </form>
          </section>

          {/* Kronologi & Tambah Catatan Tindak Lanjut */}
          <section className="space-y-4 pb-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Catatan Tindak Lanjut ({laporan.tindakLanjut.length})
              </h3>
            </div>

            {/* Form catat tindak lanjut */}
            <form
              onSubmit={handleSubmitTindakLanjut}
              className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <MessageSquarePlus className="h-4 w-4 text-blue-700" />
                <span>Catat Tindak Lanjut Baru</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={petugas}
                  onChange={(e) => setPetugas(e.target.value)}
                  placeholder="Nama petugas"
                  aria-label="Nama petugas"
                  className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="Unit kerja"
                  aria-label="Unit kerja"
                  className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <textarea
                rows={2}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Tuliskan langkah koordinasi, verifikasi, atau respons yang dilakukan..."
                aria-label="Catatan tindak lanjut"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!catatan.trim()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Simpan Tindak Lanjut</span>
                </button>
              </div>
            </form>

            {/* Daftar riwayat tindak lanjut */}
            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {laporan.tindakLanjut.map((item) => (
                <div key={item.id} className="py-3.5 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{item.petugas}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.unit}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.waktu}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">{item.catatan}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
