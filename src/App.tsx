import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  INITIAL_KLARIFIKASI,
  INITIAL_LAPORAN,
  INITIAL_MEDSOS,
  INITIAL_SENTIMEN_HARIAN,
} from './data/initialData';
import {
  KlarifikasiItem,
  LaporanKeluhan,
  LevelKrisis,
  MenuId,
  PostinganMedsos,
  StatusPenanganan,
} from './types/humas';
import { isPotensiKrisis, waktuSekarangWIB } from './utils/format';
import {
  DesktopSidebar,
  MobileBottomNav,
  TopHeader,
} from './components/Navigation';
import { ReportDetailSheet } from './components/ReportDetailSheet';
import { NewReportModal } from './components/NewReportModal';
import { DashboardUtamaView } from './components/views/DashboardUtamaView';
import { MonitoringMedsosView } from './components/views/MonitoringMedsosView';
import { LaporanKeluhanView } from './components/views/LaporanKeluhanView';
import { IdentifikasiKrisisView } from './components/views/IdentifikasiKrisisView';
import { KoordinasiPenangananView } from './components/views/KoordinasiPenangananView';
import { PublikasiKlarifikasiView } from './components/views/PublikasiKlarifikasiView';
import { MonitoringSentimenView } from './components/views/MonitoringSentimenView';

const STORAGE_KEY = 'humas_krisis_state_v1';

interface PersistedState {
  laporanList: LaporanKeluhan[];
  medsosList: PostinganMedsos[];
  klarifikasiList: KlarifikasiItem[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (
        Array.isArray(parsed.laporanList) &&
        Array.isArray(parsed.medsosList) &&
        Array.isArray(parsed.klarifikasiList)
      ) {
        return {
          laporanList: parsed.laporanList,
          medsosList: parsed.medsosList,
          klarifikasiList: parsed.klarifikasiList,
        };
      }
    }
  } catch {
    // Fallback to initial data if storage unavailable
  }
  return {
    laporanList: INITIAL_LAPORAN,
    medsosList: INITIAL_MEDSOS,
    klarifikasiList: INITIAL_KLARIFIKASI,
  };
}

