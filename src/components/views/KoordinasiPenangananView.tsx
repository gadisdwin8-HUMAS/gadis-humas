import React, { useState } from 'react';
import { ChevronRight, MessageSquarePlus, Users } from 'lucide-react';
import { LaporanKeluhan, StatusPenanganan } from '../../types/humas';
import { getLevelKrisisStyle, getStatusPenangananStyle } from '../../utils/format';

interface KoordinasiPenangananViewProps {
  laporanList: LaporanKeluhan[];
  onSelectLaporan: (laporan: LaporanKeluhan) => void;
  onUpdateStatus: (id: string, status: StatusPenanganan, picUnit: string) => void;
}

const STATUS_WORKFLOW: StatusPenanganan[] = [
  'Baru Masuk',
  'Dalam Verifikasi',
  'Sedang Ditangani',
  'Menunggu Klarifikasi',
  'Selesai',
];

export const KoordinasiPenangananView: React.FC<KoordinasiPenangananViewProps> = ({
  laporanList,
  onSelectLaporan,
  onUpdateStatus,
}) => {
  const [hanyaRisikoTinggi, setHanyaRisikoTinggi] = useState(false);

  const kasusAktif = laporanList.filter((l) => {
    if (hanyaRisikoTinggi) {
      return l.levelKrisis === 'Krisis Aktif' || l.levelKrisis === 'Berpotensi Krisis';
    }
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Filter fokus kasus */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-900 sm:text-base">
            Alur Koordinasi Lintas Unit
          </h2>
          <p className="text-xs text-slate-500">
            Pantau penanggung jawab, ubah tahapan penanganan, dan catat tindak lanjut tim.
          </p>
        </div>
        <div className="flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setHanyaRisikoTinggi(false)}
            className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              !hanyaRisikoTinggi
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Semua Kasus ({laporanList.length})
          </button>
          <button
            type="button"
            onClick={() => setHanyaRisikoTinggi(true)}
            className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              hanyaRisikoTinggi
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Prioritas Krisis
          </button>
        </div>
      </div>

      {/* Daftar Kasus Koordinasi */}
      <div className="space-y-3">
        {kasusAktif.map((item) => {
          const levelStyle = getLevelKrisisStyle(item.levelKrisis);
          const statusStyle = getStatusPenangananStyle(item.status);
          const lastLog = item.tindakLanjut[0];

          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-800 tabular-nums">
                      {item.kode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold ${levelStyle.text}`}>{item.levelKrisis}</span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold ${statusStyle.text}`}>{item.status}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.judul}</h3>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-600 shrink-0">
                  <Users className="h-4 w-4 text-slate-400" />
                  <span className="font-medium text-slate-800">{item.picUnit}</span>
                </div>
              </div>

              {/* Tindak lanjut terakhir */}
              {lastLog && (
                <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-slate-500">
                    <span className="font-semibold text-slate-800">Pembaruan Terakhir:</span>
                    <span>{lastLog.petugas}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{lastLog.waktu}</span>
                  </div>
                  <p className="text-sm text-slate-700">{lastLog.catatan}</p>
                </div>
              )}

              {/* Kontrol Status & Buka Detail */}
              <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <label htmlFor={`status-${item.id}`} className="text-xs font-medium text-slate-600 shrink-0">
                    Ubah Status:
                  </label>
                  <select
                    id={`status-${item.id}`}
                    value={item.status}
                    onChange={(e) =>
                      onUpdateStatus(item.id, e.target.value as StatusPenanganan, item.picUnit)
                    }
                    className="min-h-[42px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none sm:flex-initial"
                  >
                    {STATUS_WORKFLOW.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectLaporan(item)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <MessageSquarePlus className="h-4 w-4" />
                  <span>Catat Tindak Lanjut</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
