import React from 'react';
import { BASELINE_PARAMS, solveDuopoly } from '../../model/ebookModel';
import { useLanguage } from '../../context/LanguageContext';

interface SalopCircleVizProps {
  k: number;
  showEbookCenter?: boolean;
  compact?: boolean;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export const SalopCircleViz: React.FC<SalopCircleVizProps> = ({
  k,
  showEbookCenter = false,
  compact = false,
}) => {
  const { isFa } = useLanguage();
  const res = solveDuopoly({ ...BASELINE_PARAMS, k });
  const cx = 180;
  const cy = 165;
  const r = compact ? 105 : 118;

  // Circle has circumference 1 -> 360 degrees.
  // Seller A is at 0 deg (top), Seller B is at 180 deg (bottom).
  // Clamp arc half-angles so they visually remain clear even near boundary
  const halfAngleA = Math.min(88, res.yA * 360);
  const halfAngleB = Math.min(88, res.yBdist * 360);

  const arcA = describeArc(cx, cy, r, -halfAngleA, halfAngleA);
  const arcB = describeArc(cx, cy, r, 180 - halfAngleB, 180 + halfAngleB);

  const yAMarkR = polarToCartesian(cx, cy, r, halfAngleA);
  const yAMarkL = polarToCartesian(cx, cy, r, -halfAngleA);
  const yBMarkR = polarToCartesian(cx, cy, r, 180 - halfAngleB);
  const yBMarkL = polarToCartesian(cx, cy, r, 180 + halfAngleB);

  return (
    <svg
      direction="ltr"
      viewBox="0 0 360 330"
      className="w-full h-auto max-h-[340px] select-none"
      role="img"
      aria-label={
        isFa
          ? `مدل دایره واحد سالوپ با عدم تقارن فیزیکی k برابر ${k.toFixed(2)}`
          : `Salop unit circle model with physical asymmetry k equal to ${k.toFixed(2)}`
      }
    >
      {/* Subtle reference grid cross */}
      <line x1={cx - r - 18} y1={cy} x2={cx + r + 18} y2={cy} stroke="#DFDCD4" strokeDasharray="3 4" strokeWidth="1" />
      <line x1={cx} y1={cy - r - 18} x2={cx} y2={cy + r + 18} stroke="#DFDCD4" strokeDasharray="3 4" strokeWidth="1" />

      {/* Base uncovered circle */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#D6D3CB" strokeWidth="8" />

      {/* Seller A (Online) catchment arc */}
      <path
        d={arcA}
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="9"
        strokeLinecap="round"
        style={{ transition: 'd 220ms ease' }}
      />

      {/* Seller B (Offline) catchment arc */}
      <path
        d={arcB}
        fill="none"
        stroke="#15803D"
        strokeWidth="9"
        strokeLinecap="round"
        style={{ transition: 'd 220ms ease' }}
      />

      {/* Indifference boundary ticks */}
      {[yAMarkR, yAMarkL].map((pt, idx) => (
        <circle key={`ya-${idx}`} cx={pt.x} cy={pt.y} r="4.5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
      ))}
      {[yBMarkR, yBMarkL].map((pt, idx) => (
        <circle key={`yb-${idx}`} cx={pt.x} cy={pt.y} r="4.5" fill="#FFFFFF" stroke="#15803D" strokeWidth="2" />
      ))}

      {/* Optional E-book Seller E in center */}
      {showEbookCenter && (
        <g>
          <circle cx={cx} cy={cy} r="44" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx={cx} cy={cy - 10} r="8" fill="#B45309" />
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            direction={isFa ? 'rtl' : 'ltr'}
            className="fill-[#92400E] text-[10px] font-semibold"
          >
            {isFa ? 'فروشنده E' : 'E-Book Seller E'}
          </text>
        </g>
      )}

      {/* Uncovered label on center */}
      {!showEbookCenter && (
        <g>
          <text
            x={cx}
            y={cy - 10}
            textAnchor="middle"
            direction={isFa ? 'rtl' : 'ltr'}
            className="fill-[#57534E] text-[11px] font-medium"
          >
            {isFa ? 'محیط دایره = 1' : 'Circumference = 1'}
          </text>
          <text x={cx} y={cy + 7} textAnchor="middle" className="fill-[#1A1816] font-mono text-[12px] font-semibold">
            S_B / S_A = k = {k.toFixed(2)}
          </text>
          <text
            x={cx}
            y={cy + 24}
            textAnchor="middle"
            direction={isFa ? 'rtl' : 'ltr'}
            className="fill-[#57534E] text-[10.5px]"
          >
            {isFa
              ? `بدون پوشش: ${Math.max(0, (1 - res.totalReadership) * 100).toFixed(1)}%`
              : `Uncovered: ${Math.max(0, (1 - res.totalReadership) * 100).toFixed(1)}%`}
          </text>
        </g>
      )}

      {/* Seller A Node (Top) */}
      <circle cx={cx} cy={cy - r} r="8" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2.5" />
      <text
        x={cx}
        y={cy - r - 16}
        textAnchor="middle"
        direction={isFa ? 'rtl' : 'ltr'}
        className="fill-[#1E3A8A] text-[11.5px] font-semibold"
      >
        {isFa ? 'فروشنده A (آنلاین) · عدم مطلوبیت kt' : 'Seller A (Online) · disutility kt'}
      </text>

      {/* Seller B Node (Bottom) */}
      <circle cx={cx} cy={cy + r} r="8" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" />
      <text
        x={cx}
        y={cy + r + 24}
        textAnchor="middle"
        direction={isFa ? 'rtl' : 'ltr'}
        className="fill-[#166534] text-[11.5px] font-semibold"
      >
        {isFa ? 'فروشنده B (آفلاین) · عدم مطلوبیت t' : 'Seller B (Offline) · disutility t'}
      </text>

      {/* Quarter labels */}
      <text x={cx + r + 14} y={cy + 4} textAnchor="start" className="fill-[#78716C] font-mono text-[10px]">
        x = 1/4
      </text>
      <text x={cx - r - 14} y={cy + 4} textAnchor="end" className="fill-[#78716C] font-mono text-[10px]">
        x = 1/4
      </text>
    </svg>
  );
};
