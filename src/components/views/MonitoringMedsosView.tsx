import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { LaporanKeluhan, PostinganMedsos, Sentimen } from '../../types/humas';
import { formatAngka, getSentimenStyle } from '../../utils/format';

interface MonitoringMedsosViewProps {
  posts: PostinganMedsos[];
  laporanList: LaporanKeluhan[];
  onEskalasi: (post: PostinganMedsos) => void;
  onSelectLaporan: (laporan: LaporanKeluhan) => void;
}

const PLATFORMS = ['Semua', 'Instagram', 'X (Twitter)', 'TikTok', 'Facebook', 'Portal Berita'] as const;

export const MonitoringMedsosView: React.FC<MonitoringMedsosViewProps> = ({
  posts,
  laporanList,
  onEskalasi,
  onSelectLaporan,
}) => {
  const [platformFilter, setPlatformFilter] = useState<string>('Semua');
  const [sentimenFilter, setSentimenFilter] = useState<'Semua' | Sentimen>('Semua');
  const [query, setQuery] = useState('');

  const filteredPosts = posts.filter((p) => {
    const matchPlatform = platformFilter === 'Semua' || p.platform === platformFilter;
    const matchSentimen = sentimenFilter === 'Semua' || p.sentimen === sentimenFilter;
    const matchQuery =
      !query.trim() ||
      p.konten.toLowerCase().includes(query.toLowerCase()) ||
      p.penulis.toLowerCase().includes(query.toLowerCase()) ||
      p.kataKunci.toLowerCase().includes(query.toLowerCase());
    return matchPlatform && matchSentimen && matchQuery;
  });

  const jumlahNegatif = posts.filter((p) => p.sentimen === 'Negatif').length;
  const totalJangkauan = posts.reduce((acc, p) => acc + p.jangkauan, 0);

  return (
    <div className="space-y-5">
      {/* Ringkasan Pantauan Medsos */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Unggahan Terpantau</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {posts.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Sentimen Negatif</div>
          <div className="mt-1 font-mono text-2xl font-bold text-red-700 tabular-nums">
            {jumlahNegatif}
          </div>
        </div>
        <div className="col-span-2 rounded-xl border border-slate-200 bg-white p-4 sm:col-span-1">
          <div className="text-xs text-slate-500">Estimasi Total Jangkauan</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {formatAngka(totalJangkauan)}
          </div>
        </div>
      </div>

      {/* Filter & Pencarian */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kata kunci, akun, atau isi unggahan..."
              aria-label="Cari unggahan media sosial"
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pr-3 pl-9 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 overflow-x-auto">
            {(['Semua', 'Negatif', 'Netral', 'Positif'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSentimenFilter(s)}
                className={`min-h-[36px] shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  sentimenFilter === s
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Platform horizontal scroll tabs on mobile */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {PLATFORMS.map((plat) => (
            <button
              key={plat}
              type="button"
              onClick={() => setPlatformFilter(plat)}
              className={`min-h-[38px] shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                platformFilter === plat
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {plat}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar Unggahan Media Sosial */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-900">
            Tidak ada unggahan yang sesuai dengan filter saat ini.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Ubah kata kunci pencarian atau pilih platform lain untuk melihat hasil pantauan.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {filteredPosts.map((post) => {
            const sentStyle = getSentimenStyle(post.sentimen);
            const linkedLaporan = post.laporanId
              ? laporanList.find((l) => l.id === post.laporanId)
              : undefined;

            return (
              <article key={post.id} className="space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{post.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700">{post.penulis}</span>
                    <span>({post.handle})</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.waktu}</span>
                  </div>
                  <span className={`text-xs font-semibold ${sentStyle.text}`}>
                    Sentimen {post.sentimen}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-800">{post.konten}</p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 tabular-nums">
                    <span>{formatAngka(post.interaksi)} interaksi</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatAngka(post.jangkauan)} jangkauan</span>
                    <span aria-hidden="true">·</span>
                    <span>Topik: {post.kataKunci}</span>
                  </div>

                  {post.sudahDieskalasi && linkedLaporan ? (
                    <button
                      type="button"
                      onClick={() => onSelectLaporan(linkedLaporan)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                      <span>Tercatat ({linkedLaporan.kode})</span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onEskalasi(post)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
                    >
                      <ShieldAlert className="h-4 w-4" />
                      <span>Jadikan Laporan Keluhan</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
