import React, { useState } from 'react';
import { BASELINE_PARAMS, computeSymmetricTable2 } from '../../model/ebookModel';

type MetricTab = 'prices' | 'shares' | 'profits' | 'readership';

export const Table2Dashboard: React.FC = () => {
  const [tab, setTab] = useState<MetricTab>('readership');
  const t2 = computeSymmetricTable2(BASELINE_PARAMS);

  const regimes = [
    { id: 'duop', label: 'Duopoly', sub: 'Before E enters' },
    { id: 'sim', label: 'Simultaneous', sub: 'Benchmark (b)' },
    { id: 'c1', label: 'Case 1', sub: 'Indep. E leads' },
    { id: 'c2', label: 'Case 2', sub: 'Paper A & B lead' },
    { id: 'c3', label: 'Case 3', sub: 'A owns E & leads' },
  ];

  const renderChart = () => {
    if (tab === 'prices') {
      const items = [
        { label: 'Duopoly', pA: t2.duopoly.PA, pB: t2.duopoly.PB, pE: null },
        { label: 'Simultaneous', pA: t2.simultaneous.PA, pB: t2.simultaneous.PB, pE: t2.simultaneous.Pe },
        { label: 'Case 1 (E leads)', pA: t2.case1.PA, pB: t2.case1.PB, pE: t2.case1.Pe },
        { label: 'Case 2 (A&B lead)', pA: t2.case2.PA, pB: t2.case2.PB, pE: t2.case2.Pe },
        { label: 'Case 3 (A owns E)', pA: t2.case3.PA, pB: t2.case3.PB, pE: t2.case3.Pe },
      ];
      return (
        <div className="space-y-2.5">
          {items.map((row) => (
            <div key={row.label} className="grid grid-cols-12 items-center gap-3 text-xs">
              <div className="col-span-3 font-medium text-[#1A1816] truncate">{row.label}</div>
              <div className="col-span-9 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-16 text-[11px] text-[#57534E]">Paper A/B</div>
                  <div className="flex-1 bg-[#F2EFE9] h-4 rounded-xs overflow-hidden relative">
                    <div
                      className="bg-[#1D4ED8] h-full transition-all duration-300"
                      style={{ width: `${(row.pA / 20) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono tabular-nums w-28 text-right text-[#1E3A8A] font-medium">
                    ${row.pA.toFixed(3)}
                    {Math.abs(row.pA - row.pB) > 0.001 ? ` / $${row.pB.toFixed(2)}` : ''}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 text-[11px] text-[#57534E]">E-Book E</div>
                  <div className="flex-1 bg-[#F2EFE9] h-3.5 rounded-xs overflow-hidden">
                    {row.pE !== null && (
                      <div
                        className="bg-[#B45309] h-full transition-all duration-300"
                        style={{ width: `${(row.pE / 8) * 100}%` }}
                      />
                    )}
                  </div>
                  <span className="font-mono tabular-nums w-28 text-right text-[#92400E] font-medium">
                    {row.pE !== null ? `$${row.pE.toFixed(3)}` : '—'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (tab === 'shares') {
      const items = [
        { label: 'Duopoly', sA: t2.duopoly.SA, sB: t2.duopoly.SB, sE: 0 },
        { label: 'Simultaneous', sA: t2.simultaneous.SA, sB: t2.simultaneous.SB, sE: t2.simultaneous.Se },
        { label: 'Case 1 (E leads)', sA: t2.case1.SA, sB: t2.case1.SB, sE: t2.case1.Se },
        { label: 'Case 2 (A&B lead)', sA: t2.case2.SA, sB: t2.case2.SB, sE: t2.case2.Se },
        { label: 'Case 3 (A owns E)', sA: t2.case3.SA, sB: t2.case3.SB, sE: t2.case3.Se },
      ];
      return (
        <div className="space-y-3">
          {items.map((row) => (
            <div key={row.label} className="grid grid-cols-12 items-center gap-3 text-xs">
              <div className="col-span-3 font-medium text-[#1A1816]">{row.label}</div>
              <div className="col-span-6">
                <div className="w-full h-6 bg-[#F2EFE9] rounded-xs overflow-hidden flex">
                  <div
                    className="bg-[#1D4ED8] h-full flex items-center justify-center text-[10px] text-white font-mono"
                    style={{ width: `${row.sA * 100}%` }}
                    title={`Seller A: ${row.sA.toFixed(3)}`}
                  >
                    {row.sA.toFixed(3)}
                  </div>
                  <div
                    className="bg-[#15803D] h-full flex items-center justify-center text-[10px] text-white font-mono"
                    style={{ width: `${row.sB * 100}%` }}
                    title={`Seller B: ${row.sB.toFixed(3)}`}
                  >
                    {row.sB.toFixed(3)}
                  </div>
                  {row.sE > 0 && (
                    <div
                      className="bg-[#D97706] h-full flex items-center justify-center text-[10px] text-white font-mono"
                      style={{ width: `${row.sE * 100}%` }}
                      title={`E-Book E: ${row.sE.toFixed(3)}`}
                    >
                      {row.sE >= 0.06 ? row.sE.toFixed(2) : ''}
                    </div>
                  )}
                </div>
              </div>
              <div className="col-span-3 font-mono tabular-nums text-right text-[#57534E]">
                E: <strong className="text-[#B45309]">{row.sE.toFixed(3)}</strong> · Unserved:{' '}
                {(1 - row.sA - row.sB - row.sE).toFixed(3)}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (tab === 'profits') {
      const items = [
        { label: 'Duopoly', pA: t2.duopoly.piA, pB: t2.duopoly.piB, pE: 0, note: 'Pre-entry baseline' },
        { label: 'Simultaneous', pA: t2.simultaneous.piA, pB: t2.simultaneous.piB, pE: t2.simultaneous.piE, note: 'Lowest profits for all' },
        { label: 'Case 1 (E leads)', pA: t2.case1.piA, pB: t2.case1.piB, pE: t2.case1.piE, note: 'A & B gain as followers' },
        { label: 'Case 2 (A&B lead)', pA: t2.case2.piA, pB: t2.case2.piB, pE: t2.case2.piE, note: 'E gains most as follower (0.272)' },
        {
          label: 'Case 3 (A owns E)',
          pA: t2.case3.piA + t2.case3.piE,
          pB: t2.case3.piB,
          pE: t2.case3.piE,
          note: 'A total = 3.781 · B = 3.638 (B prefers Case 3!)',
        },
      ];
      return (
        <div className="space-y-2.5">
          {items.map((row) => (
            <div key={row.label} className="grid grid-cols-12 items-center gap-3 text-xs">
              <div className="col-span-3 font-medium text-[#1A1816]">{row.label}</div>
              <div className="col-span-5 flex items-center gap-2">
                <div className="flex-1 bg-[#F2EFE9] h-5 rounded-xs overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      row.label.includes('Case 3') ? 'bg-[#1E3A8A]' : 'bg-[#1D4ED8]/80'
                    }`}
                    style={{ width: `${(row.pA / 4.0) * 100}%` }}
                  />
                </div>
                <span className="font-mono tabular-nums font-semibold text-[#1E3A8A] w-12 text-right">
                  {row.pA.toFixed(3)}
                </span>
              </div>
              <div className="col-span-4 text-[11px] text-[#57534E] font-mono tabular-nums">
                B: <strong className="text-[#15803D]">{row.pB.toFixed(3)}</strong> · E:{' '}
                <strong className="text-[#B45309]">{row.pE.toFixed(3)}</strong>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // Total Readership tab
    const items = [
      { label: 'Duopoly (Before E)', tr: t2.duopoly.totalReadership, color: '#57534E' },
      { label: 'Simultaneous (Indep. E)', tr: t2.simultaneous.totalReadership, color: '#15803D' },
      { label: 'Case 1 (Indep. E leads)', tr: t2.case1.totalReadership, color: '#15803D' },
      { label: 'Case 2 (Paper A & B lead)', tr: t2.case2.totalReadership, color: '#B45309' },
      { label: 'Case 3 (Integrated A owns E)', tr: t2.case3.totalReadership, color: '#B91C1C' },
    ];
    return (
      <div className="space-y-3">
        {items.map((row) => {
          // Zoom bar scale from 0.88 to 0.97 so differences are unmistakably clear
          const pct = Math.max(8, Math.min(100, ((row.tr - 0.88) / 0.09) * 100));
          const delta = row.tr - t2.duopoly.totalReadership;
          return (
            <div key={row.label} className="grid grid-cols-12 items-center gap-3 text-xs">
              <div className="col-span-4 font-medium text-[#1A1816]">{row.label}</div>
              <div className="col-span-5 bg-[#F2EFE9] h-5 rounded-xs overflow-hidden relative">
                <div
                  className="h-full transition-all duration-300"
                  style={{ width: `${pct}%`, backgroundColor: row.color }}
                />
              </div>
              <div className="col-span-3 font-mono tabular-nums text-right">
                <strong className="text-[#1A1816]">{row.tr.toFixed(3)}</strong>{' '}
                <span className={delta < 0 ? 'text-[#B91C1C]' : delta > 0 ? 'text-[#15803D]' : 'text-[#78716C]'}>
                  ({delta >= 0 ? '+' : ''}
                  {(delta * 100).toFixed(1)}pp)
                </span>
              </div>
            </div>
          );
        })}
        <p className="text-[11px] text-[#57534E] pt-1">
          Scale zoomed to [0.880, 0.970] to highlight readership changes relative to the pre-entry Duopoly (0.914).
        </p>
      </div>
    );
  };

  return (
    <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#EAE7DF]">
        <div className="flex items-center gap-1 p-1 bg-[#EFECE6] rounded-md" role="tablist" aria-label="Table 2 Metrics">
          {(
            [
              ['readership', 'Total Readership'],
              ['prices', 'Prices'],
              ['shares', 'Market Shares'],
              ['profits', 'Profits'],
            ] as [MetricTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                tab === key ? 'bg-white text-[#1A1816] shadow-xs' : 'text-[#57534E] hover:text-[#1A1816]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-[#57534E]">
          Baseline: V=26, c=10, t=35, t_e1=20, ρ=0.2 (k=m=1)
        </span>
      </div>

      {renderChart()}

      {/* Compact Exact Numerical Table below */}
      <div className="mt-4 pt-3 border-t border-[#EAE7DF] overflow-x-auto">
        <table className="w-full text-[11px] font-mono tabular-nums">
          <thead>
            <tr className="text-left text-[#57534E] border-b border-[#EAE7DF]">
              <th className="py-1 pr-2 font-sans font-semibold">Metric</th>
              {regimes.map((r) => (
                <th key={r.id} className="py-1 px-2 text-right font-sans font-semibold">
                  {r.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2EFE9] text-[#1A1816]">
            <tr>
              <td className="py-1 pr-2 font-sans text-[#57534E]">Paper Price (A / B)</td>
              <td className="py-1 px-2 text-right">{t2.duopoly.PA.toFixed(3)}</td>
              <td className="py-1 px-2 text-right">{t2.simultaneous.PA.toFixed(3)}</td>
              <td className="py-1 px-2 text-right">{t2.case1.PA.toFixed(3)}</td>
              <td className="py-1 px-2 text-right text-[#B91C1C] font-semibold">{t2.case2.PA.toFixed(3)}</td>
              <td className="py-1 px-2 text-right">
                {t2.case3.PA.toFixed(3)} / {t2.case3.PB.toFixed(3)}
              </td>
            </tr>
            <tr>
              <td className="py-1 pr-2 font-sans text-[#57534E]">E-Book Price (P_e)</td>
              <td className="py-1 px-2 text-right text-[#A8A29E]">—</td>
              <td className="py-1 px-2 text-right">{t2.simultaneous.Pe.toFixed(3)}</td>
              <td className="py-1 px-2 text-right">{t2.case1.Pe.toFixed(3)}</td>
              <td className="py-1 px-2 text-right">{t2.case2.Pe.toFixed(3)}</td>
              <td className="py-1 px-2 text-right text-[#B45309] font-semibold">{t2.case3.Pe.toFixed(3)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-2 font-sans text-[#57534E]">Total Readership</td>
              <td className="py-1 px-2 text-right">{t2.duopoly.totalReadership.toFixed(3)}</td>
              <td className="py-1 px-2 text-right text-[#15803D] font-semibold">
                {t2.simultaneous.totalReadership.toFixed(3)}
              </td>
              <td className="py-1 px-2 text-right text-[#15803D]">{t2.case1.totalReadership.toFixed(3)}</td>
              <td className="py-1 px-2 text-right">{t2.case2.totalReadership.toFixed(3)}</td>
              <td className="py-1 px-2 text-right text-[#B91C1C] font-semibold">
                {t2.case3.totalReadership.toFixed(3)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
