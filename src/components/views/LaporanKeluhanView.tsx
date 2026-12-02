import React, { useState } from 'react';
import { ChevronRight, Plus, Search } from 'lucide-react';
import { LaporanKeluhan, StatusPenanganan } from '../../types/humas';
import {
  formatAngka,
  getLevelKrisisStyle,
  getStatusPenangananStyle,
} from '../../utils/format';

interface LaporanKeluhanViewProps {
  laporanList: LaporanKeluhan[];
  onSelectLaporan: (laporan: LaporanKeluhan) => void;
  onOpenNewModal: () => void;
}

const STATUS_FILTERS: Array<'Semua' | StatusPenanganan> = [
  'Semua',
  'Baru Masuk',
  'Dalam Verifikasi',
  'Sedang Ditangani',
  'Menunggu Klarifikasi',
  'Selesai',
];

export const LaporanKeluhanView: React.FC<LaporanKeluhanViewProps> = ({
  laporanList,
  onSelectLaporan,
  onOpenNewModal,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | StatusPenanganan>('Semua');

  const filtered = laporanList.filter((l) => {
    const matchStatus = statusFilter === 'Semua' || l.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      l.judul.toLowerCase().includes(search.toLowerCase()) ||
      l.kode.toLowerCase().includes(search.toLowerCase()) ||
      l.pelapor.toLowerCase().includes(search.toLowerCase()) ||
      l.kanal.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-5">
      {/* Search + Action Bar */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode laporan, judul keluhan, pelapor, atau kanal..."
              aria-label="Cari laporan keluhan"
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pr-3 pl-9 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onOpenNewModal}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          >
            <Plus className="h-4 w-4" />
            <span>Catat Laporan Baru</span>
          </button>
        </div>

        {/* Filter Status horizontal scroll */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`min-h-[38px] shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                statusFilter === st
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-900">
            Belum ada laporan keluhan yang cocok
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Coba bersihkan kata kunci pencarian atau catat laporan keluhan baru.
          </p>
          <button
            type="button"
            onClick={onOpenNewModal}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <Plus className="h-4 w-4" />
            <span>Catat Laporan Pertama</span>
          </button>
        </div>
      ) : (
        <>
          {/* Mobile List View (< lg) - Tap friendly cards */}
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white lg:hidden">
            {filtered.map((item) => {
              const levelStyle = getLevelKrisisStyle(item.levelKrisis);
              const statusStyle = getStatusPenangananStyle(item.status);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectLaporan(item)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors active:bg-slate-100"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                      <span className="font-mono font-medium text-slate-700 tabular-nums">
                        {item.kode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.kanal}</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900">{item.judul}</div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className={`font-semibold ${levelStyle.text}`}>
                        {item.levelKrisis}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        /
                      </span>
                      <span className={`font-medium ${statusStyle.text}`}>{item.status}</span>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
                </button>
              );
            })}
          </div>

          {/* Desktop High-Density Table (>= lg) */}
          <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white lg:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5">Kode & Waktu</th>
                  <th className="px-5 py-3.5">Pokok Keluhan</th>
                  <th className="px-5 py-3.5">Kanal</th>
                  <th className="px-5 py-3.5">Potensi Krisis</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Jangkauan</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((item) => {
                  const levelStyle = getLevelKrisisStyle(item.levelKrisis);
                  const statusStyle = getStatusPenangananStyle(item.status);
                  return (
                    <tr
                      key={item.id}
                      onClick={() => onSelectLaporan(item)}
                      className="cursor-pointer transition-colors hover:bg-slate-50"
                    >
                      <td className="px-5 py-3.5 align-top">
                        <div className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                          {item.kode}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                          {item.waktuMasuk}
                        </div>
                      </td>
                      <td className="max-w-md px-5 py-3.5 align-top">
                        <div className="font-semibold text-slate-900">{item.judul}</div>
                        <div className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                          {item.pelapor} · {item.kategori}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 align-top text-xs text-slate-700 whitespace-nowrap">
                        {item.kanal}
                      </td>
                      <td className="px-5 py-3.5 align-top whitespace-nowrap">
                        <span className={`text-xs font-semibold ${levelStyle.text}`}>
                          {item.levelKrisis}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 align-top whitespace-nowrap">
                        <span className={`text-xs font-medium ${statusStyle.text}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right align-top font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        {formatAngka(item.jangkauanEstimasi)}
                      </td>
                      <td className="px-5 py-3.5 text-right align-top whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectLaporan(item);
                          }}
                          className="text-xs font-semibold text-blue-700 hover:underline"
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
