import React from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Inbox,
  ShieldAlert,
} from 'lucide-react';
import { DataSentimenHarian, LaporanKeluhan, MenuId } from '../../types/humas';
import {
  formatAngka,
  getLevelKrisisStyle,
  getStatusPenangananStyle,
  isPotensiKrisis,
} from '../../utils/format';
import { SentimentTrendChart } from '../Charts';

interface DashboardUtamaViewProps {
  laporanList: LaporanKeluhan[];
  sentimenHarian: DataSentimenHarian[];
  onSelectLaporan: (laporan: LaporanKeluhan) => void;
  onNavigate: (menu: MenuId) => void;
}

export const DashboardUtamaView: React.FC<DashboardUtamaViewProps> = ({
  laporanList,
  sentimenHarian,
  onSelectLaporan,
  onNavigate,
}) => {
  const totalMasuk = laporanList.length;
  const jumlahPotensiKrisis = laporanList.filter((l) =>
    isPotensiKrisis(l.levelKrisis)
  ).length;
  const jumlahDitangani = laporanList.filter(
    (l) =>
      l.status === 'Sedang Ditangani' ||
      l.status === 'Dalam Verifikasi' ||
      l.status === 'Menunggu Klarifikasi'
  ).length;
  const jumlahSelesai = laporanList.filter((l) => l.status === 'Selesai').length;

  const prioritasList = [...laporanList].sort((a, b) => {
    const score = (l: LaporanKeluhan) => {
      if (l.levelKrisis === 'Krisis Aktif') return 4;
      if (l.levelKrisis === 'Berpotensi Krisis') return 3;
      if (l.levelKrisis === 'Waspada') return 2;
      return 1;
    };
    return score(b) - score(a);
  });

  const sentimenHariIni = sentimenHarian[sentimenHarian.length - 1];

  return (
    <div className="space-y-6">
      {/* Ringkasan KPI Utama - 2 kolom di HP agar jelas & lega, 4 kolom di desktop */}
      <section aria-label="Ringkasan statistik laporan">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('keluhan')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Laporan Masuk</span>
              <Inbox className="h-4 w-4 text-blue-700" />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl tabular-nums">
                {totalMasuk}
              </span>
              <span className="text-xs font-medium text-blue-700">Lihat semua</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('identifikasi')}
            className="flex flex-col justify-between rounded-xl border border-red-200 bg-red-50/40 p-4 text-left transition-colors hover:border-red-300 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-center justify-between text-xs font-medium text-red-800">
              <span>Potensi Krisis</span>
              <ShieldAlert className="h-4 w-4 text-red-700" />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-bold text-red-700 sm:text-3xl tabular-nums">
                {jumlahPotensiKrisis}
              </span>
              <span className="text-xs font-medium text-red-700">Perlu atensi</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('koordinasi')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Sedang Ditangani</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl tabular-nums">
                {jumlahDitangani}
              </span>
              <span className="text-xs font-medium text-slate-600">Dalam proses</span>
            </div>
          </button>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Selesai Ditangani</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl tabular-nums">
                {jumlahSelesai}
              </span>
              <span className="text-xs text-slate-500">Tuntas</span>
            </div>
          </div>
        </div>
      </section>

      {/* Grafik Sentimen Publik + Ringkasan Kondisi Terkini */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 lg:col-span-2">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                Grafik Sentimen Publik
              </h2>
              <p className="text-xs text-slate-500 sm:text-sm">
                Persentase percakapan masyarakat di media sosial selama 7 hari terakhir
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sentimen')}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              <span>Analisis</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <SentimentTrendChart data={sentimenHarian} compact />
        </div>

        {/* Ringkasan Kondisi Hari Ini */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Ringkasan Respons Hari Ini
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Kondisi terkini berdasarkan pemantauan kanal resmi dan media sosial
            </p>

            <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
              <div className="flex items-center justify-between py-3 text-sm">
                <span className="text-slate-600">Sentimen Negatif Hari Ini</span>
                <span className="font-mono font-semibold text-red-700 tabular-nums">
                  {sentimenHariIni.negatif}%
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-sm">
                <span className="text-slate-600">Sentimen Positif Hari Ini</span>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  {sentimenHariIni.positif}%
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-sm">
                <span className="text-slate-600">Total Estimasi Jangkauan</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {formatAngka(
                    laporanList.reduce((acc, item) => acc + item.jangkauanEstimasi, 0)
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-sm">
                <span className="text-slate-600">Kasus Menunggu Klarifikasi</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {laporanList.filter((l) => l.status === 'Menunggu Klarifikasi').length}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('klarifikasi')}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
          >
            Kelola Publikasi Klarifikasi
          </button>
        </div>
      </section>

      {/* Daftar Laporan Prioritas & Keluhan Terbaru */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Daftar Laporan Prioritas
            </h2>
            <p className="text-xs text-slate-500">
              Ketuk laporan untuk melihat detail, menentukan potensi krisis, atau mencatat tindak lanjut
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('keluhan')}
            className="min-h-[40px] shrink-0 text-xs font-semibold text-blue-700 hover:underline"
          >
            Semua Laporan
          </button>
        </div>

        <div className="divide-y divide-slate-200">
          {prioritasList.slice(0, 5).map((item) => {
            const levelStyle = getLevelKrisisStyle(item.levelKrisis);
            const statusStyle = getStatusPenangananStyle(item.status);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectLaporan(item)}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-slate-50 active:bg-slate-100 sm:px-6"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-mono font-medium text-slate-700 tabular-nums">
                      {item.kode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.kanal}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.waktuMasuk}</span>
                  </div>

                  <div className="text-sm font-semibold text-slate-900 sm:text-base">
                    {item.judul}
                  </div>

                  <p className="line-clamp-2 text-xs text-slate-600 sm:text-sm">
                    {item.ringkasan}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                    <span className={`inline-flex items-center gap-1 font-semibold ${levelStyle.text}`}>
                      {isPotensiKrisis(item.levelKrisis) && (
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      )}
                      {item.levelKrisis}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      /
                    </span>
                    <span className={`font-medium ${statusStyle.text}`}>
                      Status: {item.status}
                    </span>
                    <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                      /
                    </span>
                    <span className="hidden text-slate-500 sm:inline">
                      PIC: {item.picUnit}
                    </span>
                  </div>
                </div>

                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
