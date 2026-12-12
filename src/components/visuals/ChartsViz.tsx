import React, { useState } from 'react';
import {
  BASELINE_PARAMS,
  CRITICAL_M_STAR,
  compareOwnershipRegimes,
  getProposition1Threshold,
  solveCase1IndependentLeader,
  solveCase2PaperLeadersSymmetric,
} from '../../model/ebookModel';
import { useLanguage } from '../../context/LanguageContext';

/* ============================================================================
 * 1. Proposition 2 Chart: Prices P_A/B^2 and P_e^2 vs rho in Case 2
 * ========================================================================== */
export const Proposition2Chart: React.FC<{ te1: number }> = ({ te1 }) => {
  const { isFa } = useLanguage();
  const V = BASELINE_PARAMS.V;
  const threshold = getProposition1Threshold({ te1, t: BASELINE_PARAMS.t });
  const isRelaxed = V < threshold;

  const rhos = Array.from({ length: 26 }, (_, i) => 0.05 + i * 0.02);
  const pts = rhos.map((rho) => {
    const eq = solveCase2PaperLeadersSymmetric({ ...BASELINE_PARAMS, te1, rho });
    return { rho, P: eq.PA, Pe: eq.Pe };
  });

  const W = 500;
  const H = 260;
  const padL = 52;
  const padR = 56;
  const padT = 24;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const pMin = 15.5;
  const pMax = 20.5;
  const peMin = 1.5;
  const peMax = 8.5;

  const toX = (r: number) => padL + ((r - 0.05) / 0.5) * plotW;
  const toYP = (p: number) => padT + (1 - (p - pMin) / (pMax - pMin)) * plotH;
  const toYPe = (pe: number) => padT + (1 - (pe - peMin) / (peMax - peMin)) * plotH;

  const pathP = pts.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(d.rho).toFixed(1)} ${toYP(d.P).toFixed(1)}`).join(' ');
  const pathPe = pts
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(d.rho).toFixed(1)} ${toYPe(d.Pe).toFixed(1)}`)
    .join(' ');
  const duopolyY = toYP(18);

  return (
    <svg
      direction="ltr"
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto select-none"
      role="img"
      aria-label={
        isFa
          ? `نمودار قضیه ۲ برای قیمت کتاب کاغذی و الکترونیکی بر حسب ρ در t_e1 برابر ${te1}`
          : `Proposition 2 chart of paper and e-book prices versus rho at te1 equals ${te1}`
      }
    >
      {/* Gridlines */}
      {[16, 17, 18, 19, 20].map((v) => (
        <g key={v}>
          <line x1={padL} y1={toYP(v)} x2={W - padR} y2={toYP(v)} stroke="#E7E4DC" strokeWidth="1" />
          <text x={padL - 8} y={toYP(v) + 3.5} textAnchor="end" className="fill-[#1E3A8A] font-mono text-[10px]">
            ${v}
          </text>
        </g>
      ))}
      {[2, 4, 6, 8].map((v) => (
        <text key={v} x={W - padR + 8} y={toYPe(v) + 3.5} textAnchor="start" className="fill-[#B45309] font-mono text-[10px]">
          ${v}
        </text>
      ))}

      {/* Duopoly reference line */}
      <line x1={padL} y1={duopolyY} x2={W - padR} y2={duopolyY} stroke="#78716C" strokeWidth="1.25" strokeDasharray="4 3" />
      <text
        x={padL + 6}
        y={duopolyY - 5}
        direction={isFa ? 'rtl' : 'ltr'}
        textAnchor={isFa ? 'end' : 'start'}
        className={`fill-[#57534E] text-[9.5px] ${isFa ? '' : 'font-mono'}`}
      >
        {isFa ? 'انحصار دوجانبه P^D = $18.00' : 'Duopoly P^D = $18.00'}
      </text>

      {/* Curves */}
      <path d={pathP} fill="none" stroke="#1D4ED8" strokeWidth="2.75" />
      <path d={pathPe} fill="none" stroke="#B45309" strokeWidth="2.5" strokeDasharray="6 3" />

      {/* Baseline marker at rho=0.2 */}
      {(() => {
        const b = solveCase2PaperLeadersSymmetric({ ...BASELINE_PARAMS, te1, rho: 0.2 });
        return (
          <g>
            <circle cx={toX(0.2)} cy={toYP(b.PA)} r="4.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx={toX(0.2)} cy={toYPe(b.Pe)} r="4.5" fill="#B45309" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        );
      })()}

      {/* Axes */}
      <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#1A1816" strokeWidth="1.25" />
      <line x1={W - padR} y1={padT} x2={W - padR} y2={H - padB} stroke="#B45309" strokeWidth="1.25" />
      <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#1A1816" strokeWidth="1.25" />

      {[0.1, 0.2, 0.3, 0.4, 0.5].map((r) => (
        <text key={r} x={toX(r)} y={H - padB + 15} textAnchor="middle" className="fill-[#57534E] font-mono text-[10px]">
          {r.toFixed(1)}
        </text>
      ))}
      <text
        x={padL + plotW / 2}
        y={H - 8}
        textAnchor="middle"
        direction={isFa ? 'rtl' : 'ltr'}
        className="fill-[#57534E] text-[10.5px] font-medium"
      >
        {isFa ? 'سهم مصرف‌کنندگان علاقه‌مند به کتاب الکترونیکی (ρ)' : 'Share of Consumers Considering E-Books (ρ)'}
      </text>
      <text
        x={padL}
        y={padT - 8}
        textAnchor={isFa ? 'end' : 'start'}
        direction={isFa ? 'rtl' : 'ltr'}
        className="fill-[#1D4ED8] text-[10px] font-semibold"
      >
        {isFa ? 'قیمت کاغذی P^2 (چپ)' : 'Paper Price P^2 (Left)'}
      </text>
      <text
        x={W - padR}
        y={padT - 8}
        textAnchor={isFa ? 'start' : 'end'}
        direction={isFa ? 'rtl' : 'ltr'}
        className="fill-[#B45309] text-[10px] font-semibold"
      >
        {isFa ? 'قیمت الکترونیکی P_e^2 (راست)' : 'E-Book Price P_e^2 (Right)'}
      </text>

      {/* Dynamic Slope Annotation */}
      <text
        x={padL + plotW - 6}
        y={padT + 18}
        textAnchor={isFa ? 'start' : 'end'}
        direction={isFa ? 'rtl' : 'ltr'}
        className={`text-[10px] font-semibold ${isRelaxed ? 'fill-[#B91C1C]' : 'fill-[#15803D]'}`}
      >
        {isRelaxed
          ? isFa
            ? '▲ افزایش هر دو قیمت با ρ (کاهش شدت رقابت)'
            : '▲ Both prices rise in ρ (Competition Relaxed)'
          : isFa
            ? '▼ کاهش هر دو قیمت با ρ (جنگ قیمتی)'
            : '▼ Both prices fall in ρ (Price War)'}
      </text>
    </svg>
  );
};

