import React from 'react';
import { KlarifikasiItem, LaporanKeluhan, DataSentimenHarian } from '../../types/humas';
import { ChannelSentimentBreakdown, SentimentTrendChart } from '../Charts';

interface MonitoringSentimenViewProps {
  sentimenHarian: DataSentimenHarian[];
  laporanList: LaporanKeluhan[];
  klarifikasiList: KlarifikasiItem[];
}

const CHANNEL_BREAKDOWN = [
  { kanal: 'X (Twitter)', positif: 22, netral: 28, negatif: 50, totalSebutan: 1420 },
  { kanal: 'Instagram', positif: 41, netral: 31, negatif: 28, totalSebutan: 980 },
  { kanal: 'TikTok', positif: 19, netral: 24, negatif: 57, totalSebutan: 1150 },
  { kanal: 'Facebook', positif: 35, netral: 37, negatif: 28, totalSebutan: 410 },
  { kanal: 'Portal Berita', positif: 30, netral: 48, negatif: 22, totalSebutan: 165 },
];

export const MonitoringSentimenView: React.FC<MonitoringSentimenViewProps> = ({
  sentimenHarian,
  laporanList,
  klarifikasiList,
}) => {
  const totalKasus = laporanList.length;
  const totalSelesai = laporanList.filter((l) => l.status === 'Selesai').length;
  const totalKlarifikasiTayang = klarifikasiList.filter(
    (k) => k.statusPersetujuan === 'Dipublikasikan'
  ).length;

  const rataPositif = Math.round(
    sentimenHarian.reduce((sum, d) => sum + d.positif, 0) / sentimenHarian.length
  );
  const rataNegatif = Math.round(
    sentimenHarian.reduce((sum, d) => sum + d.negatif, 0) / sentimenHarian.length
  );

  return (
    <div className="space-y-6">
      {/* KPI Evaluasi Respons */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Rata-rata Sentimen Positif</div>
          <div className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
            {rataPositif}%
          </div>
          <div className="mt-1 text-xs text-slate-500">7 hari terakhir</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Rata-rata Sentimen Negatif</div>
          <div className="mt-1 font-mono text-2xl font-bold text-red-700 tabular-nums">
            {rataNegatif}%
          </div>
          <div className="mt-1 text-xs text-slate-500">7 hari terakhir</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Klarifikasi Dipublikasikan</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {totalKlarifikasiTayang}
          </div>
          <div className="mt-1 text-xs text-slate-500">Dari {klarifikasiList.length} naskah</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Tingkat Penyelesaian</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {totalKasus > 0 ? Math.round((totalSelesai / totalKasus) * 100) : 0}%
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {totalSelesai} dari {totalKasus} laporan
          </div>
        </div>
      </div>

      {/* Grafik Tren & Rincian per Kanal */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 lg:col-span-3">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Tren Sentimen Publik Harian
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Perbandingan respons publik sebelum dan sesudah klarifikasi disampaikan
            </p>
          </div>
          <SentimentTrendChart data={sentimenHarian} />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 lg:col-span-2">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Sentimen per Kanal Media
            </h2>
            <p className="text-xs text-slate-500">
              Sebaran sentimen berdasarkan sumber percakapan
            </p>
          </div>
          <ChannelSentimentBreakdown items={CHANNEL_BREAKDOWN} />
        </div>
      </div>
    </div>
  );
};