export default function App() {
  const initial = loadInitialState();

  const [activeMenu, setActiveMenu] = useState<MenuId>('dashboard');
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  const [laporanList, setLaporanList] = useState<LaporanKeluhan[]>(initial.laporanList);
  const [medsosList, setMedsosList] = useState<PostinganMedsos[]>(initial.medsosList);
  const [klarifikasiList, setKlarifikasiList] = useState<KlarifikasiItem[]>(
    initial.klarifikasiList
  );
  const [sentimenHarian] = useState(INITIAL_SENTIMEN_HARIAN);

  const [selectedLaporanId, setSelectedLaporanId] = useState<string | null>(null);
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ laporanList, medsosList, klarifikasiList })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [laporanList, medsosList, klarifikasiList]);

  const notify = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2800);
  };

  const selectedLaporan =
    laporanList.find((l) => l.id === selectedLaporanId) ?? null;

  const jumlahPotensiKrisis = laporanList.filter((l) =>
    isPotensiKrisis(l.levelKrisis)
  ).length;

  const handleUpdateKrisis = (id: string, level: LevelKrisis, alasan: string) => {
    const waktu = waktuSekarangWIB();
    setLaporanList((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          levelKrisis: level,
          alasanKrisis: alasan,
          tindakLanjut: [
            {
              id: `tl-${Date.now()}`,
              waktu,
              petugas: 'Koordinator Humas',
              unit: 'Identifikasi Krisis',
              catatan: `Status potensi krisis ditetapkan menjadi "${level}".`,
            },
            ...item.tindakLanjut,
          ],
        };
      })
    );
    notify(`Potensi krisis diperbarui ke ${level}.`);
  };

  const handleUpdateStatus = (
    id: string,
    status: StatusPenanganan,
    picUnit: string
  ) => {
    const waktu = waktuSekarangWIB();
    setLaporanList((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          status,
          picUnit,
          tindakLanjut: [
            {
              id: `tl-${Date.now()}`,
              waktu,
              petugas: 'Tim Humas',
              unit: picUnit,
              catatan: `Status penanganan diperbarui menjadi "${status}" (PIC: ${picUnit}).`,
            },
            ...item.tindakLanjut,
          ],
        };
      })
    );
    notify(`Status penanganan diubah ke ${status}.`);
  };

  const handleAddTindakLanjut = (
    id: string,
    petugas: string,
    unit: string,
    catatan: string
  ) => {
    const waktu = waktuSekarangWIB();
    setLaporanList((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          tindakLanjut: [
            {
              id: `tl-${Date.now()}`,
              waktu,
              petugas,
              unit,
              catatan,
            },
            ...item.tindakLanjut,
          ],
        };
      })
    );
    notify('Catatan tindak lanjut disimpan.');
  };

  const handleAddLaporan = (baru: LaporanKeluhan) => {
    setLaporanList((prev) => [baru, ...prev]);
    notify(`Laporan ${baru.kode} berhasil dicatat.`);
  };

  const handleEskalasiMedsos = (post: PostinganMedsos) => {
    const waktu = waktuSekarangWIB();
    const nomor = Math.floor(10 + Math.random() * 89);
    const newId = `lap-${Date.now()}`;
    const newLaporan: LaporanKeluhan = {
      id: newId,
      kode: `KLS-2411-${nomor}`,
      judul: `Eskalasi ${post.platform}: ${post.konten.slice(0, 64)}${
        post.konten.length > 64 ? '...' : ''
      }`,
      ringkasan: post.konten,
      isiLengkap: post.konten,
      pelapor: post.penulis,
      akunPelapor: post.handle,
      kanal: post.platform,
      kategori: 'Pantauan Media Sosial',
      lokasi: 'Media Sosial',
      waktuMasuk: waktu,
      sentimen: post.sentimen,
      levelKrisis: post.sentimen === 'Negatif' ? 'Berpotensi Krisis' : 'Waspada',
      alasanKrisis: `Dieskalasi dari pantauan ${post.platform} dengan ${post.interaksi} interaksi dan topik "${post.kataKunci}".`,
      status: 'Dalam Verifikasi',
      picUnit: 'Tim Pemantauan Humas',
      jangkauanEstimasi: post.jangkauan,
      faktorRisiko: {
        kecepatanViral: post.interaksi > 300 ? 'Tinggi' : 'Sedang',
        sensitivitasIsu: post.sentimen === 'Negatif' ? 'Tinggi' : 'Sedang',
        keterlibatanMedia: post.platform === 'Portal Berita',
      },
      tindakLanjut: [
        {
          id: `tl-${Date.now()}`,
          waktu,
          petugas: 'Tim Pemantauan Humas',
          unit: 'Media Sosial',
          catatan: `Unggahan dari ${post.handle} dieskalasi menjadi laporan keluhan resmi untuk ditindaklanjuti.`,
        },
      ],
    };

    setLaporanList((prev) => [newLaporan, ...prev]);
    setMedsosList((prev) =>
      prev.map((m) =>
        m.id === post.id ? { ...m, sudahDieskalasi: true, laporanId: newId } : m
      )
    );
    setSelectedLaporanId(newId);
    notify(`Unggahan ${post.platform} dicatat sebagai ${newLaporan.kode}.`);
  };

  const handleAddKlarifikasi = (item: KlarifikasiItem) => {
    setKlarifikasiList((prev) => [item, ...prev]);
    notify(`Draf klarifikasi ${item.kode} disimpan.`);
  };

  const handleUpdateKlarifikasi = (id: string, updates: Partial<KlarifikasiItem>) => {
    setKlarifikasiList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
    notify('Status publikasi klarifikasi diperbarui.');
  };

  const handleCreateKlarifikasiFromLaporan = (laporan: LaporanKeluhan) => {
    const baru: KlarifikasiItem = {
      id: `klr-${Date.now()}`,
      kode: `KLR-2411-${Math.floor(10 + Math.random() * 89)}`,
      laporanId: laporan.id,
      judul: `Klarifikasi Resmi: ${laporan.judul}`,
      ringkasanIsu: laporan.ringkasan,
      isiKlarifikasi: `Menanggapi isu terkait ${laporan.judul.toLowerCase()}, kami menyampaikan bahwa tim terkait tengah melakukan penanganan langsung di lapangan dan memastikan layanan masyarakat tetap berjalan optimal.`,
      kanalPublikasi: [laporan.kanal, 'Instagram', 'X (Twitter)'],
      juruBicara: 'Sari Wulandari (Kepala Bagian Humas)',
      statusPersetujuan: 'Draf',
      tanggalDiperbarui: waktuSekarangWIB(),
    };
    setKlarifikasiList((prev) => [baru, ...prev]);
    setSelectedLaporanId(null);
    setActiveMenu('klarifikasi');
    notify(`Draf klarifikasi untuk ${laporan.kode} siap disunting.`);
  };

  const handleResetData = () => {
    setLaporanList(INITIAL_LAPORAN);
    setMedsosList(INITIAL_MEDSOS);
    setKlarifikasiList(INITIAL_KLARIFIKASI);
    localStorage.removeItem(STORAGE_KEY);
    notify('Data contoh berhasil dikembalikan ke kondisi awal.');
  };

  const handleSelectMenu = (menu: MenuId) => {
    setActiveMenu(menu);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <DesktopSidebar
        activeMenu={activeMenu}
        onSelectMenu={handleSelectMenu}
        jumlahPotensiKrisis={jumlahPotensiKrisis}
        onResetData={handleResetData}
      />

      {/* Main Column */}
      <div className="lg:pl-72">
        <TopHeader
          activeMenu={activeMenu}
          onOpenNewModal={() => setNewModalOpen(true)}
        />

        {/* Toast Notification */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-16 right-4 left-4 z-40 mx-auto flex max-w-md items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900 shadow-lg sm:top-20 sm:left-auto sm:right-6"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Main Viewport Content with generous bottom clearance for mobile bottom bar */}
        <main className="mx-auto max-w-6xl px-4 pt-5 pb-24 sm:px-6 sm:pt-6 lg:px-8 lg:pb-12">
          {activeMenu === 'dashboard' && (
            <DashboardUtamaView
              laporanList={laporanList}
              sentimenHarian={sentimenHarian}
              onSelectLaporan={(l) => setSelectedLaporanId(l.id)}
              onNavigate={handleSelectMenu}
            />
          )}

          {activeMenu === 'medsos' && (
            <MonitoringMedsosView
              posts={medsosList}
              laporanList={laporanList}
              onEskalasi={handleEskalasiMedsos}
              onSelectLaporan={(l) => setSelectedLaporanId(l.id)}
            />
          )}

          {activeMenu === 'keluhan' && (
            <LaporanKeluhanView
              laporanList={laporanList}
              onSelectLaporan={(l) => setSelectedLaporanId(l.id)}
              onOpenNewModal={() => setNewModalOpen(true)}
            />
          )}

          {activeMenu === 'identifikasi' && (
            <IdentifikasiKrisisView
              laporanList={laporanList}
              onSelectLaporan={(l) => setSelectedLaporanId(l.id)}
              onUpdateKrisis={handleUpdateKrisis}
            />
          )}

          {activeMenu === 'koordinasi' && (
            <KoordinasiPenangananView
              laporanList={laporanList}
              onSelectLaporan={(l) => setSelectedLaporanId(l.id)}
              onUpdateStatus={handleUpdateStatus}
            />
          )}

          {activeMenu === 'klarifikasi' && (
            <PublikasiKlarifikasiView
              klarifikasiList={klarifikasiList}
              laporanList={laporanList}
              onAddKlarifikasi={handleAddKlarifikasi}
              onUpdateKlarifikasi={handleUpdateKlarifikasi}
            />
          )}

          {activeMenu === 'sentimen' && (
            <MonitoringSentimenView
              sentimenHarian={sentimenHarian}
              laporanList={laporanList}
              klarifikasiList={klarifikasiList}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        activeMenu={activeMenu}
        onSelectMenu={handleSelectMenu}
        moreOpen={moreMenuOpen}
        onToggleMore={setMoreMenuOpen}
        jumlahPotensiKrisis={jumlahPotensiKrisis}
        onResetData={handleResetData}
      />

      {/* Detail Laporan Bottom Sheet / Slide-Over Drawer */}
      <ReportDetailSheet
        laporan={selectedLaporan}
        onClose={() => setSelectedLaporanId(null)}
        onUpdateKrisis={handleUpdateKrisis}
        onUpdateStatus={handleUpdateStatus}
        onAddTindakLanjut={handleAddTindakLanjut}
        onCreateKlarifikasi={handleCreateKlarifikasiFromLaporan}
      />

      {/* Tambah Laporan Keluhan Modal */}
      <NewReportModal
        open={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        onSubmit={handleAddLaporan}
      />
    </div>
  );
}
