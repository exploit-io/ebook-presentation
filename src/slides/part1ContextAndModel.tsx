import React, { useState } from 'react';
import { SlideDefinition } from './slideTypes';
import { SalopCircleViz } from '../components/visuals/SalopCircleViz';
import { BASELINE_PARAMS, solveDuopoly } from '../model/ebookModel';

/* Slide 4 Interactive Component */
const Slide4SalopInteractive: React.FC = () => {
  const [k, setK] = useState(0.82);
  const res = solveDuopoly({ ...BASELINE_PARAMS, k });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
      <div className="lg:col-span-6 bg-white border border-[#DFDCD4] rounded-lg p-5">
        <SalopCircleViz k={k} />
      </div>
      <div className="lg:col-span-6 space-y-5">
        <div className="space-y-2.5 text-sm text-[#1A1816] leading-relaxed">
          <p>
            Consumers are uniformly distributed on a <strong>Salop (1979) unit circle</strong> of circumference 1 and total mass 1, with common reservation value <span className="math-var">V</span>.
          </p>
          <p>
            Two sellers offer identical physical books symmetrically across the circle. Buying from Offline Seller B incurs disutility <span className="math-var">t</span> per unit distance; buying from Online Seller A incurs <span className="math-var">kt</span> per unit distance (<span className="math-var">k</span> ≤ 1).
          </p>
        </div>

        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="slide4-k-slider" className="font-semibold text-[#1A1816]">
              Physical Book Market Asymmetry (<span className="math-var">k</span>)
            </label>
            <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
              k = {k.toFixed(2)} {k === 1 ? '(Symmetric)' : '(Online Reach Advantage)'}
            </span>
          </div>
          <input
            id="slide4-k-slider"
            type="range"
            min="0.65"
            max="1.0"
            step="0.01"
            value={k}
            onChange={(e) => setK(parseFloat(e.target.value))}
            className="academic-slider w-full"
          />
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#EAE7DF] font-mono text-xs tabular-nums">
            <div>
              <div className="text-[11px] font-sans text-[#57534E]">Seller A Reach (y_A)</div>
              <div className="text-base font-semibold text-[#1D4ED8]">{res.yA.toFixed(3)}</div>
            </div>
            <div>
              <div className="text-[11px] font-sans text-[#57534E]">Seller B Reach (y_B)</div>
              <div className="text-base font-semibold text-[#15803D]">{res.yBdist.toFixed(3)}</div>
            </div>
            <div>
              <div className="text-[11px] font-sans text-[#57534E]">Share Ratio S_B/S_A</div>
              <div className="text-base font-semibold text-[#1A1816]">{(res.SB / res.SA).toFixed(2)}</div>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#57534E] leading-relaxed">
          <strong>Why k &lt; 1 online?</strong> Greater personalization, zero physical travel cost, and infinite shelf selection — especially strong for niche titles (Brynjolfsson et al. 2009; Forman et al. 2009).
        </p>
      </div>
    </div>
  );
};

