import React, { useState } from 'react';
import { SlideDefinition } from './slideTypes';
import { QuarterMarketViz } from '../components/visuals/QuarterMarketViz';
import { Proposition2Chart } from '../components/visuals/ChartsViz';
import { Table2Dashboard } from '../components/visuals/Table2Dashboard';
import {
  BASELINE_PARAMS,
  getProposition1Threshold,
  solveCase1IndependentLeader,
  solveCase2PaperLeadersSymmetric,
  solveCase3OnlineOwnsE,
  solveDuopoly,
} from '../model/ebookModel';

/* Slide 9: Case 1 + Fig 3 Interactive */
const Slide9Case1: React.FC = () => {
  const [rho, setRho] = useState(0.2);
  const params = { ...BASELINE_PARAMS, rho };
  const duop = solveDuopoly(params);
  const c1 = solveCase1IndependentLeader(params);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-white border border-[#DFDCD4] rounded-lg p-4">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-xs font-semibold text-[#1A1816]">Figure 3 · Quarter-Circle Market Shares in Case 1</span>
          <span className="font-mono text-xs text-[#57534E]">V=26, c=10, t=35, t_e1=20</span>
        </div>
        <QuarterMarketViz mode="case1" params={params} />
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-3">
          <div className="flex justify-between text-xs">
            <label htmlFor="slide9-rho" className="font-semibold text-[#1A1816]">
              Explore E-Book Consideration Share (ρ)
            </label>
            <span className="font-mono font-semibold text-[#B45309] tabular-nums">ρ = {rho.toFixed(2)}</span>
          </div>
          <input
            id="slide9-rho"
            type="range"
            min="0.1"
            max="0.45"
            step="0.01"
            value={rho}
            onChange={(e) => setRho(parseFloat(e.target.value))}
            className="academic-slider w-full"
          />
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#EAE7DF] font-mono text-xs tabular-nums">
            <div>
              <div className="font-sans text-[11px] text-[#57534E]">Paper Price (vs $18.00)</div>
              <div className="text-sm font-semibold text-[#15803D]">
                ${c1.PA.toFixed(3)} ({(c1.PA - duop.PA).toFixed(3)})
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] text-[#57534E]">E-Book Price P_e^1</div>
              <div className="text-sm font-semibold text-[#B45309]">${c1.Pe.toFixed(3)}</div>
            </div>
            <div>
              <div className="font-sans text-[11px] text-[#57534E]">Total Readership</div>
              <div className="text-sm font-semibold text-[#15803D]">
                {c1.totalReadership.toFixed(3)} (vs {duop.totalReadership.toFixed(3)})
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] text-[#57534E]">Paper Seller Profit</div>
              <div className="text-sm font-semibold text-[#B91C1C]">
                {c1.piA.toFixed(3)} (vs {duop.piA.toFixed(3)})
              </div>
            </div>
          </div>
        </div>

        <ul className="space-y-2 text-xs text-[#1A1816] leading-relaxed">
          <li>
            <strong>1. Market Expansion via Two Channels:</strong> Paper sellers cut prices (<span className="math-var">y</span> moves right of <span className="math-var">y</span><sup>D</sup>), winning new paper readers, while E captures previously unserved <span className="math-var">t</span><sub>e1</sub> readers in [<span className="math-var">y</span><sup>D</sup>, 0.25].
          </li>
          <li>
            <strong>2. Cannibalization of Paper Sales:</strong> Type <span className="math-var">t</span><sub>e1</sub> readers in [<span className="math-var">y</span><sub>p</sub>, <span className="math-var">y</span>] switch from paper to e-book—lowering paper sellers’ shares and profits.
          </li>
          <li>
            <strong>3. Stackelberg vs. Simultaneous:</strong> Anticipating followers, E sets a higher price (<span className="math-var">P</span><sub>e</sub><sup>1</sup> &gt; <span className="math-var">P</span><sub>e</sub><sup>b</sup>); surprisingly, <em>both</em> E and paper sellers earn more than under simultaneous moves!
          </li>
        </ul>
      </div>
    </div>
  );
};

