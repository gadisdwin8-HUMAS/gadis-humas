import React from 'react';
import {
  Activity,
  BarChart3,
  FileWarning,
  Inbox,
  LayoutDashboard,
  Megaphone,
  MoreHorizontal,
  Plus,
  Radio,
  RotateCcw,
  Users,
  X,
} from 'lucide-react';
import { MenuId } from '../types/humas';

export interface MenuItemConfig {
  id: MenuId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const MENU_ITEMS: MenuItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard Utama',
    shortLabel: 'Beranda',
    icon: LayoutDashboard,
  },
  {
    id: 'medsos',
    label: 'Monitoring Media Sosial',
    shortLabel: 'Medsos',
    icon: Radio,
  },
  {
    id: 'keluhan',
    label: 'Laporan Keluhan',
    shortLabel: 'Keluhan',
    icon: Inbox,
  },
  {
    id: 'identifikasi',
    label: 'Identifikasi Potensi Krisis',
    shortLabel: 'Krisis',
    icon: FileWarning,
  },
  {
    id: 'koordinasi',
    label: 'Koordinasi dan Penanganan Krisis',
    shortLabel: 'Koordinasi',
    icon: Users,
  },
  {
    id: 'klarifikasi',
    label: 'Publikasi Klarifikasi',
    shortLabel: 'Klarifikasi',
    icon: Megaphone,
  },
  {
    id: 'sentimen',
    label: 'Monitoring Respons dan Sentimen Publik',
    shortLabel: 'Sentimen',
    icon: BarChart3,
  },
];

interface DesktopSidebarProps {
  activeMenu: MenuId;
  onSelectMenu: (id: MenuId) => void;
  jumlahPotensiKrisis: number;
  onResetData: () => void;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeMenu,
  onSelectMenu,
  jumlahPotensiKrisis,
  onResetData,
}) => {
  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-72 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white">
      {/* Brand Title Zone */}
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-200 px-6">
        <Activity className="h-5 w-5 shrink-0 text-blue-700" />
        <span className="truncate text-sm font-bold tracking-tight text-slate-900">
          Monitoring Krisis Humas
        </span>
      </div>

      {/* 7 Menu Navigasi Utama */}
      <nav aria-label="Menu navigasi utama" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeMenu === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectMenu(item.id)}
              className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-50 text-blue-800 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-blue-700' : 'text-slate-400'
                  }`}
                />
                <span className="leading-snug">{item.label}</span>
              </span>
              {item.id === 'identifikasi' && jumlahPotensiKrisis > 0 && (
                <span className="font-mono text-xs font-semibold text-red-700 tabular-nums shrink-0">
                  {jumlahPotensiKrisis}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Action */}
      <div className="border-t border-slate-200 p-4">
        <button
          type="button"
          onClick={onResetData}
          className="flex min-h-[40px] w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Kembalikan Data Awal</span>
        </button>
      </div>
    </aside>
  );
};

interface TopHeaderProps {
  activeMenu: MenuId;
  onOpenNewModal: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ activeMenu, onOpenNewModal }) => {
  const current = MENU_ITEMS.find((m) => m.id === activeMenu) ?? MENU_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:h-16 sm:px-6 lg:px-8">
      <div className="min-w-0 flex items-center gap-2.5">
        <Activity className="h-5 w-5 shrink-0 text-blue-700 lg:hidden" />
        <h1 className="truncate text-sm font-bold text-slate-900 sm:text-lg">
          {current.label}
        </h1>
      </div>

      <button
        type="button"
        onClick={onOpenNewModal}
        className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 sm:min-h-[42px] sm:px-4 sm:text-sm whitespace-nowrap"
      >
        <Plus className="h-4 w-4" />
        <span className="sm:hidden">Lapor</span>
        <span className="hidden sm:inline">Catat Laporan</span>
      </button>
    </header>
  );
};

interface MobileBottomNavProps {
  activeMenu: MenuId;
  onSelectMenu: (id: MenuId) => void;
  moreOpen: boolean;
  onToggleMore: (open: boolean) => void;
  jumlahPotensiKrisis: number;
  onResetData: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeMenu,
  onSelectMenu,
  moreOpen,
  onToggleMore,
  jumlahPotensiKrisis,
  onResetData,
}) => {
  const primaryTabs = MENU_ITEMS.slice(0, 4);
  const secondaryMenus = MENU_ITEMS.slice(4);
  const isSecondaryActive = secondaryMenus.some((m) => m.id === activeMenu);

  return (
    <>
      {/* Sheet menu tambahan untuk 3 menu lainnya di HP */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi lainnya"
        >
          <div
            className="absolute inset-0"
            onClick={() => onToggleMore(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full rounded-t-2xl bg-white pb-6 shadow-2xl">
            <div className="flex justify-center pt-2.5 pb-1">
              <div className="h-1.5 w-10 rounded-full bg-slate-300" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <span className="text-sm font-bold text-slate-900">Menu Humas Lainnya</span>
              <button
                type="button"
                onClick={() => onToggleMore(false)}
                aria-label="Tutup menu lainnya"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 px-2 pt-2">
              {secondaryMenus.map((item) => {
                const Icon = item.icon;
                const active = activeMenu === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectMenu(item.id);
                      onToggleMore(false);
                    }}
                    className={`flex min-h-[52px] w-full items-center gap-3.5 rounded-lg px-3 py-3 text-left text-sm font-medium ${
                      active ? 'bg-blue-50 text-blue-800 font-semibold' : 'text-slate-800'
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 shrink-0 ${
                        active ? 'text-blue-700' : 'text-slate-500'
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  onResetData();
                  onToggleMore(false);
                }}
                className="flex min-h-[52px] w-full items-center gap-3.5 rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-500"
              >
                <RotateCcw className="h-5 w-5 shrink-0 text-slate-400" />
                <span>Kembalikan Data Contoh Awal</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fixed Bottom Tab Bar (<= 64px height) */}
      <nav
        aria-label="Navigasi bawah seluler"
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {primaryTabs.map((item) => {
            const Icon = item.icon;
            const active = activeMenu === item.id && !moreOpen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectMenu(item.id);
                  onToggleMore(false);
                }}
                className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-1 px-1 transition-colors ${
                  active ? 'text-blue-700' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {item.id === 'identifikasi' && jumlahPotensiKrisis > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-sm bg-red-600 px-1 font-mono text-[10px] font-bold text-white tabular-nums">
                      {jumlahPotensiKrisis}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium leading-none tracking-tight whitespace-nowrap">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onToggleMore(!moreOpen)}
            aria-expanded={moreOpen}
            className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 px-1 transition-colors ${
              isSecondaryActive || moreOpen
                ? 'text-blue-700'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <MoreHorizontal className="h-5 w-5" />
            <span className="text-[11px] font-medium leading-none tracking-tight whitespace-nowrap">
              Lainnya
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
