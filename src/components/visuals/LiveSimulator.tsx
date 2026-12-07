import React, { useState } from 'react';
import {
  BASELINE_PARAMS,
  ModelParams,
  compareOwnershipRegimes,
  getProposition1Threshold,
  isMarketUncovered,
} from '../../model/ebookModel';

interface Preset {
  name: string;
  params: ModelParams;
  summary: string;
}

const PRESETS: Preset[] = [
  {
    name: 'Paper Baseline',
    params: { ...BASELINE_PARAMS },
    summary: 'Symmetric market from Figs. 3–4 & Table 2 (k = 1, m = 1).',
  },
  {
    name: 'Amazon Kindle Asymmetry',
    params: { ...BASELINE_PARAMS, k: 0.92, m: 0.35, rho: 0.25 },
    summary: 'Online A has wider reach (k = 0.92) & more tech-savvy buyers (m = 0.35).',
  },
  {
    name: 'Mature E-Book Tech',
    params: { ...BASELINE_PARAMS, te1: 15, rho: 0.35, k: 0.94, m: 0.6 },
    summary: 'Lower e-book disutility (t_e1 = 15 < V − t/4) & broader adoption (ρ = 0.35).',
  },
  {
    name: 'Perfect E-Book Asymmetry',
    params: { ...BASELINE_PARAMS, k: 1.0, m: 0.0, rho: 0.2 },
    summary: 'Zero e-book demand near B (m = 0): B owning E matches independent E!',
  },
];

