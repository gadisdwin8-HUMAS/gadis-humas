import React, { useState } from 'react';
import { Check, Copy, Megaphone, Plus, Send, X } from 'lucide-react';
import {
  KlarifikasiItem,
  LaporanKeluhan,
  StatusKlarifikasi,
} from '../../types/humas';
import { getStatusKlarifikasiStyle, waktuSekarangWIB } from '../../utils/format';

interface PublikasiKlarifikasiViewProps {
  klarifikasiList: KlarifikasiItem[];
  laporanList: LaporanKeluhan[];
  onAddKlarifikasi: (item: KlarifikasiItem) => void;
  onUpdateKlarifikasi: (id: string, updates: Partial<KlarifikasiItem>) => void;
}

export const PublikasiKlarifikasiView: React.FC<PublikasiKlarifikasiViewProps> = ({
  klarifikasiList,
  laporanList,
  onAddKlarifikasi,
  onUpdateKlarifikasi,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const [laporanId, setLaporanId] = useState(laporanList[0]?.id ?? '');
  const [judul, setJudul] = useState('');
  const [juruBicara, setJuruBicara] = useState('Sari Wulandari (Kepala Bagian Humas)');
  const [isiKlarifikasi, setIsiKlarifikasi] = useState('');
  const [kanalPublikasi, setKanalPublikasi] = useState<string[]>([
    'Instagram',
    'X (Twitter)',
  ]);

  const handleCopy = async (item: KlarifikasiItem) => {
    try {
      await navigator.clipboard.writeText(`${item.judul}\n\n${item.isiKlarifikasi}`);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const toggleKanal = (k: string) => {
    setKanalPublikasi((prev) =>
      prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim() || !isiKlarifikasi.trim()) return;
    const related = laporanList.find((l) => l.id === laporanId);
    const baru: KlarifikasiItem = {
      id: `klr-${Date.now()}`,
      kode: `KLR-2411-${Math.floor(10 + Math.random() * 89)}`,
      laporanId,
      judul: judul.trim(),
      ringkasanIsu: related ? related.judul : 'Isu komunikasi publik',
      isiKlarifikasi: isiKlarifikasi.trim(),
      kanalPublikasi: kanalPublikasi.length > 0 ? kanalPublikasi : ['Siaran Pers Resmi'],
      juruBicara: juruBicara.trim() || 'Tim Humas',
      statusPersetujuan: 'Draf',
      tanggalDiperbarui: waktuSekarangWIB(),
    };
    onAddKlarifikasi(baru);
    setJudul('');
    setIsiKlarifikasi('');
    setShowCreate(false);
  };

  return (
    <div className="space-y-5">
      {/* Header Aksi */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-900 sm:text-base">
            Rilis Resmi & Klarifikasi Publik
          </h2>
          <p className="text-xs text-slate-500">
            Susun pernyataan resmi, tinjau persetujuan pimpinan, dan publikasikan ke kanal Humas.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
        >
          {showCreate ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{showCreate ? 'Tutup Form Draf' : 'Buat Draf Klarifikasi'}</span>
        </button>
      </div>

      {/* Form Pembuatan Draf Baru */}
      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="space-y-4 rounded-xl border border-blue-200 bg-white p-4 sm:p-6"
        >
          <h3 className="text-sm font-bold text-slate-900">Susun Draf Klarifikasi Baru</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="kasus-terkait" className="mb-1 block text-xs font-medium text-slate-700">
                Laporan Terkait
              </label>
              <select
                id="kasus-terkait"
                value={laporanId}
                onChange={(e) => setLaporanId(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {laporanList.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.kode} — {l.judul}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="jubir" className="mb-1 block text-xs font-medium text-slate-700">
                Juru Bicara / Penanggung Jawab
              </label>
              <input
                id="jubir"
                type="text"
                value={juruBicara}
                onChange={(e) => setJuruBicara(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="judul-klarifikasi" className="mb-1 block text-xs font-medium text-slate-700">
              Judul Pernyataan / Siaran Pers *
            </label>
            <input
              id="judul-klarifikasi"
              type="text"
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Contoh: Penjelasan Resmi Terkait Pemulihan Layanan Daring"
              className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-medium text-slate-700">
              Kanal Sasaran Publikasi
            </span>
            <div className="flex flex-wrap gap-2">
              {['Instagram', 'X (Twitter)', 'TikTok', 'Situs Web Resmi', 'Siaran Pers'].map(
                (k) => {
                  const selected = kanalPublikasi.includes(k);
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => toggleKanal(k)}
                      className={`min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {k}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div>
            <label htmlFor="isi-klarifikasi" className="mb-1 block text-xs font-medium text-slate-700">
              Naskah Klarifikasi Resmi *
            </label>
            <textarea
              id="isi-klarifikasi"
              required
              rows={4}
              value={isiKlarifikasi}
              onChange={(e) => setIsiKlarifikasi(e.target.value)}
              placeholder="Tuliskan pernyataan resmi yang faktual, empatik, dan mudah dipahami publik..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="min-h-[44px] rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-lg bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              Simpan Draf
            </button>
          </div>
        </form>
      )}

      {/* Daftar Naskah Klarifikasi */}
      <div className="space-y-3">
        {klarifikasiList.map((item) => {
          const stStyle = getStatusKlarifikasiStyle(item.statusPersetujuan);
          const isCopied = copiedId === item.id;

          return (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3.5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-800 tabular-nums">
                      {item.kode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.juruBicara}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.tanggalDiperbarui}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.judul}</h3>
                </div>
                <span
                  className={`inline-flex shrink-0 self-start rounded-md border px-2.5 py-1 text-xs font-semibold ${stStyle.bg} ${stStyle.border} ${stStyle.text}`}
                >
                  {item.statusPersetujuan}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-700">{item.isiKlarifikasi}</p>

              <div className="text-xs text-slate-500">
                Kanal sasaran:{' '}
                <span className="font-medium text-slate-800">
                  {item.kanalPublikasi.join(' · ')}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <label htmlFor={`klr-status-${item.id}`} className="text-xs font-medium text-slate-600">
                    Status Rilis:
                  </label>
                  <select
                    id={`klr-status-${item.id}`}
                    value={item.statusPersetujuan}
                    onChange={(e) =>
                      onUpdateKlarifikasi(item.id, {
                        statusPersetujuan: e.target.value as StatusKlarifikasi,
                        tanggalDiperbarui: waktuSekarangWIB(),
                      })
                    }
                    className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="Draf">Draf</option>
                    <option value="Menunggu Persetujuan">Menunggu Persetujuan</option>
                    <option value="Dipublikasikan">Dipublikasikan</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Naskah</span>
                      </>
                    )}
                  </button>

                  {item.statusPersetujuan !== 'Dipublikasikan' ? (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateKlarifikasi(item.id, {
                          statusPersetujuan: 'Dipublikasikan',
                          tanggalDiperbarui: waktuSekarangWIB(),
                        })
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Publikasikan Sekarang</span>
                    </button>
                  ) : (
                    <span className="inline-flex min-h-[42px] items-center gap-1.5 px-2 text-xs font-semibold text-emerald-700">
                      <Megaphone className="h-3.5 w-3.5" />
                      <span>Sudah Tayang</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
