import { LevelKrisis, Sentimen, StatusKlarifikasi, StatusPenanganan } from '../types/humas';

export function formatAngka(n: number): string {
  return new Intl.NumberFormat('id-ID').format(n);
}

export function waktuSekarangWIB(): string {
  const now = new Date();
  const bulan = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
  ][now.getMonth()];
  const tgl = String(now.getDate()).padStart(2, '0');
  const thn = now.getFullYear();
  const jam = String(now.getHours()).padStart(2, '0');
  const mnt = String(now.getMinutes()).padStart(2, '0');
  return `${tgl} ${bulan} ${thn} · ${jam}:${mnt} WIB`;
}

export function getLevelKrisisStyle(level: LevelKrisis): {
  text: string;
  bg: string;
  border: string;
  label: string;
} {
  switch (level) {
    case 'Krisis Aktif':
      return {
        text: 'text-red-700',
        bg: 'bg-red-50',
        border: 'border-red-200',
        label: 'Krisis Aktif',
      };
    case 'Berpotensi Krisis':
      return {
        text: 'text-orange-700',
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        label: 'Berpotensi Krisis',
      };
    case 'Waspada':
      return {
        text: 'text-amber-700',
        bg: 'bg-amber-50',
        border: 'border-amber-200',
        label: 'Waspada',
      };
    case 'Bukan Krisis':
      return {
        text: 'text-slate-600',
        bg: 'bg-slate-100',
        border: 'border-slate-200',
        label: 'Bukan Krisis',
      };
  }
}

export function getStatusPenangananStyle(status: StatusPenanganan): {
  text: string;
  bg: string;
  border: string;
} {
  switch (status) {
    case 'Baru Masuk':
      return {
        text: 'text-blue-700',
        bg: 'bg-blue-50',
        border: 'border-blue-200',
      };
    case 'Dalam Verifikasi':
      return {
        text: 'text-amber-700',
        bg: 'bg-amber-50',
        border: 'border-amber-200',
      };
    case 'Sedang Ditangani':
      return {
        text: 'text-indigo-700',
        bg: 'bg-indigo-50',
        border: 'border-indigo-200',
      };
    case 'Menunggu Klarifikasi':
      return {
        text: 'text-orange-700',
        bg: 'bg-orange-50',
        border: 'border-orange-200',
      };
    case 'Selesai':
      return {
        text: 'text-emerald-700',
        bg: 'bg-emerald-50',
        border: 'border-emerald-200',
      };
  }
}

export function getSentimenStyle(sentimen: Sentimen): {
  text: string;
  bg: string;
  border: string;
} {
  switch (sentimen) {
    case 'Positif':
      return {
        text: 'text-emerald-700',
        bg: 'bg-emerald-50',
        border: 'border-emerald-200',
      };
    case 'Netral':
      return {
        text: 'text-slate-700',
        bg: 'bg-slate-100',
        border: 'border-slate-200',
      };
    case 'Negatif':
      return {
        text: 'text-red-700',
        bg: 'bg-red-50',
        border: 'border-red-200',
      };
  }
}

export function getStatusKlarifikasiStyle(status: StatusKlarifikasi): {
  text: string;
  bg: string;
  border: string;
} {
  switch (status) {
    case 'Dipublikasikan':
      return {
        text: 'text-emerald-700',
        bg: 'bg-emerald-50',
        border: 'border-emerald-200',
      };
    case 'Menunggu Persetujuan':
      return {
        text: 'text-amber-700',
        bg: 'bg-amber-50',
        border: 'border-amber-200',
      };
    case 'Draf':
      return {
        text: 'text-slate-700',
        bg: 'bg-slate-100',
        border: 'border-slate-200',
      };
  }
}

export function isPotensiKrisis(level: LevelKrisis): boolean {
  return level === 'Berpotensi Krisis' || level === 'Krisis Aktif';
}