export const LiveSimulator: React.FC = () => {
  const [params, setParams] = useState<ModelParams>(PRESETS[1].params);
  const [activePreset, setActivePreset] = useState<string>(PRESETS[1].name);

  const cmp = compareOwnershipRegimes(params);
  const uncovered = isMarketUncovered(params);
  const prop1Threshold = getProposition1Threshold(params);

  const update = (key: keyof ModelParams, val: number) => {
    setActivePreset('Custom');
    setParams((prev) => ({ ...prev, [key]: val }));
  };

  const rows = [
    {
      label: 'Duopoly (No E-Book)',
      PA: cmp.duopoly.PA,
      PB: cmp.duopoly.PB,
      Pe: null,
      TR: cmp.duopoly.totalReadership,
      piA: cmp.duopoly.piA,
      piB: cmp.duopoly.piB,
      accent: 'text-[#57534E]',
    },
    {
      label: 'Independent E (Apple)',
      PA: cmp.independent.PA,
      PB: cmp.independent.PB,
      Pe: cmp.independent.Pe,
      TR: cmp.independent.totalReadership,
      piA: cmp.independent.piA,
      piB: cmp.independent.piB,
      accent: 'text-[#B45309]',
    },
    {
      label: 'Offline B Owns E (B&N)',
      PA: cmp.offlineOwnsE.PA,
      PB: cmp.offlineOwnsE.PB,
      Pe: cmp.offlineOwnsE.Pe,
      TR: cmp.offlineOwnsE.totalReadership,
      piA: cmp.offlineOwnsE.piA,
      piB: cmp.offlineOwnsE.piB + cmp.offlineOwnsE.piE,
      accent: 'text-[#15803D]',
    },
    {
      label: 'Online A Owns E (Amazon)',
      PA: cmp.onlineOwnsE.PA,
      PB: cmp.onlineOwnsE.PB,
      Pe: cmp.onlineOwnsE.Pe,
      TR: cmp.onlineOwnsE.totalReadership,
      piA: cmp.onlineOwnsE.piA + cmp.onlineOwnsE.piE,
      piB: cmp.onlineOwnsE.piB,
      accent: 'text-[#B91C1C]',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left: Controls Panel */}
      <div className="lg:col-span-5 bg-white border border-[#DFDCD4] rounded-lg p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#1A1816]">Scenario Presets</span>
            <button
              type="button"
              onClick={() => {
                setParams({ ...BASELINE_PARAMS });
                setActivePreset('Paper Baseline');
              }}
              className="text-xs text-[#1D4ED8] hover:underline font-medium"
            >
              Reset Baseline
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5 mb-4">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  setParams({ ...p.params });
                  setActivePreset(p.name);
                }}
                className={`px-2.5 py-1.5 text-left text-xs rounded border transition-colors ${
                  activePreset === p.name
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                    : 'bg-[#F8F7F4] text-[#1A1816] border-[#DFDCD4] hover:border-[#1D4ED8]'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {[
              { key: 'k' as const, label: 'Physical Asymmetry (k)', min: 0.85, max: 1.0, step: 0.01, fmt: (v: number) => v.toFixed(2) },
              { key: 'm' as const, label: 'E-Book Asymmetry (m)', min: 0.0, max: 1.0, step: 0.02, fmt: (v: number) => v.toFixed(2) },
              { key: 'te1' as const, label: 'E-Book Disutility (t_e1)', min: 13, max: 22, step: 0.5, fmt: (v: number) => v.toFixed(1) },
              { key: 'rho' as const, label: 'E-Book Consideration Share (ρ)', min: 0.05, max: 0.45, step: 0.01, fmt: (v: number) => `${(v * 100).toFixed(0)}%` },
              { key: 'c' as const, label: 'Paper Marginal Cost (c)', min: 8, max: 14, step: 0.5, fmt: (v: number) => `$${v.toFixed(1)}` },
            ].map((ctrl) => (
              <div key={ctrl.key}>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor={`sim-${ctrl.key}`} className="font-medium text-[#1A1816]">
                    {ctrl.label}
                  </label>
                  <span className="font-mono font-semibold text-[#1E3A8A] tabular-nums">
                    {ctrl.fmt(params[ctrl.key])}
                  </span>
                </div>
                <input
                  id={`sim-${ctrl.key}`}
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={params[ctrl.key]}
                  onChange={(e) => update(ctrl.key, parseFloat(e.target.value))}
                  className="academic-slider w-full"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#EAE7DF] text-[11px] flex items-center justify-between text-[#57534E]">
          <span>
            Uncovered Condition:{' '}
            <strong className={uncovered ? 'text-[#15803D]' : 'text-[#B91C1C]'}>
              {uncovered ? 'Satisfied' : 'Boundary Exceeded'}
            </strong>
          </span>
          <span className="font-mono">
            V={params.V} vs t_e1+t/4={prop1Threshold.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Right: Live Equilibrium Output */}
      <div className="lg:col-span-7 bg-white border border-[#DFDCD4] rounded-lg p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between mb-3">
            <h3 className="text-sm font-semibold text-[#1A1816]">Live Equilibrium Comparison Across Ownership Regimes</h3>
            <span className="font-mono text-xs text-[#57534E]">V = {params.V}, t = {params.t}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono tabular-nums">
              <thead>
                <tr className="border-b border-[#DFDCD4] text-[#57534E] text-left">
                  <th className="py-2 pr-2 font-sans font-semibold">Ownership Regime</th>
                  <th className="py-2 px-2 text-right font-sans font-semibold">P_A</th>
                  <th className="py-2 px-2 text-right font-sans font-semibold">P_B</th>
                  <th className="py-2 px-2 text-right font-sans font-semibold">P_e</th>
                  <th className="py-2 px-2 text-right font-sans font-semibold">Total Readership</th>
                  <th className="py-2 pl-2 text-right font-sans font-semibold">Π_A / Π_B</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE9]">
                {rows.map((r) => (
                  <tr key={r.label}>
                    <td className={`py-2.5 pr-2 font-sans font-semibold ${r.accent}`}>{r.label}</td>
                    <td className="py-2.5 px-2 text-right">${r.PA.toFixed(2)}</td>
                    <td className="py-2.5 px-2 text-right">${r.PB.toFixed(2)}</td>
                    <td className="py-2.5 px-2 text-right">{r.Pe !== null ? `$${r.Pe.toFixed(2)}` : '—'}</td>
                    <td className="py-2.5 px-2 text-right font-semibold">{(r.TR * 100).toFixed(2)}%</td>
                    <td className="py-2.5 pl-2 text-right text-[#57534E]">
                      {r.piA.toFixed(2)} / {r.piB.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Visual Readership Bar Comparison */}
          <div className="mt-4 pt-3 border-t border-[#EAE7DF] space-y-2">
            <div className="text-xs font-semibold text-[#1A1816]">Total Readership Visual Ranking</div>
            {[
              { name: 'Independent E (TR_IE)', val: cmp.independent.totalReadership, color: '#B45309' },
              { name: 'Offline B Owns E (TR_BE)', val: cmp.offlineOwnsE.totalReadership, color: '#15803D' },
              { name: 'Physical Duopoly (TR_D)', val: cmp.duopoly.totalReadership, color: '#57534E' },
              { name: 'Online A Owns E (TR_AE)', val: cmp.onlineOwnsE.totalReadership, color: '#B91C1C' },
            ].map((bar) => (
              <div key={bar.name} className="grid grid-cols-12 items-center gap-2 text-xs">
                <span className="col-span-4 text-[#57534E] truncate">{bar.name}</span>
                <div className="col-span-6 h-4 bg-[#F2EFE9] rounded-xs overflow-hidden">
                  <div
                    className="h-full transition-all duration-200"
                    style={{
                      width: `${Math.max(5, Math.min(100, bar.val * 100))}%`,
                      backgroundColor: bar.color,
                    }}
                  />
                </div>
                <span className="col-span-2 text-right font-mono font-semibold tabular-nums">
                  {bar.val.toFixed(3)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Insight Summary */}
        <div className="mt-4 bg-[#F8F7F4] border border-[#DFDCD4] rounded-md px-3.5 py-2.5 text-xs text-[#1A1816] flex flex-wrap items-center justify-between gap-2">
          <span>
            Readership Gap: <strong>TR_IE / TR_AE = {cmp.ratioIEtoAE.toFixed(4)}</strong> ·{' '}
            <strong>TR_IE / TR_BE = {cmp.ratioIEtoBE.toFixed(4)}</strong>
          </span>
          <span className="text-[#57534E]">
            {cmp.onlineOwnsE.totalReadership < cmp.duopoly.totalReadership
              ? 'Online ownership contracts readership below pre-entry duopoly.'
              : 'At low disutility, even integrated e-books expand total readership.'}
          </span>
        </div>
      </div>
    </div>
  );
};
