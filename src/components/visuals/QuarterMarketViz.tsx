import React from 'react';
import {
  ModelParams,
  solveCase1IndependentLeader,
  solveCase2PaperLeadersSymmetric,
  solveDuopoly,
} from '../../model/ebookModel';
import { useLanguage } from '../../context/LanguageContext';

interface QuarterMarketVizProps {
  mode: 'case1' | 'case2';
  params: ModelParams;
}

/**
 * Recreates Figures 3 and 4 from Jiang & Katsamakas (2010):
 * One-quarter circular market in (x, disutility) space for Seller A at x = 0.
 */
export const QuarterMarketViz: React.FC<QuarterMarketVizProps> = ({ mode, params }) => {
  const { isFa } = useLanguage();
  const symParams = { ...params, k: 1, m: 1 };
  const duopoly = solveDuopoly(symParams);
  const eq =
    mode === 'case1'
      ? solveCase1IndependentLeader(symParams)
      : solveCase2PaperLeadersSymmetric(symParams);

  const W = 490;
  const H = 305;
  const padL = 78;
  const padR = 28;
  const padT = 28;
  const padB = 56;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (xVal: number) => padL + (Math.max(0, Math.min(0.25, xVal)) / 0.25) * plotW;
  const toY = (prob: number) => padT + (1 - Math.max(0, Math.min(1, prob))) * plotH;

  const xDuopoly = toX(duopoly.yA);
  const xNewY = toX(eq.yA);
  const xYp = toX(eq.ypA);
  const yRho = toY(symParams.rho);
  const yTop = toY(1);
  const yBot = toY(0);
  const xRight = toX(0.25);

  const priceRose = eq.PA > duopoly.PA;

  return (
    <div className="w-full">
      <svg
        direction="ltr"
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto select-none"
        role="img"
        aria-label={
          isFa
            ? `نقشه سهم بازار ربع دایره برای ${mode === 'case1' ? 'حالت ۱' : 'حالت ۲'}`
            : `Quarter circle market share map for ${mode === 'case1' ? 'Case 1' : 'Case 2'}`
        }
      >
        {/* Plot Background (Unserved consumers) */}
        <rect x={padL} y={padT} width={plotW} height={plotH} fill="#F5F3EE" stroke="#DFDCD4" strokeWidth="1" />

        {/* Region 1: Seller A Paper Book — High disutility (te2) from 0 to y */}
        <rect
          x={padL}
          y={yTop}
          width={Math.max(0, xNewY - padL)}
          height={yRho - yTop}
          fill="#DBEAFE"
          stroke="#1D4ED8"
          strokeWidth="1"
        />

        {/* Region 2: Seller A Paper Book — Low disutility (te1) loyal buyers from 0 to yp */}
        <rect
          x={padL}
          y={yRho}
          width={Math.max(0, xYp - padL)}
          height={yBot - yRho}
          fill="#BFDBFE"
          stroke="#1D4ED8"
          strokeWidth="1"
        />

        {/* Highlight delta region between yD and y in te2 band */}
        {priceRose ? (
          /* Priced-out readers (lost paper buyers in Case 2) */
          <rect
            x={xNewY}
            y={yTop}
            width={Math.max(0, xDuopoly - xNewY)}
            height={yRho - yTop}
            fill="#FEE2E2"
            stroke="#B91C1C"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
        ) : (
          /* Newly served paper buyers (Case 1 price cut) */
          <rect
            x={xDuopoly}
            y={yTop}
            width={Math.max(0, xNewY - xDuopoly)}
            height={yRho - yTop}
            fill="#DCFCE7"
            stroke="#15803D"
            strokeWidth="1"
          />
        )}

        {/* Region 3: E-book buyers (type te1 from yp to 0.25) */}
        {/* Cannibalized paper buyers [yp, yD] */}
        <rect
          x={xYp}
          y={yRho}
          width={Math.max(0, Math.min(xDuopoly, xRight) - xYp)}
          height={yBot - yRho}
          fill="#FDE68A"
          stroke="#B45309"
          strokeWidth="1"
        />
        {/* Newly served e-book readers [yD, 0.25] */}
        <rect
          x={Math.max(xYp, xDuopoly)}
          y={yRho}
          width={Math.max(0, xRight - Math.max(xYp, xDuopoly))}
          height={yBot - yRho}
          fill="#F59E0B"
          fillOpacity="0.45"
          stroke="#B45309"
          strokeWidth="1"
        />

        {/* Vertical dotted line: Duopoly marginal customer y^D */}
        <line
          x1={xDuopoly}
          y1={padT - 6}
          x2={xDuopoly}
          y2={yBot}
          stroke="#57534E"
          strokeWidth="1.75"
          strokeDasharray="4 3"
        />
        <text
          x={xDuopoly}
          y={padT - 10}
          textAnchor="middle"
          className="fill-[#57534E] font-mono text-[10px] font-medium"
        >
          y^D ({duopoly.yA.toFixed(3)})
        </text>

        {/* Solid vertical line: New marginal paper customer y */}
        <line x1={xNewY} y1={padT} x2={xNewY} y2={yBot} stroke="#1E3A8A" strokeWidth="2" />
        <text
          x={xNewY - 2}
          y={yBot + 29}
          textAnchor="middle"
          className="fill-[#1E3A8A] font-mono text-[10.5px] font-semibold"
        >
          y ({eq.yA.toFixed(3)})
        </text>

        {/* Solid vertical line: Indifference point y_p */}
        <line x1={xYp} y1={yRho} x2={xYp} y2={yBot} stroke="#92400E" strokeWidth="2" />
        <text
          x={xYp}
          y={yBot + 15}
          textAnchor="middle"
          className="fill-[#92400E] font-mono text-[10.5px] font-semibold"
        >
          y_p ({eq.ypA.toFixed(3)})
        </text>

        {/* Horizontal rho line */}
        <line x1={padL} y1={yRho} x2={xRight} y2={yRho} stroke="#1A1816" strokeWidth="1.25" />
        <text x={padL - 8} y={yRho + 4} textAnchor="end" className="fill-[#1A1816] font-mono text-[10.5px] font-medium">
          ρ={symParams.rho.toFixed(2)}
        </text>

        {/* Region Labels */}
        <text
          x={padL + Math.max(24, (xNewY - padL) / 2)}
          y={yTop + (yRho - yTop) / 2}
          textAnchor="middle"
          direction={isFa ? 'rtl' : 'ltr'}
          className="fill-[#1E3A8A] text-[11.5px] font-semibold"
        >
          {isFa ? 'کتاب کاغذی (فروشنده A)' : 'Paper Book (Seller A)'}
        </text>
        <text
          x={padL + Math.max(24, (xNewY - padL) / 2)}
          y={yTop + (yRho - yTop) / 2 + 15}
          textAnchor="middle"
          direction={isFa ? 'rtl' : 'ltr'}
          className="fill-[#1E3A8A]/80 text-[10px]"
        >
          {isFa ? 'تیپ t_e2 (غیرالکترونیکی)' : 'Type t_e2 (non-e-book)'}
        </text>

        {xRight - xYp > 55 && (
          <text
            x={xYp + (xRight - xYp) / 2}
            y={yRho + (yBot - yRho) / 2 + 4}
            textAnchor="middle"
            direction={isFa ? 'rtl' : 'ltr'}
            className="fill-[#78350F] text-[10.5px] font-semibold"
          >
            {isFa ? 'الکترونیکی (E)' : 'E-Book (E)'}
          </text>
        )}

        {/* Axes */}
        <line x1={padL} y1={padT} x2={padL} y2={yBot} stroke="#1A1816" strokeWidth="1.5" />
        <line x1={padL} y1={yBot} x2={xRight} y2={yBot} stroke="#1A1816" strokeWidth="1.5" />

        {/* Axis Ticks */}
        <text x={padL} y={yBot + 15} textAnchor="middle" className="fill-[#57534E] font-mono text-[10px]">
          0 (A)
        </text>
        <text x={xRight} y={yBot + 15} textAnchor="middle" className="fill-[#57534E] font-mono text-[10px]">
          0.25
        </text>
        <text x={padL - 8} y={yTop + 4} textAnchor="end" className="fill-[#57534E] font-mono text-[10px]">
          1.0
        </text>
        <text x={padL - 8} y={yBot + 3} textAnchor="end" className="fill-[#57534E] font-mono text-[10px]">
          0
        </text>

        {/* Axis Titles */}
        <text
          x={padL + plotW / 2}
          y={H - 8}
          textAnchor="middle"
          direction={isFa ? 'rtl' : 'ltr'}
          className="fill-[#57534E] text-[10.5px] font-medium"
        >
          {isFa
            ? 'موقعیت دایره‌ای x از فروشنده A (ربع دایره 0 تا 0.25)'
            : 'Circular location x from Seller A (quarter-circle [0, 0.25])'}
        </text>
        <text
          x={14}
          y={padT + plotH / 2}
          textAnchor="middle"
          direction={isFa ? 'rtl' : 'ltr'}
          transform={`rotate(-90 14 ${padT + plotH / 2})`}
          className="fill-[#57534E] text-[10.5px] font-medium"
        >
          {isFa ? 'توزیع عدم مطلوبیت کتاب الکترونیکی' : 'E-book disutility distribution'}
        </text>
      </svg>

      {/* Clean Legend Row */}
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#57534E]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 bg-[#DBEAFE] border border-[#1D4ED8]" />
          {isFa ? 'کاغذی (A)' : 'Paper (A)'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 bg-[#FDE68A] border border-[#B45309]" />
          {isFa ? 'تبدیل‌شده به الکترونیکی' : 'Switched to E-book'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 bg-[#F59E0B]/50 border border-[#B45309]" />
          {isFa ? 'خوانندگان جدید الکترونیکی' : 'New E-book Readers'}
        </span>
        {priceRose ? (
          <span className="inline-flex items-center gap-1.5 text-[#B91C1C] font-medium">
            <span className="inline-block w-3 h-3 bg-[#FEE2E2] border border-[#B91C1C]" />
            {isFa ? (
              <>
                حذف‌شده‌های کاغذی (<span dir="ltr" className="font-mono">y &lt; y^D</span>)
              </>
            ) : (
              'Priced-Out Paper Readers (y < y^D)'
            )}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[#15803D] font-medium">
            <span className="inline-block w-3 h-3 bg-[#DCFCE7] border border-[#15803D]" />
            {isFa ? (
              <>
                خوانندگان جدید کاغذی (<span dir="ltr" className="font-mono">y &gt; y^D</span>)
              </>
            ) : (
              'Newly Served Paper Readers (y > y^D)'
            )}
          </span>
        )}
      </div>
    </div>
  );
};