/* ============================================================================
 * 2. Section 5.1 Dual Asymmetry Charts: Prices vs k (m=1) & U-Shape vs m (k=1)
 * ========================================================================== */
export const AsymmetryDualCharts: React.FC = () => {
  const { isFa } = useLanguage();
  const [selectedM, setSelectedM] = useState(CRITICAL_M_STAR);

  // Left chart: k from 0.72 to 1.0 (m = 1)
  const ks = Array.from({ length: 29 }, (_, i) => 0.72 + i * 0.01);
  const kPts = ks.map((k) => {
    const eq = solveCase1IndependentLeader({ ...BASELINE_PARAMS, k, m: 1 });
    return { k, Pe: eq.Pe, PA: eq.PA };
  });

  // Right chart: m from 0.02 to 1.0 (k = 1)
  const ms = Array.from({ length: 50 }, (_, i) => 0.02 + (i * 0.98) / 49);
  const mPts = ms.map((m) => {
    const eq = solveCase1IndependentLeader({ ...BASELINE_PARAMS, k: 1, m });
    return { m, Pe: eq.Pe, PA: eq.PA, PB: eq.PB };
  });

  const eqAtM = solveCase1IndependentLeader({ ...BASELINE_PARAMS, k: 1, m: selectedM });

  const W = 380;
  const H = 225;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const kToX = (k: number) => padL + ((k - 0.72) / 0.28) * plotW;
  const kPeToY = (pe: number) => padT + (1 - (pe - 2.6) / 1.0) * plotH;

  const mToX = (m: number) => padL + m * plotW;
  const mPeMin = 3.25;
  const mPeMax = 3.52;
  const mPeToY = (pe: number) => padT + (1 - (pe - mPeMin) / (mPeMax - mPeMin)) * plotH;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Left: Effect of physical asymmetry k (m=1) */}
      <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <h3 className="text-sm font-semibold text-[#1A1816]">
            {isFa ? 'الف) عدم تقارن فیزیکی (k با m = 1)' : 'A. Physical Asymmetry (k, with m = 1)'}
          </h3>
          <span className={`text-xs text-[#57534E] ${isFa ? '' : 'font-mono'}`}>
            {isFa ? 'k ↓ = نفوذ بیشتر آنلاین' : 'k ↓ = Stronger Online Reach'}
          </span>
        </div>
        <svg direction="ltr" viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
          {[2.8, 3.0, 3.2, 3.4].map((v) => (
            <g key={v}>
              <line x1={padL} y1={kPeToY(v)} x2={W - padR} y2={kPeToY(v)} stroke="#EAE7DF" />
              <text x={padL - 7} y={kPeToY(v) + 3.5} textAnchor="end" className="fill-[#57534E] font-mono text-[9.5px]">
                ${v.toFixed(1)}
              </text>
            </g>
          ))}
          <path
            d={kPts.map((d, i) => `${i === 0 ? 'M' : 'L'} ${kToX(d.k).toFixed(1)} ${kPeToY(d.Pe).toFixed(1)}`).join(' ')}
            fill="none"
            stroke="#B45309"
            strokeWidth="2.75"
          />
          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#1A1816" strokeWidth="1.2" />
          <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#1A1816" strokeWidth="1.2" />
          {[0.75, 0.85, 0.95, 1.0].map((v) => (
            <text key={v} x={kToX(v)} y={H - padB + 14} textAnchor="middle" className="fill-[#57534E] font-mono text-[9.5px]">
              {v.toFixed(2)}
            </text>
          ))}
          <text
            x={padL + plotW / 2}
            y={H - 6}
            textAnchor="middle"
            direction={isFa ? 'rtl' : 'ltr'}
            className="fill-[#57534E] text-[10px]"
          >
            {isFa ? 'پارامتر عدم تقارن بازار فیزیکی (k)' : 'Physical Market Asymmetry Parameter (k)'}
          </text>
          <text
            x={padL + 8}
            y={padT + 14}
            textAnchor={isFa ? 'end' : 'start'}
            direction={isFa ? 'rtl' : 'ltr'}
            className="fill-[#B45309] text-[10px] font-semibold"
          >
            {isFa ? 'قیمت الکترونیکی P_e^1(k) به‌طور یکنواخت افزایشی است' : 'E-Book Price P_e^1(k) rises monotonically'}
          </text>
        </svg>
        <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
          {isFa ? (
            <>
              با کاهش <span className="math-var">k</span>، فروشنده A به خوانندگان بیشتری دسترسی می‌یابد و E ناچار به کاهش{' '}
              <span className="math-var">P</span><sub>e</sub> می‌شود؛ رقابت قیمتی تشدید شده و فروشنده آفلاین B قیمت، سهم و سود از دست می‌دهد.
            </>
          ) : (
            <>
              As <span className="math-var">k</span> falls, Seller A reaches more readers, forcing E to cut{' '}
              <span className="math-var">P</span><sub>e</sub>. Price competition intensifies and Offline Seller B loses price, share, and profit.
            </>
          )}
        </p>
      </div>

      {/* Right: Non-monotonic U-Shape in m (k=1) */}
      <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <h3 className="text-sm font-semibold text-[#1A1816]">
            {isFa ? 'ب) منحنی U عدم تقارن دیجیتال (m با k = 1)' : 'B. E-Book Asymmetry U-Curve (m, with k = 1)'}
          </h3>
          <span className="font-mono text-xs text-[#B91C1C] font-medium" dir="ltr">
            m* = √2 − 1 ≈ 0.414
          </span>
        </div>
        <svg direction="ltr" viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
          {[3.3, 3.35, 3.4, 3.45, 3.5].map((v) => (
            <g key={v}>
              <line x1={padL} y1={mPeToY(v)} x2={W - padR} y2={mPeToY(v)} stroke="#EAE7DF" />
              <text x={padL - 7} y={mPeToY(v) + 3.5} textAnchor="end" className="fill-[#57534E] font-mono text-[9.5px]">
                ${v.toFixed(2)}
              </text>
            </g>
          ))}

          {/* Critical threshold vertical line */}
          <line
            x1={mToX(CRITICAL_M_STAR)}
            y1={padT}
            x2={mToX(CRITICAL_M_STAR)}
            y2={H - padB}
            stroke="#B91C1C"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          <text
            x={mToX(CRITICAL_M_STAR) + 5}
            y={padT + 12}
            textAnchor={isFa ? 'end' : 'start'}
            direction={isFa ? 'rtl' : 'ltr'}
            className={`fill-[#B91C1C] text-[9.5px] font-semibold ${isFa ? '' : 'font-mono'}`}
          >
            {isFa ? 'کمینه در m* = 0.414' : 'Min at m* = 0.414'}
          </text>

          {/* U-shaped Pe curve */}
          <path
            d={mPts.map((d, i) => `${i === 0 ? 'M' : 'L'} ${mToX(d.m).toFixed(1)} ${mPeToY(d.Pe).toFixed(1)}`).join(' ')}
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="2.75"
          />

          {/* Interactive cursor point */}
          <circle
            cx={mToX(selectedM)}
            cy={mPeToY(eqAtM.Pe)}
            r="5"
            fill="#1D4ED8"
            stroke="#FFFFFF"
            strokeWidth="2"
          />

          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#1A1816" strokeWidth="1.2" />
          <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#1A1816" strokeWidth="1.2" />
          {[0, 0.25, 0.5, 0.75, 1.0].map((v) => (
            <text key={v} x={mToX(v)} y={H - padB + 14} textAnchor="middle" className="fill-[#57534E] font-mono text-[9.5px]">
              {v.toFixed(2)}
            </text>
          ))}
          <text
            x={padL + plotW / 2}
            y={H - 6}
            textAnchor="middle"
            direction={isFa ? 'rtl' : 'ltr'}
            className="fill-[#57534E] text-[10px]"
          >
            {isFa ? 'پارامتر عدم تقارن بازار الکترونیکی (m)' : 'E-Book Market Asymmetry Parameter (m)'}
          </text>
        </svg>

        <div className="mt-1.5 flex items-center gap-3">
          <label htmlFor="u-curve-m" className="text-xs font-medium text-[#1A1816] whitespace-nowrap">
            {isFa ? (
              <>
                بررسی <span dir="ltr" className="font-mono">m = {selectedM.toFixed(2)}</span>
              </>
            ) : (
              <>
                Inspect m = <span className="font-mono">{selectedM.toFixed(2)}</span>
              </>
            )}
          </label>
          <input
            id="u-curve-m"
            dir="ltr"
            type="range"
            min="0.02"
            max="1.0"
            step="0.01"
            value={selectedM}
            onChange={(e) => setSelectedM(parseFloat(e.target.value))}
            className="academic-slider flex-1"
          />
          <span className="font-mono text-xs text-[#1D4ED8] font-semibold tabular-nums whitespace-nowrap" dir="ltr">
            P_e = ${eqAtM.Pe.toFixed(3)} · P_A = ${eqAtM.PA.toFixed(3)}
          </span>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. Figure 5: 3D Isometric Surface Plot of TR_IE/TR_AE and TR_IE/TR_BE
 * ========================================================================== */
