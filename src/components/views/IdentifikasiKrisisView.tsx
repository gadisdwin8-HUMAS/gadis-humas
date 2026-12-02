import React, { useState } from 'react';
import { AlertTriangle, ChevronRight, ShieldAlert, ShieldCheck } from 'lucide-react';
import { LaporanKeluhan, LevelKrisis } from '../../types/humas';
import { formatAngka, getLevelKrisisStyle } from '../../utils/format';

interface IdentifikasiKrisisViewProps {
  laporanList: LaporanKeluhan[];
  onSelectLaporan: (laporan: LaporanKeluhan) => void;
  onUpdateKrisis: (id: string, level: LevelKrisis, alasan: string) => void;
}

const LEVELS: LevelKrisis[] = [
  'Bukan Krisis',
  'Waspada',
  'Berpotensi Krisis',
  'Krisis Aktif',
];

export const IdentifikasiKrisisView: React.FC<IdentifikasiKrisisViewProps> = ({
  laporanList,
  onSelectLaporan,
  onUpdateKrisis,
}) => {
  const [filterLevel, setFilterLevel] = useState<'Semua' | LevelKrisis>('Semua');

  const countAktif = laporanList.filter((l) => l.levelKrisis === 'Krisis Aktif').length;
  const countPotensi = laporanList.filter((l) => l.levelKrisis === 'Berpotensi Krisis').length;
  const countWaspada = laporanList.filter((l) => l.levelKrisis === 'Waspada').length;

  const filtered = laporanList.filter(
    (l) => filterLevel === 'Semua' || l.levelKrisis === filterLevel
  );

  return (
    <div className="space-y-5">
      {/* Ringkasan Tingkat Risiko */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <div className="rounded-xl border border-red-200 bg-red-50/40 p-3.5 sm:p-4">
          <div className="text-xs font-medium text-red-800">Krisis Aktif</div>
          <div className="mt-1 font-mono text-2xl font-bold text-red-700 tabular-nums">
            {countAktif}
          </div>
        </div>
        <div className="rounded-xl border border-orange-200 bg-orange-50/40 p-3.5 sm:p-4">
          <div className="text-xs font-medium text-orange-800">Berpotensi Krisis</div>
          <div className="mt-1 font-mono text-2xl font-bold text-orange-700 tabular-nums">
            {countPotensi}
          </div>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 sm:p-4">
          <div className="text-xs font-medium text-amber-800">Status Waspada</div>
          <div className="mt-1 font-mono text-2xl font-bold text-amber-700 tabular-nums">
            {countWaspada}
          </div>
        </div>
      </div>

      {/* Filter Tingkat Risiko */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {(['Semua', ...LEVELS] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setFilterLevel(lvl)}
            className={`min-h-[40px] shrink-0 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              filterLevel === lvl
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Kartu Triase & Penilaian Risiko */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const style = getLevelKrisisStyle(item.levelKrisis);
          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      {item.kode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.kanal}</span>
                    <span aria-hidden="true">·</span>
                    <span>Jangkauan {formatAngka(item.jangkauanEstimasi)}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.judul}</h3>
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.alasanKrisis}
                  </p>
                </div>

                <div className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border px-2.5 py-1 text-xs font-semibold ${style.bg} ${style.border} ${style.text}`}>
                  {item.levelKrisis === 'Bukan Krisis' ? (
                    <ShieldCheck className="h-3.5 w-3.5" />
                  ) : (
                    <ShieldAlert className="h-3.5 w-3.5" />
                  )}
                  <span>{item.levelKrisis}</span>
                </div>
              </div>

              {/* Indikator faktor risiko */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600">
                <span>
                  Kecepatan Viral:{' '}
                  <strong className="font-semibold text-slate-900">
                    {item.faktorRisiko.kecepatanViral}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>
                  Sensitivitas Isu:{' '}
                  <strong className="font-semibold text-slate-900">
                    {item.faktorRisiko.sensitivitasIsu}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>
                  Liputan Media:{' '}
                  <strong className="font-semibold text-slate-900">
                    {item.faktorRisiko.keterlibatanMedia ? 'Ya' : 'Belum'}
                  </strong>
                </span>
              </div>

              {/* Penilaian Cepat + Tombol Detail */}
              <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
                  {LEVELS.map((lvl) => {
                    const active = item.levelKrisis === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() =>
                          onUpdateKrisis(
                            item.id,
                            lvl,
                            item.alasanKrisis ||
                              `Klasifikasi ditetapkan sebagai ${lvl} melalui triase Humas.`
                          )
                        }
                        className={`min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-blue-700 bg-blue-700 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectLaporan(item)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  <AlertTriangle className="h-3.5 w-3.5 text-slate-500" />
                  <span>Detail & Alasan Lengkap</span>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
