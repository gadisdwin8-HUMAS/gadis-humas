import React, { useState } from 'react';
import { DataSentimenHarian } from '../types/humas';

interface SentimentChartProps {
  data: DataSentimenHarian[];
  compact?: boolean;
}

export const SentimentTrendChart: React.FC<SentimentChartProps> = ({ data, compact = false }) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(data.length - 1);
  const [mode, setMode] = useState<'garis' | 'batang'>('batang');

  const activeDay = data[selectedIndex] ?? data[data.length - 1];

  // SVG coordinate setup for line chart
  const width = 640;
  const height = compact ? 210 : 250;
  const padX = 28;
  const padY = 20;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;

  const getX = (idx: number) =>
    data.length <= 1 ? padX : padX + (idx / (data.length - 1)) * chartW;
  const getY = (val: number) => padY + chartH - (val / 100) * chartH;

  const buildPath = (key: 'positif' | 'netral' | 'negatif') =>
    data
      .map((item, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx).toFixed(1)} ${getY(item[key]).toFixed(1)}`)
      .join(' ');

  return (
    <div className="space-y-4">
      {/* Interactive header: Selected day breakdown + View switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
          <span className="font-semibold text-slate-900">
            {activeDay.hari}, {activeDay.tanggal}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 tabular-nums">
            <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" aria-hidden="true" />
            Positif {activeDay.positif}%
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600 tabular-nums">
            <span className="h-2.5 w-2.5 rounded-xs bg-slate-400" aria-hidden="true" />
            Netral {activeDay.netral}%
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-red-700 tabular-nums">
            <span className="h-2.5 w-2.5 rounded-xs bg-red-600" aria-hidden="true" />
            Negatif {activeDay.negatif}%
          </span>
        </div>

        {/* Segmented mode control */}
        <div
          className="inline-flex self-start rounded-lg bg-slate-100 p-1"
          role="group"
          aria-label="Tampilan grafik sentimen"
        >
          <button
            type="button"
            onClick={() => setMode('batang')}
            className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'batang'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Grafik Batang
          </button>
          <button
            type="button"
            onClick={() => setMode('garis')}
            className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'garis'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tren Garis
          </button>
        </div>
      </div>

      {mode === 'batang' ? (
        /* Touch-friendly responsive stacked bar chart */
        <div className="pt-2">
          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 sm:h-56">
            {data.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.tanggal}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`${item.hari} ${item.tanggal}: Positif ${item.positif}%, Netral ${item.netral}%, Negatif ${item.negatif}%`}
                  className={`group flex h-full flex-col items-center justify-end gap-2 rounded-lg p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    isSelected ? 'bg-slate-100/90' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex w-full max-w-[34px] flex-1 flex-col justify-end overflow-hidden rounded-md bg-slate-100">
                    <div
                      style={{ height: `${item.negatif}%` }}
                      className="w-full bg-red-600 transition-all duration-200"
                      title={`Negatif: ${item.negatif}%`}
                    />
                    <div
                      style={{ height: `${item.netral}%` }}
                      className="w-full bg-slate-300 transition-all duration-200"
                      title={`Netral: ${item.netral}%`}
                    />
                    <div
                      style={{ height: `${item.positif}%` }}
                      className="w-full bg-emerald-600 transition-all duration-200"
                      title={`Positif: ${item.positif}%`}
                    />
                  </div>
                  <div className="text-center leading-tight">
                    <div
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-blue-700' : 'text-slate-700'
                      }`}
                    >
                      {item.hari}
                    </div>
                    <div className="hidden text-[11px] text-slate-500 sm:block tabular-nums">
                      {item.tanggal}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Ketuk atau klik hari pada grafik untuk melihat rincian persentase sentimen harian.
          </p>
        </div>
      ) : (
        /* Crisp responsive SVG multi-line trend chart */
        <div className="w-full">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="Grafik tren sentimen publik tujuh hari terakhir"
          >
            {/* Horizontal grid lines */}
            {[0, 25, 50, 75, 100].map((tick) => {
              const y = getY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padX}
                    y1={y}
                    x2={width - padX}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeDasharray={tick === 0 ? undefined : '4 4'}
                    strokeWidth="1"
                  />
                  <text
                    x={padX - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-400 text-[10px] font-mono tabular-nums"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Lines */}
            <path
              d={buildPath('positif')}
              fill="none"
              stroke="#059669"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={buildPath('netral')}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={buildPath('negatif')}
              fill="none"
              stroke="#DC2626"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive vertical focus & points */}
            {data.map((item, idx) => {
              const x = getX(idx);
              const isSelected = idx === selectedIndex;
              return (
                <g key={item.tanggal}>
                  {isSelected && (
                    <line
                      x1={x}
                      y1={padY}
                      x2={x}
                      y2={height - padY}
                      stroke="#1D4ED8"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                  )}
                  <circle
                    cx={x}
                    cy={getY(item.positif)}
                    r={isSelected ? 5 : 3.5}
                    className="fill-emerald-600 stroke-white"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={x}
                    cy={getY(item.netral)}
                    r={isSelected ? 4.5 : 3}
                    className="fill-slate-400 stroke-white"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={x}
                    cy={getY(item.negatif)}
                    r={isSelected ? 5 : 3.5}
                    className="fill-red-600 stroke-white"
                    strokeWidth="1.5"
                  />
                  <text
                    x={x}
                    y={height - 2}
                    textAnchor="middle"
                    className={`text-[11px] font-medium ${
                      isSelected ? 'fill-blue-700 font-semibold' : 'fill-slate-500'
                    }`}
                  >
                    {item.hari}
                  </text>
                  {/* Large invisible tap target column */}
                  <rect
                    x={x - chartW / (data.length * 2)}
                    y={0}
                    width={chartW / data.length}
                    height={height}
                    fill="transparent"
                    className="cursor-pointer"
                    onClick={() => setSelectedIndex(idx)}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
};

interface ChannelSentimentRow {
  kanal: string;
  positif: number;
  netral: number;
  negatif: number;
  totalSebutan: number;
}

export const ChannelSentimentBreakdown: React.FC<{ items: ChannelSentimentRow[] }> = ({ items }) => {
  return (
    <div className="space-y-4">
      {items.map((row) => (
        <div key={row.kanal} className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-900">{row.kanal}</span>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {new Intl.NumberFormat('id-ID').format(row.totalSebutan)} sebutan
            </span>
          </div>
          <div className="flex h-2.5 w-full overflow-hidden rounded-sm bg-slate-100">
            <div
              style={{ width: `${row.positif}%` }}
              className="bg-emerald-600"
              title={`Positif ${row.positif}%`}
            />
            <div
              style={{ width: `${row.netral}%` }}
              className="bg-slate-300"
              title={`Netral ${row.netral}%`}
            />
            <div
              style={{ width: `${row.negatif}%` }}
              className="bg-red-600"
              title={`Negatif ${row.negatif}%`}
            />
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500 tabular-nums">
            <span>Positif {row.positif}%</span>
            <span>Netral {row.netral}%</span>
            <span className={row.negatif >= 40 ? 'font-medium text-red-700' : ''}>
              Negatif {row.negatif}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