/* Slide 5 Interactive Component */
const Slide5EbookPreferences: React.FC = () => {
  const [m, setM] = useState(0.4);
  const rho = 0.35;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
      <div className="lg:col-span-6 bg-white border border-[#DFDCD4] rounded-lg p-5">
        <div className="flex items-baseline justify-between mb-2">
          <h3 className="text-xs font-semibold text-[#1A1816]">Half-Circle Consumer E-Book Disutility Space</h3>
          <span className="font-mono text-xs text-[#B45309]">m = {m.toFixed(2)}</span>
        </div>
        <svg viewBox="0 0 420 235" className="w-full h-auto select-none">
          {/* Background box */}
          <rect x="46" y="16" width="352" height="170" fill="#F8F7F4" stroke="#DFDCD4" />
          {/* Midpoint divider at d = 1/4 */}
          <line x1="222" y1="16" x2="222" y2="186" stroke="#1A1816" strokeDasharray="4 3" strokeWidth="1.25" />

          {/* Neighborhood A low disutility (rho) */}
          <rect
            x="46"
            y={186 - rho * 170}
            width="176"
            height={rho * 170}
            fill="#FDE68A"
            stroke="#B45309"
            strokeWidth="1.2"
          />
          {/* Neighborhood B low disutility (m * rho) */}
          <rect
            x="222"
            y={186 - m * rho * 170}
            width="176"
            height={m * rho * 170}
            fill="#FEF3C7"
            stroke="#B45309"
            strokeWidth="1.2"
            style={{ transition: 'all 200ms ease' }}
          />

          {/* Labels inside regions */}
          <text x="134" y="64" textAnchor="middle" className="fill-[#57534E] text-[11px] font-medium">
            Type t_e2 (High disutility)
          </text>
          <text x="134" y="79" textAnchor="middle" className="fill-[#78716C] text-[10px]">
            Never considers e-books (1 − ρ)
          </text>

          <text x="310" y="64" textAnchor="middle" className="fill-[#57534E] text-[11px] font-medium">
            Type t_e2 (High disutility)
          </text>
          <text x="310" y="79" textAnchor="middle" className="fill-[#78716C] text-[10px]">
            Never considers e-books (1 − mρ)
          </text>

          <text x="134" y={186 - (rho * 170) / 2 + 4} textAnchor="middle" className="fill-[#92400E] text-[11px] font-semibold">
            Type t_e1 near A (prob. ρ)
          </text>
          {m > 0.18 && (
            <text x="310" y={186 - (m * rho * 170) / 2 + 4} textAnchor="middle" className="fill-[#92400E] text-[10.5px] font-semibold">
              Type t_e1 near B (prob. mρ)
            </text>
          )}

          {/* Axes */}
          <line x1="46" y1="16" x2="46" y2="186" stroke="#1A1816" strokeWidth="1.25" />
          <line x1="46" y1="186" x2="398" y2="186" stroke="#1A1816" strokeWidth="1.25" />

          <text x="46" y="203" textAnchor="middle" className="fill-[#1D4ED8] font-mono text-[10px] font-semibold">
            0 (Seller A)
          </text>
          <text x="222" y="203" textAnchor="middle" className="fill-[#57534E] font-mono text-[10px]">
            1/4 (Boundary)
          </text>
          <text x="392" y="203" textAnchor="end" className="fill-[#15803D] font-mono text-[10px] font-semibold">
            1/2 (Seller B)
          </text>
          <text x="222" y="222" textAnchor="middle" className="fill-[#57534E] text-[10.5px]">
            Distance d from Online Seller A along Half-Circle
          </text>
        </svg>

        <div className="mt-3 flex items-center gap-3">
          <label htmlFor="slide5-m-slider" className="text-xs font-semibold text-[#1A1816] whitespace-nowrap">
            Adjust m:
          </label>
          <input
            id="slide5-m-slider"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={m}
            onChange={(e) => setM(parseFloat(e.target.value))}
            className="academic-slider flex-1"
          />
          <span className="font-mono text-xs text-[#57534E] tabular-nums whitespace-nowrap">
            {m === 1 ? 'Symmetric' : m === 0 ? 'Perfect Asym.' : `${Math.round(m * 100)}% of A's rate`}
          </span>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <div className="space-y-2.5 text-sm text-[#1A1816] leading-relaxed">
          <h3 className="font-display text-lg font-semibold">Three E-Book Preference Assumptions</h3>
          <ul className="space-y-2 text-[#1A1816]">
            <li>
              <strong>(a) Binary Disutility:</strong> Every reader has e-book disutility <span className="math-var">t</span><sub>e</sub> ∈ {'{'}<span className="math-var">t</span><sub>e1</sub>, <span className="math-var">t</span><sub>e2</sub>{'}'} capturing device cost, DRM limits, setup effort, and reading experience.
            </li>
            <li>
              <strong>(b) Consideration Split:</strong> <span className="math-var">t</span><sub>e1</sub> &lt; <span className="math-var">V</span> &lt; <span className="math-var">t</span><sub>e2</sub>. Only type <span className="math-var">t</span><sub>e1</sub> readers consider e-books; type <span className="math-var">t</span><sub>e2</sub> strictly reject them.
            </li>
            <li>
              <strong>(c) E-Book Market Asymmetry (<span className="math-var">m</span> ≤ 1):</strong> Share <span className="math-var">ρ</span> near Online A consider e-books vs. <span className="math-var">mρ</span> near Offline B.
            </li>
          </ul>
        </div>

        {/* Continuum diagram */}
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
          <div className="text-xs font-semibold text-[#57534E] mb-2">Digital Transformation Continuum (Channel, Product)</div>
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <div className="flex-1 bg-[#F2EFE9] rounded px-2.5 py-2 text-center">
              <div className="font-semibold text-[#15803D]">(Physical, Physical)</div>
              <div className="text-[10px] font-sans text-[#57534E] mt-0.5">Offline Bookstore B</div>
            </div>
            <span className="text-[#57534E]">→</span>
            <div className="flex-1 bg-[#EFF6FF] border border-[#BFDBFE] rounded px-2.5 py-2 text-center">
              <div className="font-semibold text-[#1D4ED8]">(Digital, Physical)</div>
              <div className="text-[10px] font-sans text-[#57534E] mt-0.5">Online Seller A</div>
            </div>
            <span className="text-[#57534E]">→</span>
            <div className="flex-1 bg-[#FEF3C7] border border-[#FDE68A] rounded px-2.5 py-2 text-center">
              <div className="font-semibold text-[#B45309]">(Digital, Digital)</div>
              <div className="text-[10px] font-sans text-[#57534E] mt-0.5">E-Book Platform E</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Slide 6 Interactive Notation Table */
const Slide6Notation: React.FC = () => {
  const [selected, setSelected] = useState(0);
  const items = [
    { sym: 'V', name: 'Reservation Value', base: '26', desc: 'Common valuation for a book title, independent of whether it is printed or electronic.' },
    { sym: 'c', name: 'Paper Marginal Cost', base: '10', desc: 'Production & physical distribution cost of paper books. E-book marginal cost is normalized to 0 (common publisher royalty cancels out).' },
    { sym: 't', name: 'Paper Disutility / Unit Dist.', base: '35', desc: 'Travel, search, inconvenience, and horizontal differentiation cost per unit distance from Seller B.' },
    { sym: 'k ≤ 1', name: 'Physical Market Asymmetry', base: '1.0 (sym)', desc: 'Seller A customers incur kt disutility per unit distance. Smaller k = stronger online reach advantage for A.' },
    { sym: 't_e1, t_e2', name: 'E-Book Disutility Types', base: '20 (t_e1)', desc: 'Inverse of perceived e-book quality (device price, DRM friction, screen comfort). Only t_e1 < V consumers consider e-books.' },
    { sym: 'ρ', name: 'E-Book Consideration Mass', base: '0.20', desc: 'Fraction of Seller A’s neighborhood with low disutility t_e1 who evaluate e-books against physical books.' },
    { sym: 'm ≤ 1', name: 'E-Book Market Asymmetry', base: '1.0 (sym)', desc: 'Relative share of Seller B’s neighborhood considering e-books (mρ). Smaller m = A’s base is much more tech-ready.' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-white border border-[#DFDCD4] rounded-lg overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-[#F8F7F4] border-b border-[#DFDCD4] text-left text-[#57534E]">
              <th className="py-2.5 px-4 font-semibold">Symbol</th>
              <th className="py-2.5 px-4 font-semibold">Parameter Definition</th>
              <th className="py-2.5 px-4 font-semibold text-right">Baseline Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE7DF]">
            {items.map((item, idx) => (
              <tr
                key={item.sym}
                onClick={() => setSelected(idx)}
                className={`cursor-pointer transition-colors ${
                  selected === idx ? 'bg-[#EFF6FF]' : 'hover:bg-[#F8F7F4]'
                }`}
              >
                <td className="py-2.5 px-4 font-mono font-semibold text-[#1E3A8A]">{item.sym}</td>
                <td className="py-2.5 px-4 font-medium text-[#1A1816]">{item.name}</td>
                <td className="py-2.5 px-4 font-mono text-right text-[#57534E] tabular-nums">{item.base}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-5">
          <div className="text-xs font-medium text-[#57534E]">Selected Parameter Insight</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-[#1E3A8A]">{items[selected].sym}</div>
          <div className="text-sm font-semibold text-[#1A1816] mt-0.5">{items[selected].name}</div>
          <p className="mt-2.5 text-xs text-[#57534E] leading-relaxed">{items[selected].desc}</p>
        </div>

        <div className="bg-[#F8F7F4] border border-[#DFDCD4] rounded-lg p-4 space-y-1.5">
          <div className="text-xs font-semibold text-[#1A1816]">Cost Structure Asymmetry</div>
          <div className="flex justify-between text-xs font-mono pt-1">
            <span className="text-[#57534E]">Physical Book Cost:</span>
            <span className="font-semibold text-[#1A1816]">Royalty + c</span>
          </div>
          <div className="flex justify-between text-xs font-mono">
            <span className="text-[#57534E]">E-Book Cost:</span>
            <span className="font-semibold text-[#B45309]">Royalty + 0</span>
          </div>
          <p className="text-[11px] text-[#57534E] pt-1">
            Normalizing common royalties yields marginal cost <span className="math-var">c</span> for paper sellers and zero marginal cost for e-books (Bakos &amp; Brynjolfsson 2000).
          </p>
        </div>
      </div>
    </div>
  );
};

/* Slide 7 Interactive Duopoly Benchmark */
const Slide7Duopoly: React.FC = () => {
  const [k, setK] = useState(0.8);
  const res = solveDuopoly({ ...BASELINE_PARAMS, k });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 space-y-4">
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-5">
          <div className="text-xs font-semibold text-[#57534E] mb-3">Lemma 1 · Closed-Form Duopoly Equilibrium</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs tabular-nums">
            <div className="p-3 bg-[#F8F7F4] rounded border border-[#EAE7DF]">
              <div className="text-[#57534E] font-sans text-[11px]">Optimal Prices</div>
              <div className="text-sm font-semibold text-[#1A1816] mt-1">P_A = P_B = (V+c)/2</div>
              <div className="text-[#1D4ED8] font-semibold mt-1">${res.PA.toFixed(2)}</div>
            </div>
            <div className="p-3 bg-[#F8F7F4] rounded border border-[#EAE7DF]">
              <div className="text-[#57534E] font-sans text-[11px]">Market Shares</div>
              <div className="text-sm font-semibold text-[#1A1816] mt-1">S_A=(V−c)/kt</div>
              <div className="text-[#1D4ED8] font-semibold mt-1">
                A: {res.SA.toFixed(3)} · B: {res.SB.toFixed(3)}
              </div>
            </div>
            <div className="p-3 bg-[#F8F7F4] rounded border border-[#EAE7DF] col-span-2 sm:col-span-1">
              <div className="text-[#57534E] font-sans text-[11px]">Equilibrium Profits</div>
              <div className="text-sm font-semibold text-[#1A1816] mt-1">Π_B / Π_A = k</div>
              <div className="text-[#15803D] font-semibold mt-1">
                A: {res.piA.toFixed(2)} · B: {res.piB.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#EAE7DF] space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="slide7-k" className="font-semibold text-[#1A1816]">
                Test Physical Asymmetry k (note prices stay fixed at $18.00!)
              </label>
              <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">k = {k.toFixed(2)}</span>
            </div>
            <input
              id="slide7-k"
              type="range"
              min="0.65"
              max="1.0"
              step="0.01"
              value={k}
              onChange={(e) => setK(parseFloat(e.target.value))}
              className="academic-slider w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
            <div className="font-semibold text-[#1A1816] mb-1">Why Uncovered Market?</div>
            <p className="text-[#57534E]">
              Condition <span className="font-mono text-[#1A1816]">(V − c)(k + 1) &lt; kt</span> ensures some consumers are priced out pre-entry—essential for measuring whether e-books genuinely expand total readership.
            </p>
          </div>
          <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
            <div className="font-semibold text-[#1A1816] mb-1">Local Monopoly Result</div>
            <p className="text-[#57534E]">
              Because A and B do not touch in an uncovered duopoly, both price as local monopolists: <span className="font-mono text-[#1A1816]">P^D</span> is completely independent of <span className="math-var">t</span> and <span className="math-var">k</span>!
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-[#DFDCD4] rounded-lg p-4">
        <div className="text-xs font-semibold text-[#1A1816] mb-2">Live Share &amp; Profit Split vs. k</div>
        <div className="space-y-3 text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-[#1E3A8A] font-medium">Seller A Market Share (S_A)</span>
              <span className="font-mono font-semibold tabular-nums">{(res.SA * 100).toFixed(1)}%</span>
            </div>
            <div className="h-5 bg-[#F2EFE9] rounded-xs overflow-hidden">
              <div className="h-full bg-[#1D4ED8] transition-all duration-200" style={{ width: `${Math.min(100, res.SA * 100)}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-[#166534] font-medium">Seller B Market Share (S_B)</span>
              <span className="font-mono font-semibold tabular-nums">{(res.SB * 100).toFixed(1)}%</span>
            </div>
            <div className="h-5 bg-[#F2EFE9] rounded-xs overflow-hidden">
              <div className="h-full bg-[#15803D] transition-all duration-200" style={{ width: `${Math.min(100, res.SB * 100)}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-[#57534E] font-medium">Uncovered Readers (1 − TR_D)</span>
              <span className="font-mono font-semibold tabular-nums">{Math.max(0, (1 - res.totalReadership) * 100).toFixed(1)}%</span>
            </div>
            <div className="h-5 bg-[#F2EFE9] rounded-xs overflow-hidden">
              <div
                className="h-full bg-[#A8A29E] transition-all duration-200"
                style={{ width: `${Math.max(0, (1 - res.totalReadership) * 100)}%` }}
              />
            </div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#EAE7DF] flex items-center justify-between text-xs font-mono">
          <span className="text-[#57534E]">Total Readership TR_D:</span>
          <span className="font-semibold text-[#1A1816]">{(res.totalReadership * 100).toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
};

export const PART1_SLIDES: SlideDefinition[] = [
  /* SLIDE 1: TITLE SLIDE */
  {
    id: 'slide-1-title',
    number: 1,
    section: 'context',
    sectionLabel: 'Section 01 · Paper Overview',
    shortTitle: 'Title & Core Thesis',
    title: 'Impact of E-Book Technology: Ownership and Market Asymmetries in Digital Transformation',
    speakerNotes: [
      'Welcome the class and introduce the paper: Yabing Jiang & Evangelos Katsamakas (Fordham University), published in Electronic Commerce Research and Applications (ECRA), 2010.',
      'Highlight the core puzzle: Everyone assumed digital e-books would crush book prices and dramatically expand reading. Using a Salop spatial game-theory model, the authors prove both assumptions can fail—depending critically on WHO owns the e-book platform and how asymmetric the market is.',
      'Point out that we will walk through the empirical context, the mathematical model, symmetric vs. asymmetric equilibria, and live interactive simulations.',
    ],
    render: (goToSlide) => (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
        <div className="lg:col-span-7 space-y-6">
          <div className="text-xs font-medium text-[#57534E] flex flex-wrap items-center gap-2">
            <span>Electronic Commerce Research and Applications · Vol. 9 (2010), pp. 386–399</span>
            <span aria-hidden="true">·</span>
            <span>Elsevier B.V.</span>
          </div>

          <h1 className="font-display text-3xl lg:text-[2.65rem] font-semibold tracking-tight text-[#1A1816] leading-[1.14]">
            Impact of E-Book Technology: Ownership and Market Asymmetries in Digital Transformation
          </h1>

          <div className="text-sm text-[#57534E] space-y-1">
            <div className="font-semibold text-[#1A1816]">Yabing Jiang &amp; Evangelos Katsamakas</div>
            <div>Information Systems, Graduate School of Business Administration, Fordham University, New York</div>
          </div>

          <div className="pt-4 border-t border-[#DFDCD4] grid grid-cols-3 gap-4">
            <div>
              <div className="font-mono text-xl font-semibold text-[#1D4ED8] tabular-nums">2</div>
              <div className="text-xs text-[#57534E] mt-0.5">Novel market asymmetries (<span className="math-var">k</span>, <span className="math-var">m</span>)</div>
            </div>
            <div>
              <div className="font-mono text-xl font-semibold text-[#B45309] tabular-nums">6</div>
              <div className="text-xs text-[#57534E] mt-0.5">Equilibrium lemmas &amp; 3 propositions</div>
            </div>
            <div>
              <div className="font-mono text-xl font-semibold text-[#B91C1C] tabular-nums">Lowest TR</div>
              <div className="text-xs text-[#57534E] mt-0.5">When online seller owns e-books</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => goToSlide(1)}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E3A8A] rounded-md transition-colors whitespace-nowrap"
            >
              Begin Lecture →
            </button>
            <button
              type="button"
              onClick={() => goToSlide(18)}
              className="px-4 py-2.5 text-xs font-semibold text-[#1A1816] bg-white border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
            >
              Jump to Live Simulator
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#DFDCD4] rounded-lg p-5">
          <div className="text-xs font-semibold text-[#57534E] text-center mb-1">
            Salop Spatial Framework with E-Book Entrant
          </div>
          <SalopCircleViz k={0.85} showEbookCenter compact />
          <p className="text-[11px] text-center text-[#57534E] mt-2 italic font-display">
            “Now e-books threaten to undermine sales of the old-fashioned kind.” — The Economist (2010)
          </p>
        </div>
      </div>
    ),
  },

  /* SLIDE 2: INDUSTRY CONTEXT 2007-2010 */
  {
    id: 'slide-2-context',
    number: 2,
    section: 'context',
    sectionLabel: 'Section 01 · Introduction & Motivation',
    shortTitle: '2007–2010 E-Book Disruption',
    title: 'A Nascent Digital Channel Reshaping a $24.3 Billion Industry',
    subtitle: 'Rapid e-book platform launches collided with declining traditional physical book sales.',
    speakerNotes: [
      'Set the historical stage: Amazon unveiled the Kindle in November 2007—hailed as the "iPod of books"—combining an e-ink device (1,500 titles, 3G delivery), DRM software, and an integrated bookstore.',
      'Highlight the pricing shock: Amazon priced Kindle best-sellers at $9.99 compared to $20+ physical list prices, triggering fierce anxiety among publishers.',
      'Walk through the 2008 empirical snapshot from AAP (2009) and Publishers Weekly (Milliot 2008): e-books were tiny ($113M out of $24.3B) yet surged +68.4% while overall book sales fell -2.8%.',
    ],
    render: () => (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Empirical Metrics */}
        <div className="lg:col-span-7 bg-white border border-[#DFDCD4] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[#1A1816] mb-4">2008 U.S. Book Market Snapshot (AAP 2009 · Publishers Weekly)</h3>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div className="p-3.5 bg-[#F8F7F4] border border-[#EAE7DF] rounded">
                <div className="text-xs text-[#57534E]">Total U.S. Book Market</div>
                <div className="font-mono text-2xl font-semibold text-[#1A1816] mt-1 tabular-nums">$24.3B</div>
                <div className="text-xs font-mono text-[#B91C1C] font-medium mt-0.5">−2.8% YoY in 2008</div>
              </div>
              <div className="p-3.5 bg-[#FEF3C7]/45 border border-[#FDE68A] rounded">
                <div className="text-xs text-[#78350F]">U.S. E-Book Sales</div>
                <div className="font-mono text-2xl font-semibold text-[#B45309] mt-1 tabular-nums">$113M</div>
                <div className="text-xs font-mono text-[#15803D] font-semibold mt-0.5">+68.4% YoY growth</div>
              </div>
            </div>

            {/* Physical Channel Share Bar */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#1A1816]">2008 Physical Consumer Purchase Shares</div>
              <div className="w-full h-8 rounded-xs overflow-hidden flex font-mono text-xs font-semibold text-white">
                <div
                  style={{ width: '32.5%' }}
                  className="bg-[#15803D] flex items-center justify-center anim-bar-x"
                >
                  Chains 32.5%
                </div>
                <div
                  style={{ width: '30%', animationDelay: '80ms' }}
                  className="bg-[#1D4ED8] flex items-center justify-center anim-bar-x"
                >
                  Online 30.0%
                </div>
                <div style={{ width: '37.5%' }} className="bg-[#D6D3CB] text-[#57534E] flex items-center justify-center font-normal">
                  Other / Indep. 37.5%
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[#EAE7DF] grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="font-semibold text-[#15803D]">E-Book Upsides:</span> Instant 3G delivery, 1,500-book library, search, dictionary, annotations, text-to-voice.
            </div>
            <div>
              <span className="font-semibold text-[#B91C1C]">E-Book Frictions:</span> Device outlay ($259 Kindle 2), restrictive DRM blocking sharing, preference for paper feel.
            </div>
          </div>
        </div>

        {/* Right: Platform Launch Timeline */}
        <div className="lg:col-span-5 bg-white border border-[#DFDCD4] rounded-lg p-5">
          <h3 className="text-sm font-semibold text-[#1A1816] mb-4">Platform Entry Wave (2007–2010)</h3>
          <ol className="space-y-3.5 text-xs">
            {[
              { date: 'Nov 2007', actor: 'Amazon Kindle', role: 'Integrated Online Seller', note: '"iPod of books" — $9.99 bestsellers vs. >$20 paper list price; Kindle 2 ($259) & DX.' },
              { date: '2007–09', actor: 'Sony Reader', role: 'Independent Hardware', note: 'Dedicated e-ink reader with its own e-book store.' },
              { date: 'Late 2009', actor: 'Barnes & Noble Nook', role: 'Integrated Offline Chain', note: 'Major bookstore chain’s defensive/offensive move into digital.' },
              { date: 'Apr 2010', actor: 'Apple iPad & iBooks', role: 'Independent Platform', note: 'Multi-media tablet entrant courted by publishers wary of Amazon’s control.' },
            ].map((ev) => (
              <li key={ev.actor} className="pb-3 border-b border-[#F2EFE9] last:border-0 last:pb-0">
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold text-[#1A1816] text-sm">{ev.actor}</span>
                  <span className="font-mono text-[11px] text-[#1D4ED8] font-medium">{ev.date}</span>
                </div>
                <div className="text-[11px] font-medium text-[#B45309] mt-0.5">{ev.role}</div>
                <p className="text-[#57534E] mt-1 leading-relaxed">{ev.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    ),
  },

  /* SLIDE 3: RESEARCH FRAMEWORK (FIG 1) & RESEARCH QUESTION */
  {
    id: 'slide-3-framework',
    number: 3,
    section: 'context',
    sectionLabel: 'Section 01 · Research Framework',
    shortTitle: 'Research Question & Fig. 1',
    title: 'From Physical Channel Competition to Digital-Physical Strategic Interaction',
    subtitle: 'Recreating Figure 1 and situating the paper against prior Information Systems literature.',
    speakerNotes: [
      'Explain the literature gap: Prior IS studies examined digital piracy/DRM (Sundararajan 2004; Chellappa & Shivendu 2005), bundling (Bakos & Brynjolfsson 2000), or online vs. offline physical sellers (Brynjolfsson & Smith 2000; Viswanathan 2005)—but not strategic competition between digital and physical books across heterogeneous channels.',
      'Walk through Figure 1: moving from Stage (a) Physical Duopoly (Sellers A and B) to Stage (b) E-Book Entrant E competing with both physical sellers.',
      'Read the exact Research Question verbatim so the audience anchors on the three levers: Ownership, E-book Technology Advances, and Market Asymmetries.',
    ],
    render: () => (
      <div className="space-y-5">
        {/* Recreated Figure 1 Diagram */}
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-5">
          <div className="text-xs font-semibold text-[#57534E] mb-3">Figure 1 · Overview of Research Framework (Jiang &amp; Katsamakas 2010)</div>
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            {/* Stage A */}
            <div className="md:col-span-4 bg-[#F8F7F4] border border-[#DFDCD4] rounded-md p-4">
              <div className="text-xs font-semibold text-[#57534E] text-center mb-3">(a) Pre-Entry Physical Book Market</div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white border border-[#1D4ED8] rounded py-2 px-2 text-center text-xs font-semibold text-[#1E3A8A]">
                  Book Seller A
                </div>
                <div className="bg-white border border-[#15803D] rounded py-2 px-2 text-center text-xs font-semibold text-[#166534]">
                  Book Seller B
                </div>
              </div>
              <div className="flex justify-around text-[11px] text-[#57534E] mb-2">
                <span>↓ Physical books</span>
                <span>↓ Physical books</span>
              </div>
              <div className="bg-[#1A1816] text-white rounded py-2 text-center text-xs font-semibold">
                Consumers (Uncovered Market)
              </div>
            </div>

            {/* Transition Arrow */}
            <div className="md:col-span-1 flex flex-col items-center justify-center text-center">
              <div className="text-xl font-bold text-[#B45309]">→</div>
              <div className="text-[10px] text-[#57534E] leading-tight mt-1">E-book entry</div>
            </div>

            {/* Stage B */}
            <div className="md:col-span-6 bg-[#F8F7F4] border border-[#DFDCD4] rounded-md p-4">
              <div className="text-xs font-semibold text-[#1A1816] text-center mb-3">
                (b) Strategic Interaction of Physical Books &amp; E-Books
              </div>
              <div className="grid grid-cols-3 gap-2.5 mb-4">
                <div className="bg-white border border-[#1D4ED8] rounded py-2 px-1 text-center text-xs font-semibold text-[#1E3A8A]">
                  Seller A (Online)
                </div>
                <div className="bg-white border border-[#15803D] rounded py-2 px-1 text-center text-xs font-semibold text-[#166534]">
                  Seller B (Offline)
                </div>
                <div className="bg-[#FEF3C7] border border-[#B45309] rounded py-2 px-1 text-center text-xs font-semibold text-[#92400E]">
                  E-Book Seller E
                </div>
              </div>
              <div className="grid grid-cols-3 text-center text-[11px] text-[#57534E] mb-2">
                <span>↓ Paper</span>
                <span>↓ Paper</span>
                <span className="text-[#B45309] font-medium">↓ E-books</span>
              </div>
              <div className="bg-[#1A1816] text-white rounded py-2 text-center text-xs font-semibold">
                Consumers (Buy Paper A, Paper B, E-Book E, or None)
              </div>
            </div>
          </div>
        </div>

        {/* Core Research Question + 3 Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 bg-white border border-[#DFDCD4] rounded-lg p-5 flex flex-col justify-center">
            <div className="text-xs font-semibold text-[#1D4ED8] mb-2">Central Research Question</div>
            <p className="font-display italic text-lg text-[#1A1816] leading-snug">
              “How do the ownership of the e-book seller, the advances in e-book technology, and the differences between selling paper books and e-books affect prices and the total readership in book markets?”
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { n: '01', title: 'Cost & Preference Gaps', text: 'Zero marginal distribution cost for digital vs. physical cost c, plus heterogeneous e-book disutility.' },
              { n: '02', title: 'Platform Ownership', text: 'Independent entrant (Apple) vs. integrated online (Amazon) vs. integrated offline (Barnes & Noble).' },
              { n: '03', title: 'Technology Trajectory', text: 'As e-book quality improves (t_e1 ↓) and more readers consider e-books (ρ ↑), how do equilibria shift?' },
            ].map((item) => (
              <div key={item.n} className="bg-white border border-[#DFDCD4] rounded-lg p-4">
                <div className="font-mono text-xs font-semibold text-[#B45309]">{item.n}</div>
                <div className="text-sm font-semibold text-[#1A1816] mt-1">{item.title}</div>
                <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },

  /* SLIDE 4: SALOP MODEL & PHYSICAL ASYMMETRY k */
  {
    id: 'slide-4-salop-k',
    number: 4,
    section: 'model',
    sectionLabel: 'Section 02 · The Game-Theoretic Model',
    shortTitle: 'Salop Circle & Physical k',
    title: 'Extending Salop’s Unit Circle: Physical Book Market Asymmetry (k)',
    subtitle: 'Adjust k interactively to observe how online channel reach expands Seller A’s catchment area.',
    speakerNotes: [
      'Explain the spatial setup: Instead of identical firms as in classic Salop (1979), Jiang & Katsamakas introduce k <= 1 on Seller A’s transportation/disutility slope.',
      'Drag the k slider live in class from 1.00 down to 0.70: point out how Seller A’s arc expands rapidly while Seller B’s arc remains fixed, so S_B / S_A = k.',
      'Connect to empirical literature: Viswanathan (2005) shows online channels offer personalization and flexibility, and Brynjolfsson et al. (2009) show online sellers face minimal offline competition for niche books (lower k).',
    ],
    render: () => <Slide4SalopInteractive />,
  },

  /* SLIDE 5: E-BOOK PREFERENCES & ASYMMETRY m */
  {
    id: 'slide-5-ebook-m',
    number: 5,
    section: 'model',
    sectionLabel: 'Section 02 · The Game-Theoretic Model',
    shortTitle: 'E-Book Preferences & m',
    title: 'Consumer E-Book Preferences and E-Book Market Asymmetry (m)',
    subtitle: 'Not all customers are equally ready for digital books—online customers are closer to switching.',
    speakerNotes: [
      'Walk through the second heterogeneity dimension: consumers have either low e-book disutility t_e1 (they consider e-books) or high disutility t_e2 > V (they never buy e-books).',
      'Explain parameter m <= 1: Near Online Seller A, share rho of readers consider e-books; near Offline Seller B, only share m * rho do. Drag the slider to show m = 1 (symmetric) vs. m = 0 (perfect asymmetry).',
      'Highlight the paper’s nice conceptualization of digital transformation as a 2-tuple (channel, product): shifting from (physical, physical) -> (digital, physical) -> (digital, digital).',
    ],
    render: () => <Slide5EbookPreferences />,
  },

  /* SLIDE 6: NOTATION & COST STRUCTURE */
  {
    id: 'slide-6-notation',
    number: 6,
    section: 'model',
    sectionLabel: 'Section 02 · Model Summary',
    shortTitle: 'Notation & Costs (Table 1)',
    title: 'Model Notation, Baseline Calibration, and Cost Asymmetry',
    subtitle: 'Click any parameter row in Table 1 to inspect its exact economic meaning.',
    speakerNotes: [
      'Use this slide as the quick reference glossary before diving into equilibria. Clicking any row highlights its intuition on the right.',
      'Emphasize the cost structure normalization: both physical and e-book sellers pay author/publisher royalties, so the authors normalize royalties to zero and capture the physical printing/warehousing/shipping cost as c > 0 vs. 0 marginal cost for e-books.',
      'Note the paper’s consistent baseline numerical example used across Figs. 3–6 and Table 2: V = 26, c = 10, t = 35, t_e1 = 20, rho = 0.2.',
    ],
    render: () => <Slide6Notation />,
  },

  /* SLIDE 7: SECTION 3 DUOPOLY BENCHMARK */
  {
    id: 'slide-7-duopoly',
    number: 7,
    section: 'model',
    sectionLabel: 'Section 03 · Pre-Entry Benchmark',
    shortTitle: 'Physical Duopoly (Lemma 1)',
    title: 'Pre-Entry Benchmark: Physical Book Duopoly (Lemma 1)',
    subtitle: 'In an uncovered market, both sellers price like local monopolists—independent of k and t.',
    speakerNotes: [
      'Before introducing e-books, we establish the physical duopoly benchmark (superscript D).',
      'Stress why the market-uncovered assumption (V - c)(k + 1) < kt matters: if 100% of consumers already bought books, we could never analyze whether e-books expand total book readership.',
      'Point out the striking invariance in Lemma 1: drag k and show the class that P_A^D and P_B^D remain glued at (V+c)/2 = $18.00 regardless of k! Only A’s market share and profit grow as k drops.',
    ],
    render: () => <Slide7Duopoly />,
  },
];