/* Slide 10: Case 2 + Fig 4 + Proposition 1 */
const Slide10Case2Prop1: React.FC = () => {
  const [te1, setTe1] = useState(20);
  const params = { ...BASELINE_PARAMS, te1 };
  const duop = solveDuopoly(params);
  const c2 = solveCase2PaperLeadersSymmetric(params);
  const threshold = getProposition1Threshold(params);
  const priceIncreases = params.V < threshold;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-white border border-[#DFDCD4] rounded-lg p-4">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-xs font-semibold text-[#1A1816]">Figure 4 · Quarter-Circle Market Shares in Case 2</span>
          <span className={`font-mono text-xs font-semibold ${priceIncreases ? 'text-[#B91C1C]' : 'text-[#15803D]'}`}>
            {priceIncreases ? '▲ Paper Price Rises (y < y^D)' : '▼ Paper Price Falls (y > y^D)'}
          </span>
        </div>
        <QuarterMarketViz mode="case2" params={params} />
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-2">
          <div className="text-xs font-semibold text-[#B91C1C]">Proposition 1 · Counter-Intuitive Price Increase</div>
          <p className="text-xs text-[#1A1816] leading-relaxed">
            When paper sellers move first, e-book entry causes paper prices to <strong>increase</strong> and paper readership to <strong>shrink</strong> whenever:
          </p>
          <div className="font-mono text-sm font-semibold text-center py-2 bg-[#F8F7F4] rounded border border-[#EAE7DF] text-[#1A1816]">
            V &lt; t_e1 + t / 4
          </div>
          <p className="text-xs text-[#57534E] leading-relaxed">
            <strong>Intuition:</strong> When e-book disutility is relatively large, paper sellers abandon marginal distant buyers and raise prices to extract surplus from loyal nearby customers.
          </p>
        </div>

        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-3">
          <div className="flex justify-between text-xs">
            <label htmlFor="slide10-te1" className="font-semibold text-[#1A1816]">
              Slide E-Book Disutility (t_e1) Across Threshold 17.25
            </label>
            <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">t_e1 = {te1.toFixed(1)}</span>
          </div>
          <input
            id="slide10-te1"
            type="range"
            min="13"
            max="22"
            step="0.25"
            value={te1}
            onChange={(e) => setTe1(parseFloat(e.target.value))}
            className="academic-slider w-full"
          />
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#EAE7DF] font-mono text-xs tabular-nums">
            <div>
              <div className="font-sans text-[11px] text-[#57534E]">t_e1 + t/4 vs V=26</div>
              <div className={`text-sm font-semibold ${priceIncreases ? 'text-[#B91C1C]' : 'text-[#15803D]'}`}>
                {threshold.toFixed(2)} {priceIncreases ? '> 26' : '< 26'}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] text-[#57534E]">Case 2 Paper Price</div>
              <div className={`text-sm font-semibold ${priceIncreases ? 'text-[#B91C1C]' : 'text-[#15803D]'}`}>
                ${c2.PA.toFixed(3)} ({c2.PA >= duop.PA ? '+' : ''}
                {(c2.PA - duop.PA).toFixed(3)})
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Slide 11: Proposition 2 Adoption Paradox */
const Slide11Prop2: React.FC = () => {
  const [te1, setTe1] = useState(20);
  const threshold = getProposition1Threshold({ te1, t: BASELINE_PARAMS.t });
  const isAbove = BASELINE_PARAMS.V < threshold;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-white border border-[#DFDCD4] rounded-lg p-4">
        <Proposition2Chart te1={te1} />
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-3">
          <div className="flex justify-between text-xs">
            <label htmlFor="slide11-te1" className="font-semibold text-[#1A1816]">
              E-Book Technology Maturity (t_e1 ↓ as tech improves)
            </label>
            <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">t_e1 = {te1.toFixed(1)}</span>
          </div>
          <input
            id="slide11-te1"
            type="range"
            min="13"
            max="22"
            step="0.25"
            value={te1}
            onChange={(e) => setTe1(parseFloat(e.target.value))}
            className="academic-slider w-full"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTe1(20)}
              className={`flex-1 py-1.5 px-2.5 text-xs rounded border transition-colors ${
                te1 >= 17.25 ? 'bg-[#FEE2E2] border-[#B91C1C] text-[#991B1B] font-semibold' : 'bg-[#F8F7F4] border-[#DFDCD4] text-[#57534E]'
              }`}
            >
              Early Tech (t_e1 = 20)
            </button>
            <button
              type="button"
              onClick={() => setTe1(14)}
              className={`flex-1 py-1.5 px-2.5 text-xs rounded border transition-colors ${
                te1 < 17.25 ? 'bg-[#DCFCE7] border-[#15803D] text-[#166534] font-semibold' : 'bg-[#F8F7F4] border-[#DFDCD4] text-[#57534E]'
              }`}
            >
              Mature Tech (t_e1 = 14)
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-2 text-xs leading-relaxed">
          <div className="font-semibold text-[#1A1816]">Proposition 2 · Regime Flip in ρ</div>
          <p className="text-[#57534E]">
            In Case 2, <span className="font-mono text-[#1A1816]">∂P_i/∂ρ = 2 ∂P_e/∂ρ</span>:
          </p>
          <ul className="space-y-1.5 text-[#1A1816]">
            <li>
              <strong>Early Stage (t_e1 &gt; V − t/4):</strong> As more consumers consider e-books (ρ ↑), price competition is <em>relaxed</em> — <strong>all prices rise!</strong>
            </li>
            <li>
              <strong>Mature Stage (t_e1 &lt; V − t/4):</strong> Once e-book quality crosses the threshold, rising ρ triggers an aggressive price war — <strong>all prices fall!</strong>
            </li>
          </ul>
          <div className="pt-2 border-t border-[#EAE7DF] font-mono text-[11px] text-[#57534E]">
            Current Regime: {isAbove ? 'RELAXED COMPETITION (Early Stage)' : 'INTENSIFIED PRICE WAR (Mature Stage)'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* Slide 12: Case 3 Integrated Ownership & Proposition 3 */
const Slide12Case3: React.FC = () => {
  const [te1, setTe1] = useState(20);
  const c3 = solveCase3OnlineOwnsE({ ...BASELINE_PARAMS, te1 });
  const duop = solveDuopoly(BASELINE_PARAMS);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-6 bg-white border border-[#DFDCD4] rounded-lg p-5 space-y-4">
        <div className="flex items-baseline justify-between">
          <h3 className="text-sm font-semibold text-[#1A1816]">Price &amp; Share Response to E-Book Quality (t_e1 ↓)</h3>
          <span className="font-mono text-xs text-[#1D4ED8] font-semibold">t_e1 = {te1.toFixed(1)}</span>
        </div>

        <input
          id="slide12-te1"
          aria-label="Adjust e-book disutility te1 in Case 3"
          type="range"
          min="14"
          max="22"
          step="0.5"
          value={te1}
          onChange={(e) => setTe1(parseFloat(e.target.value))}
          className="academic-slider w-full"
        />

        {/* Visual Price Ladder */}
        <div className="space-y-2.5 pt-1 text-xs font-mono tabular-nums">
          <div className="flex items-center justify-between p-2.5 bg-[#EFF6FF] border border-[#BFDBFE] rounded">
            <span className="font-sans font-semibold text-[#1E3A8A]">Integrated A Paper Price (P_A^3)</span>
            <span className="font-bold text-[#1E3A8A]">${c3.PA.toFixed(3)} (Invariant to t_e1!)</span>
          </div>
          <div className="flex items-center justify-between p-2.5 bg-[#F8F7F4] border border-[#EAE7DF] rounded">
            <span className="font-sans text-[#57534E]">Duopoly Benchmark (P^D)</span>
            <span className="text-[#57534E]">${duop.PA.toFixed(3)}</span>
          </div>
          <div className="flex items-center justify-between p-2.5 bg-[#F0FDF4] border border-[#BBF7D0] rounded">
            <span className="font-sans font-semibold text-[#166534]">Rival B Paper Price (P_B^3)</span>
            <span className="font-bold text-[#166534]">${c3.PB.toFixed(3)} (Squeezed below $18)</span>
          </div>
          <div className="flex items-center justify-between p-2.5 bg-[#FEF3C7]/60 border border-[#FDE68A] rounded">
            <span className="font-sans font-semibold text-[#92400E]">Integrated E-Book Price (P_e^3)</span>
            <span className="font-bold text-[#92400E]">${c3.Pe.toFixed(3)} (Rises as t_e1 ↓)</span>
          </div>
        </div>

        {/* Integrated A Total Share */}
        <div className="pt-3 border-t border-[#EAE7DF] grid grid-cols-3 gap-2 text-center font-mono text-xs tabular-nums">
          <div className="bg-[#F8F7F4] rounded p-2">
            <div className="font-sans text-[10.5px] text-[#57534E]">A Paper (S_A)</div>
            <div className="font-semibold text-[#1D4ED8] mt-0.5">{c3.SA.toFixed(3)}</div>
          </div>
          <div className="bg-[#F8F7F4] rounded p-2">
            <div className="font-sans text-[10.5px] text-[#57534E]">A E-Book (S_e)</div>
            <div className="font-semibold text-[#B45309] mt-0.5">{c3.Se.toFixed(3)}</div>
          </div>
          <div className="bg-[#EFF6FF] rounded p-2">
            <div className="font-sans text-[10.5px] text-[#1E3A8A] font-semibold">A Total Share</div>
            <div className="font-bold text-[#1E3A8A] mt-0.5">{(c3.SA + c3.Se).toFixed(3)}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4 text-xs leading-relaxed">
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-5 space-y-2.5">
          <div className="text-xs font-semibold text-[#1D4ED8]">Proposition 3 · Strategic Value of Integration</div>
          <ul className="space-y-2 text-[#1A1816]">
            <li>
              <strong>Price Ordering:</strong> <span className="font-mono">P_A^3 &gt; P^D &gt; P_B^3</span>. Integrated Seller A raises its paper price and charges a steep e-book price ($5.79 vs. $3.42) to protect paper margins—putting downward price pressure on pure paper rival B.
            </li>
            <li>
              <strong>Kindle Quality Neutrality (<span className="font-mono">∂P_A^3/∂t_e1 = 0</span>):</strong> Slide <span className="math-var">t</span><sub>e1</sub> left and right—Seller A’s paper book price never budges from $18.559! Perceived Kindle quality does not alter Amazon’s physical book price.
            </li>
            <li>
              <strong>Expansion Offsets Cannibalization:</strong> As <span className="math-var">t</span><sub>e1</sub> falls or <span className="math-var">ρ</span> rises, e-book gains more than offset paper losses: <span className="font-mono">∂(S_A^3 + S_e^3)/∂t_e1 &lt; 0</span> and <span className="font-mono">&gt; 0</span> in <span className="math-var">ρ</span>.
            </li>
          </ul>
        </div>

        <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-4 text-[#991B1B]">
          <strong>Welfare Warning:</strong> Because Seller A internalizes cannibalization and jacks up <span className="math-var">P</span><sub>e</sub><sup>3</sup> ($5.794) and <span className="math-var">P</span><sub>A</sub><sup>3</sup> ($18.559), <strong>total readership drops below the pre-entry duopoly</strong> (0.907 vs. 0.914)!
        </div>
      </div>
    </div>
  );
};

/* Slide 13: Comparative Statics Table A1 Interactive */
const Slide13ComparativeStatics: React.FC = () => {
  const [param, setParam] = useState<'c' | 't' | 'te1' | 'rho'>('t');

  const rows: Record<
    'c' | 't' | 'te1' | 'rho',
    {
      title: string;
      c1: string;
      c2: string;
      c3: string;
      insight: string;
    }
  > = {
    c: {
      title: 'Paper Marginal Cost (c ↑)',
      c1: '∂P_i/∂c > ∂P_e/∂c > 0',
      c2: '∂P_i/∂c > ∂P_e/∂c > 0',
      c3: '∂P_A/∂c > ∂P_B/∂c > ∂P_e/∂c > 0',
      insight: 'Higher paper printing/shipping costs push paper prices up across all regimes; because prices are strategic complements, the e-book seller raises P_e too (at a smaller rate).',
    },
    t: {
      title: 'Paper Unit-Distance Disutility (t ↑)',
      c1: '∂P_e/∂t > ∂P_i/∂t > 0 · All shares ↓',
      c2: '∂P_e/∂t > ∂P_i/∂t > 0 · All shares ↓',
      c3: '∂P_e/∂t > ∂P_A/∂t > ∂P_B/∂t > 0 · Shares ↓',
      insight: 'Surprising insulation effect: Even though higher t makes paper books less attractive, paper sellers are insulated from direct competition and actually RAISE prices—and E raises P_e even faster!',
    },
    te1: {
      title: 'E-Book Quality Improves (t_e1 ↓)',
      c1: 'P_i ↓, P_e ↑, S_i ↓, S_e ↑',
      c2: 'P_i ↓, P_e ↑, S_i ↓, S_e ↑',
      c3: 'P_A unchanged (0!), P_B ↓, P_e ↑, (S_A+S_e) ↑',
      insight: 'As e-readers improve (t_e1 falls), E charges MORE yet still gains share, while paper rivals cut prices and lose share. Integrated Seller A’s paper price is uniquely invariant.',
    },
    rho: {
      title: 'More Readers Consider E-Books (ρ ↑)',
      c1: 'P_e ↑, S_e ↑ · P_i & S_i ambiguous (±)',
      c2: 'All prices ↑ if V < t_e1+t/4; All prices ↓ if V > t_e1+t/4',
      c3: 'P_A ↑, P_e ↑, S_A ↓, S_e ↑, (S_A+S_e) ↑ · B ambiguous',
      insight: 'Rising ρ has sharply regime-dependent effects—even relaxing price competition in Case 2 above the t_e1 threshold, and allowing integrated A to focus on loyal paper buyers.',
    },
  };

  const active = rows[param];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#EFECE6] rounded-lg w-fit">
        {(
          [
            ['c', 'Paper Cost (c)'],
            ['t', 'Paper Disutility (t)'],
            ['te1', 'E-Book Disutility (t_e1)'],
            ['rho', 'Adoption Share (ρ)'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setParam(k)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              param === k ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-[#57534E] hover:text-[#1A1816]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Case 1 · Indep. E Leads', formula: active.c1, accent: 'text-[#B45309]' },
          { label: 'Case 2 · Paper A & B Lead', formula: active.c2, accent: 'text-[#15803D]' },
          { label: 'Case 3 · Integrated A Owns E', formula: active.c3, accent: 'text-[#1D4ED8]' },
        ].map((box) => (
          <div key={box.label} className="bg-white border border-[#DFDCD4] rounded-lg p-5">
            <div className={`text-xs font-semibold ${box.accent}`}>{box.label}</div>
            <div className="font-mono text-sm font-semibold text-[#1A1816] mt-3 leading-relaxed">{box.formula}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[#DFDCD4] rounded-lg p-5">
        <div className="text-xs font-semibold text-[#57534E]">Economic Mechanism · {active.title}</div>
        <p className="text-sm text-[#1A1816] mt-1.5 leading-relaxed">{active.insight}</p>
      </div>
    </div>
  );
};

export const PART2_SLIDES: SlideDefinition[] = [
  /* SLIDE 8: THREE SEQUENTIAL REGIMES */
  {
    id: 'slide-8-regimes',
    number: 8,
    section: 'symmetric',
    sectionLabel: 'Section 04 · Symmetric Market (k = m = 1)',
    shortTitle: 'Entry & Move-Order Regimes',
    title: 'How Timing and Ownership Structure the Symmetric Pricing Game',
    subtitle: 'Because e-book technology is new, the entrant either leads pricing or responds to physical incumbents.',
    speakerNotes: [
      'Section 4 simplifies to a symmetric market (k = m = 1) to isolate ownership and Stackelberg timing cleanly before adding asymmetries in Section 5.',
      'Explain the 4 structures: Simultaneous benchmark (Lemma 2), Case 1 where secret entrant E moves first (Lemma 3), Case 2 where incumbents anticipate entry and move first (Lemma 4), and Case 3 where integrated Seller A owns E and moves first (Lemma 5).',
      'Highlight the profit functions (Eqs. 2–5) so students see clearly how Case 3 adds the e-book profit term directly into Seller A’s objective.',
    ],
    render: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            code: 'Benchmark (b) · Lemma 2',
            title: 'Simultaneous Move (Independent E)',
            stage1: 'A, B, and E set P_A, P_B, P_e simultaneously',
            stage2: 'Standard Nash equilibrium benchmark',
            example: 'Reference baseline for comparing Stackelberg leadership gains; yields the highest total readership (0.957).',
            color: 'text-[#57534E]',
          },
          {
            code: 'Case 1 · Lemma 3',
            title: 'Independent E Leads Pricing',
            stage1: 'Stage 1: E commits to P_e anticipating paper responses',
            stage2: 'Stage 2: Paper sellers A & B respond simultaneously',
            example: 'Applies when incumbents do not foresee secret e-reader/catalog entry (e.g., surprise independent entrant).',
            color: 'text-[#B45309]',
          },
          {
            code: 'Case 2 · Lemma 4',
            title: 'Physical Sellers A & B Lead Pricing',
            stage1: 'Stage 1: A & B commit to paper prices P_A, P_B',
            stage2: 'Stage 2: Independent E best-responds with P_e',
            example: 'Tests e-book entry under adverse conditions where incumbents anticipate entry and move proactively.',
            color: 'text-[#15803D]',
          },
          {
            code: 'Case 3 · Lemma 5',
            title: 'Integrated Seller A Owns E & Leads',
            stage1: 'Stage 1: A jointly sets P_A and P_e to max (Π_A + Π_e)',
            stage2: 'Stage 2: Pure paper rival B best-responds with P_B',
            example: 'Captures Amazon launching Kindle while competing with pure physical seller Barnes & Noble.',
            color: 'text-[#1D4ED8]',
          },
        ].map((card) => (
          <div key={card.code} className="bg-white border border-[#DFDCD4] rounded-lg p-5 flex flex-col justify-between">
            <div>
              <div className={`font-mono text-xs font-semibold ${card.color}`}>{card.code}</div>
              <h3 className="font-display text-lg font-semibold text-[#1A1816] mt-1">{card.title}</h3>
              <div className="mt-3 space-y-1.5 text-xs font-mono bg-[#F8F7F4] border border-[#EAE7DF] rounded p-3 text-[#1A1816]">
                <div>1. {card.stage1}</div>
                <div className="text-[#57534E]">2. {card.stage2}</div>
              </div>
            </div>
            <p className="text-xs text-[#57534E] mt-3 leading-relaxed">{card.example}</p>
          </div>
        ))}
      </div>
    ),
  },

  /* SLIDE 9: CASE 1 & FIG 3 */
  {
    id: 'slide-9-case1',
    number: 9,
    section: 'symmetric',
    sectionLabel: 'Section 4.1.1 · Independent E-Book Leader',
    shortTitle: 'Case 1 & Market Map (Fig. 3)',
    title: 'Case 1: Independent E-Book Leader Expands Both Channels',
    subtitle: 'Recreating Figure 3 — interactive 2D quarter-circle consumer map at baseline parameters.',
    speakerNotes: [
      'Walk the audience through Figure 3 step-by-step: horizontal axis is consumer distance x from Seller A (0 to 0.25), vertical axis is the e-book disutility distribution.',
      'Point out the vertical dotted line y^D (0.229) vs. solid line y (0.236): because paper prices drop from $18.00 to $17.742, Seller A gains new non-e-book buyers on the right—while losing type t_e1 switchers in [y_p, y] to E.',
      'Drag the rho slider to show how growing e-book adoption gives E greater market power while expanding total readership (0.914 -> 0.955), increasing both consumer surplus and social welfare.',
    ],
    render: () => <Slide9Case1 />,
  },

  /* SLIDE 10: CASE 2 & FIG 4 & PROPOSITION 1 */
  {
    id: 'slide-10-case2',
    number: 10,
    section: 'symmetric',
    sectionLabel: 'Section 4.1.2 · Incumbent Paper Leaders',
    shortTitle: 'Case 2 & Proposition 1 (Fig. 4)',
    title: 'Case 2: When E-Book Entry Causes Paper Book Prices to Rise',
    subtitle: 'Proposition 1 & Figure 4 — drag t_e1 across 17.25 to watch the market flip between contraction and expansion.',
    speakerNotes: [
      'This is the first major counter-intuitive finding (Proposition 1): intuitively, new competition should push prices DOWN. Yet in Case 2 at baseline (t_e1 = 20), paper prices RISE from $18.00 to $18.153!',
      'Point directly to Figure 4: notice the solid line y (0.224) sits to the LEFT of the dotted duopoly line y^D (0.229). The red shaded band shows potential paper readers who get priced out of the market!',
      'Drag the t_e1 slider below 17.25 live in class: once V > t_e1 + t/4 (e-book disutility is low enough), the red band turns green as paper sellers cut prices to defend share.',
    ],
    render: () => <Slide10Case2Prop1 />,
  },

  /* SLIDE 11: PROPOSITION 2 ADOPTION PARADOX */
  {
    id: 'slide-11-prop2',
    number: 11,
    section: 'symmetric',
    sectionLabel: 'Section 4.3.1 · Consumer Preferences',
    shortTitle: 'Proposition 2 · Adoption Paradox',
    title: 'Proposition 2: More E-Book Adopters Can Relax Price Competition',
    subtitle: 'How increasing consumer acceptance (ρ) reverses price slopes across the technology-quality threshold.',
    speakerNotes: [
      'Explain why Proposition 2 matters for industry forecasting: early in digital transformation, rho is small and growing while e-reader disutility t_e1 is still relatively high.',
      'Click "Early Tech (t_e1 = 20)" vs. "Mature Tech (t_e1 = 14)" on screen: in early stages (V < t_e1 + t/4), MORE consumers considering e-books actually RELAXES price competition—both paper and e-book prices slope upward!',
      'Once e-reader hardware/software quality improves past t_e1 = V - t/4, the exact same growth in rho flips into an intensified price war where paper sellers slash prices twice as fast as the e-book seller.',
    ],
    render: () => <Slide11Prop2 />,
  },

  /* SLIDE 12: CASE 3 INTEGRATED OWNERSHIP & PROPOSITION 3 */
  {
    id: 'slide-12-case3',
    number: 12,
    section: 'symmetric',
    sectionLabel: 'Section 4.2 · Integrated Ownership',
    shortTitle: 'Case 3 · Integrated Seller A',
    title: 'Case 3: Integrated Ownership Internalizes Cannibalization—at Readership’s Expense',
    subtitle: 'When Seller A also owns E (e.g., Amazon + Kindle), paper prices diverge and e-book prices jump.',
    speakerNotes: [
      'Compare Case 3 to Cases 1 & 2: Now Seller A maximizes joint profit (Pi_A + Pi_e). To avoid cannibalizing its own paper sales, A raises P_A to $18.559 and hikes P_e to $5.794 (nearly 70% higher than an independent E!).',
      'Highlight the price pressure on pure paper rival B: P_B^3 drops to $17.979—explaining why Barnes & Noble felt pressured to launch Nook.',
      'Move the t_e1 slider to demonstrate Proposition 3 live: A’s physical book price is completely invariant to Kindle’s perceived quality (dP_A^3/dt_e1 = 0), while A’s combined market share steadily grows as e-book tech improves.',
    ],
    render: () => <Slide12Case3 />,
  },

  /* SLIDE 13: COMPARATIVE STATICS TABLE A1 */
  {
    id: 'slide-13-statics',
    number: 13,
    section: 'symmetric',
    sectionLabel: 'Section 4.3.2 · Table A1 Synthesis',
    shortTitle: 'Comparative Statics (Table A1)',
    title: 'Comparative Statics: How Costs, Differentiation, and Tech Shifts Move Equilibria',
    subtitle: 'Interactive synthesis of Appendix Table A1 across Cases 1, 2, and 3 (k = m = 1).',
    speakerNotes: [
      'Click through the four parameters (c, t, t_e1, rho) to summarize Appendix Table A1 cleanly without overwhelming the audience with partial derivatives.',
      'Call special attention to Paper Disutility (t): students often expect higher disutility to lower prices, yet because paper sellers are locally insulated, higher t raises BOTH paper and e-book prices while shrinking all shares.',
      'Call attention to t_e1: technological progress lets E raise prices and still take share—the classic quality-upgrade payoff.',
    ],
    render: () => <Slide13ComparativeStatics />,
  },

  /* SLIDE 14: TABLE 2 MASTER COMPARISON */
  {
    id: 'slide-14-table2',
    number: 14,
    section: 'symmetric',
    sectionLabel: 'Section 4.3.3 · Equilibrium Comparison',
    shortTitle: 'Master Comparison (Table 2)',
    title: 'Table 2 Insights: Second-Mover Advantage & Why Rival B Prefers Integrated A',
    subtitle: 'Switch between Total Readership, Prices, Shares, and Profits to uncover three strategic surprises.',
    speakerNotes: [
      'Walk through the tabs in Table 2 to land three crisp strategic takeaways from the symmetric analysis:',
      '1. Second-Mover Advantage (Gal-Or 1985): Because prices are strategic complements, BOTH E (0.272 in Case 2 > 0.240 in Case 1) and paper sellers (3.425 in Case 1 > 3.418 in Case 2) earn more as followers than as leaders.',
      '2. Surprising Preference of Rival B: Pure paper seller B earns HIGHER profit competing against integrated Seller A (3.638 in Case 3) than against an independent E (3.425 in Case 1), because integrated A prices e-books high ($5.794), protecting B from cannibalization!',
      '3. Readership Contraction: Case 3 is the ONLY regime where total readership (0.907) falls BELOW the pre-entry physical duopoly (0.914).',
    ],
    render: () => (
      <div className="space-y-4">
        <Table2Dashboard />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white border border-[#DFDCD4] rounded-md p-3">
            <strong className="text-[#1E3A8A]">1. Second-Mover Advantage:</strong>{' '}
            <span className="text-[#57534E]">Prices are strategic complements (Gal-Or 1985)—both E and paper sellers prefer to move second.</span>
          </div>
          <div className="bg-white border border-[#DFDCD4] rounded-md p-3">
            <strong className="text-[#166534]">2. Rival B Prefers Integrated A:</strong>{' '}
            <span className="text-[#57534E]">B earns 3.638 in Case 3 vs. 3.425 in Case 1 because A’s high P_e ($5.79) shields B’s paper base.</span>
          </div>
          <div className="bg-white border border-[#DFDCD4] rounded-md p-3">
            <strong className="text-[#B91C1C]">3. Integrated Readership Drop:</strong>{' '}
            <span className="text-[#57534E]">Case 3 (0.907) leaves more readers unserved than the pre-entry physical duopoly (0.914).</span>
          </div>
        </div>
      </div>
    ),
  },
];