export const Figure5SurfaceViz: React.FC = () => {
  const { isFa } = useLanguage();
  const [surface, setSurface] = useState<'AE' | 'BE'>('AE');
  const [hovered, setHovered] = useState<{ m: number; k: number; val: number } | null>(null);

  const stepsM = 10;
  const stepsK = 8;
  const mVals = Array.from({ length: stepsM + 1 }, (_, i) => i / stepsM);
  const kVals = Array.from({ length: stepsK + 1 }, (_, j) => 0.9 + (j / stepsK) * 0.1);

  const zMin = surface === 'AE' ? 1.05 : 0.998;
  const zMax = surface === 'AE' ? 1.072 : 1.056;

  // Isometric projection: m goes down-right, k goes up-right, z goes up
  const project = (m: number, k: number, z: number) => {
    const kn = (k - 0.9) / 0.1; // 0..1
    const zn = Math.max(0, Math.min(1, (z - zMin) / (zMax - zMin)));
    const originX = 92;
    const originY = 205;
    const x = originX + m * 175 + kn * 165;
    const y = originY + m * 68 - kn * 62 - zn * 112;
    return { x, y };
  };

  const grid: { m: number; k: number; val: number; pt: { x: number; y: number } }[][] = [];
  for (let i = 0; i <= stepsM; i++) {
    const row: { m: number; k: number; val: number; pt: { x: number; y: number } }[] = [];
    for (let j = 0; j <= stepsK; j++) {
      const m = mVals[i];
      const k = kVals[j];
      const cmp = compareOwnershipRegimes({ ...BASELINE_PARAMS, m, k });
      const val = surface === 'AE' ? cmp.ratioIEtoAE : cmp.ratioIEtoBE;
      row.push({ m, k, val, pt: project(m, k, val) });
    }
    grid.push(row);
  }

  // Build quads back-to-front (high k to low k, low m to high m)
  const quads: {
    key: string;
    points: string;
    fill: string;
    m: number;
    k: number;
    val: number;
  }[] = [];

  for (let j = stepsK - 1; j >= 0; j--) {
    for (let i = 0; i < stepsM; i++) {
      const p00 = grid[i][j];
      const p10 = grid[i + 1][j];
      const p11 = grid[i + 1][j + 1];
      const p01 = grid[i][j + 1];
      const avgVal = (p00.val + p10.val + p11.val + p01.val) / 4;
      const t = Math.max(0, Math.min(1, (avgVal - zMin) / (zMax - zMin)));
      const fill =
        surface === 'AE'
          ? `rgba(${Math.round(185 + 35 * t)}, ${Math.round(215 - 120 * t)}, ${Math.round(240 - 140 * t)}, 0.88)`
          : `rgba(${Math.round(210 - 150 * t)}, ${Math.round(235 - 70 * t)}, ${Math.round(220 - 110 * t)}, 0.88)`;
      quads.push({
        key: `${i}-${j}`,
        points: `${p00.pt.x.toFixed(1)},${p00.pt.y.toFixed(1)} ${p10.pt.x.toFixed(1)},${p10.pt.y.toFixed(1)} ${p11.pt.x.toFixed(1)},${p11.pt.y.toFixed(1)} ${p01.pt.x.toFixed(1)},${p01.pt.y.toFixed(1)}`,
        fill,
        m: (p00.m + p10.m) / 2,
        k: (p00.k + p01.k) / 2,
        val: avgVal,
      });
    }
  }

  // Base floor box corners
  const b00 = project(0, 0.9, zMin);
  const b10 = project(1, 0.9, zMin);
  const b11 = project(1, 1.0, zMin);
  const b01 = project(0, 1.0, zMin);
  const t00 = project(0, 0.9, zMax);

  return (
    <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1 p-1 bg-[#EFECE6] rounded-md">
          <button
            type="button"
            onClick={() => {
              setSurface('AE');
              setHovered(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
              surface === 'AE' ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-[#57534E] hover:text-[#1A1816]'
            }`}
          >
            {isFa ? 'مالکیت آنلاین A (TR_IE / TR_AE)' : 'Online A Owns E (TR_IE / TR_AE)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSurface('BE');
              setHovered(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
              surface === 'BE' ? 'bg-white text-[#166534] shadow-xs' : 'text-[#57534E] hover:text-[#1A1816]'
            }`}
          >
            {isFa ? 'مالکیت آفلاین B (TR_IE / TR_BE)' : 'Offline B Owns E (TR_IE / TR_BE)'}
          </button>
        </div>

        <div className="text-xs text-[#1A1816] tabular-nums">
          {hovered ? (
            <span className="font-mono" dir="ltr">
              m={hovered.m.toFixed(2)}, k={hovered.k.toFixed(3)} → {hovered.val.toFixed(4)}
            </span>
          ) : (
            <span className="text-[#57534E]">
              {isFa
                ? 'نشانگر را روی سطح ببرید تا نسبت دقیق (m, k) نمایش داده شود'
                : 'Hover surface tiles to inspect exact (m, k) ratio'}
            </span>
          )}
        </div>
      </div>

      <svg direction="ltr" viewBox="0 0 470 300" className="w-full h-auto max-h-[305px] select-none">
        {/* Base floor & vertical Z axis */}
        <polygon
          points={`${b00.x},${b00.y} ${b10.x},${b10.y} ${b11.x},${b11.y} ${b01.x},${b01.y}`}
          fill="#F8F7F4"
          stroke="#CFCBC2"
          strokeWidth="1"
        />
        <line x1={b00.x} y1={b00.y} x2={t00.x} y2={t00.y} stroke="#1A1816" strokeWidth="1.25" />

        {/* Z-axis ticks */}
        {[0, 0.5, 1].map((frac) => {
          const zv = zMin + frac * (zMax - zMin);
          const p = project(0, 0.9, zv);
          return (
            <g key={frac}>
              <line x1={p.x - 4} y1={p.y} x2={p.x} y2={p.y} stroke="#1A1816" strokeWidth="1" />
              <text x={p.x - 8} y={p.y + 3} textAnchor="end" className="fill-[#57534E] font-mono text-[9.5px]">
                {zv.toFixed(3)}
              </text>
            </g>
          );
        })}

        {/* Surface Mesh Quads */}
        {quads.map((q) => (
          <polygon
            key={q.key}
            points={q.points}
            fill={q.fill}
            stroke="#1A1816"
            strokeOpacity="0.32"
            strokeWidth="0.7"
            className="cursor-crosshair transition-opacity hover:opacity-100"
            onMouseEnter={() => setHovered({ m: q.m, k: q.k, val: q.val })}
          />
        ))}

        {/* Axis labels */}
        <text
          x={(b00.x + b10.x) / 2 - 28}
          y={(b00.y + b10.y) / 2 + 34}
          textAnchor="middle"
          direction={isFa ? 'rtl' : 'ltr'}
          className="fill-[#1A1816] text-[10.5px] font-semibold"
        >
          {isFa ? 'عدم تقارن دیجیتال m (0 تا 1)' : 'E-book Asymmetry m (0 → 1)'}
        </text>
        <text
          x={(b10.x + b11.x) / 2 + 34}
          y={(b10.y + b11.y) / 2 + 24}
          textAnchor="middle"
          direction={isFa ? 'rtl' : 'ltr'}
          className="fill-[#1A1816] text-[10.5px] font-semibold"
        >
          {isFa ? 'فیزیکی k (0.90 تا 1.00)' : 'Physical k (0.90 → 1.00)'}
        </text>
        <text x={t00.x - 18} y={t00.y - 16} textAnchor="middle" className="fill-[#1A1816] font-mono text-[10.5px] font-semibold">
          {surface === 'AE' ? 'TR_IE / TR_AE' : 'TR_IE / TR_BE'}
        </text>
      </svg>
    </div>
  );
};

/* ============================================================================
 * 4. Figure 6: Total Readership TR_IE, TR_BE, TR_D, TR_AE vs m
 * ========================================================================== */
export const Figure6ReadershipChart: React.FC<{ k: number }> = ({ k }) => {
  const { isFa } = useLanguage();
  const [inspectM, setInspectM] = useState(0.5);

  const ms = Array.from({ length: 41 }, (_, i) => i / 40);
  const series = ms.map((m) => {
    const cmp = compareOwnershipRegimes({ ...BASELINE_PARAMS, k, m });
    return {
      m,
      TR_IE: cmp.independent.totalReadership,
      TR_BE: cmp.offlineOwnsE.totalReadership,
      TR_D: cmp.duopoly.totalReadership,
      TR_AE: cmp.onlineOwnsE.totalReadership,
    };
  });

  const current = compareOwnershipRegimes({ ...BASELINE_PARAMS, k, m: inspectM });

  const allVals = series.flatMap((s) => [s.TR_IE, s.TR_BE, s.TR_D, s.TR_AE]);
  const yMin = Math.floor((Math.min(...allVals) - 0.01) * 100) / 100;
  const yMax = Math.ceil((Math.max(...allVals) + 0.01) * 100) / 100;

  const W = 520;
  const H = 265;
  const padL = 54;
  const padR = 54;
  const padT = 22;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (m: number) => padL + m * plotW;
  const toY = (tr: number) => padT + (1 - (tr - yMin) / (yMax - yMin)) * plotH;

  const mkPath = (key: 'TR_IE' | 'TR_BE' | 'TR_D' | 'TR_AE') =>
    series.map((s, i) => `${i === 0 ? 'M' : 'L'} ${toX(s.m).toFixed(1)} ${toY(s[key]).toFixed(1)}`).join(' ');

  const last = series[series.length - 1];

  return (
    <div>
      <svg
        direction="ltr"
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto select-none"
        role="img"
        aria-label={
          isFa
            ? `شکل ۶ منحنی‌های کل کتاب‌خوانی بر حسب m در k برابر ${k.toFixed(2)}`
            : `Figure 6 Total Readership curves as a function of m with k equal to ${k.toFixed(2)}`
        }
      >
        {/* Horizontal gridlines */}
        {Array.from({ length: 5 }, (_, idx) => yMin + (idx / 4) * (yMax - yMin)).map((v, idx) => (
          <g key={idx}>
            <line x1={padL} y1={toY(v)} x2={W - padR} y2={toY(v)} stroke="#E7E4DC" />
            <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" className="fill-[#57534E] font-mono text-[10px]">
              {v.toFixed(2)}
            </text>
          </g>
        ))}

        {/* Vertical inspection crosshair */}
        <line
          x1={toX(inspectM)}
          y1={padT}
          x2={toX(inspectM)}
          y2={H - padB}
          stroke="#A8A29E"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />

        {/* Curves */}
        <path d={mkPath('TR_IE')} fill="none" stroke="#B45309" strokeWidth="2.75" />
        <path d={mkPath('TR_BE')} fill="none" stroke="#15803D" strokeWidth="2.5" />
        <path d={mkPath('TR_D')} fill="none" stroke="#57534E" strokeWidth="1.75" strokeDasharray="5 4" />
        <path d={mkPath('TR_AE')} fill="none" stroke="#B91C1C" strokeWidth="2.75" />

        {/* Points at inspectM */}
        <circle cx={toX(inspectM)} cy={toY(current.independent.totalReadership)} r="4" fill="#B45309" stroke="#FFF" strokeWidth="1.5" />
        <circle cx={toX(inspectM)} cy={toY(current.offlineOwnsE.totalReadership)} r="4" fill="#15803D" stroke="#FFF" strokeWidth="1.5" />
        <circle cx={toX(inspectM)} cy={toY(current.duopoly.totalReadership)} r="3.5" fill="#57534E" stroke="#FFF" strokeWidth="1.5" />
        <circle cx={toX(inspectM)} cy={toY(current.onlineOwnsE.totalReadership)} r="4" fill="#B91C1C" stroke="#FFF" strokeWidth="1.5" />

        {/* Callout at m = 0 where TR_BE == TR_IE */}
        <circle cx={toX(0)} cy={toY(series[0].TR_IE)} r="4.5" fill="none" stroke="#15803D" strokeWidth="2" />
        <line
          x1={toX(0)}
          y1={toY(series[0].TR_IE) - 5}
          x2={toX(0) + 12}
          y2={toY(series[0].TR_IE) - 24}
          stroke="#15803D"
          strokeWidth="1"
        />
        <text
          x={toX(0) + 15}
          y={toY(series[0].TR_IE) - 24}
          textAnchor={isFa ? 'end' : 'start'}
          direction={isFa ? 'rtl' : 'ltr'}
          className={`fill-[#15803D] text-[9.5px] font-semibold ${isFa ? '' : 'font-mono'}`}
        >
          {isFa ? 'در m=0: TR_BE = TR_IE' : 'At m=0: TR_BE = TR_IE'}
        </text>

        {/* Direct Right-End Labels */}
        <text x={W - padR + 6} y={toY(last.TR_IE) + 3.5} className="fill-[#B45309] font-mono text-[10.5px] font-bold">
          TR_IE
        </text>
        <text x={W - padR + 6} y={toY(last.TR_D) + 1} className="fill-[#57534E] font-mono text-[10.5px] font-semibold">
          TR_D
        </text>
        <text x={W - padR + 6} y={toY(last.TR_AE) + 7} className="fill-[#B91C1C] font-mono text-[10.5px] font-bold">
          TR_AE
        </text>
        <text x={toX(0.45)} y={toY(series[18].TR_BE) - 8} className="fill-[#15803D] font-mono text-[10.5px] font-bold">
          TR_BE
        </text>

        {/* Axes */}
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#1A1816" strokeWidth="1.25" />
        <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#1A1816" strokeWidth="1.25" />

        {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((m) => (
          <text key={m} x={toX(m)} y={H - padB + 15} textAnchor="middle" className="fill-[#57534E] font-mono text-[10px]">
            {m.toFixed(1)}
          </text>
        ))}
        <text
          x={padL + plotW / 2}
          y={H - 6}
          textAnchor="middle"
          direction={isFa ? 'rtl' : 'ltr'}
          className="fill-[#57534E] text-[10.5px] font-medium"
        >
          {isFa
            ? 'عدم تقارن بازار الکترونیکی (m) · 0 = عدم تقارن کامل، 1 = متقارن'
            : 'E-Book Market Asymmetry (m) · 0 = Perfect Asymmetry, 1 = Symmetric'}
        </text>
      </svg>

      {/* Interactive Slider Readout */}
      <div className="mt-2 bg-[#F8F7F4] border border-[#DFDCD4] rounded-md px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-[200px] flex-1">
          <label htmlFor="fig6-m-slider" className="text-xs font-semibold text-[#1A1816] whitespace-nowrap">
            {isFa ? (
              <>
                برش <span dir="ltr" className="font-mono">m = {inspectM.toFixed(2)}</span>
              </>
            ) : (
              <>
                Slice m = <span className="font-mono">{inspectM.toFixed(2)}</span>
              </>
            )}
          </label>
          <input
            id="fig6-m-slider"
            dir="ltr"
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={inspectM}
            onChange={(e) => setInspectM(parseFloat(e.target.value))}
            className="academic-slider flex-1"
          />
        </div>
        <div className="flex items-center gap-4 font-mono text-xs tabular-nums" dir="ltr">
          <span className="text-[#B45309] font-semibold">IE: {current.independent.totalReadership.toFixed(3)}</span>
          <span className="text-[#15803D] font-semibold">BE: {current.offlineOwnsE.totalReadership.toFixed(3)}</span>
          <span className="text-[#57534E]">Duop: {current.duopoly.totalReadership.toFixed(3)}</span>
          <span className="text-[#B91C1C] font-semibold">AE: {current.onlineOwnsE.totalReadership.toFixed(3)}</span>
        </div>
      </div>
    </div>
  );
};
