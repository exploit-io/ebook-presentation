import React, { useState } from 'react';
import { SlideDefinition } from './slideTypes';
import {
  AsymmetryDualCharts,
  Figure5SurfaceViz,
  Figure6ReadershipChart,
} from '../components/visuals/ChartsViz';
import { LiveSimulator } from '../components/visuals/LiveSimulator';
import { downloadProjectZip } from '../utils/projectSourceBundle';

/* Slide 18 Interactive Wrapper (Figure 6 with optional k slider) */
const Slide18Figure6: React.FC = () => {
  const [k, setK] = useState(1.0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-white border border-[#DFDCD4] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold text-[#1A1816]">
            Figure 6 · Total Readership vs. E-Book Asymmetry (m)
          </span>
          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="fig6-k-slider" className="text-[#57534E] font-medium">
              k = <span className="font-mono text-[#1D4ED8] font-semibold">{k.toFixed(2)}</span>
            </label>
            <input
              id="fig6-k-slider"
              type="range"
              min="0.90"
              max="1.00"
              step="0.01"
              value={k}
              onChange={(e) => setK(parseFloat(e.target.value))}
              className="academic-slider w-24"
            />
          </div>
        </div>
        <Figure6ReadershipChart k={k} />
      </div>

      <div className="lg:col-span-5 space-y-3.5 text-xs leading-relaxed">
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-2">
          <div className="font-semibold text-[#1A1816] text-sm">Strict Readership Ranking</div>
          <div className="font-mono text-sm font-semibold text-center py-2 bg-[#F8F7F4] rounded border border-[#EAE7DF] text-[#1A1816]">
            TR_IE &gt; TR_BE &gt; TR_AE &nbsp;&nbsp;(for m &gt; 0)
          </div>
          <ul className="space-y-1.5 text-[#1A1816] pt-1">
            <li>
              <strong className="text-[#B45309]">Independent E (TR_IE):</strong> Always exceeds pre-entry duopoly (<span className="font-mono">TR_D</span>) and yields the highest total readership for every (<span className="math-var">m</span>, <span className="math-var">k</span>).
            </li>
            <li>
              <strong className="text-[#B91C1C]">Online A Owns E (TR_AE):</strong> Strictly <em>below</em> pre-entry duopoly everywhere—and the readership loss worsens as e-book asymmetry increases (<span className="math-var">m</span> ↓)!
            </li>
            <li>
              <strong className="text-[#15803D]">Offline B Owns E (TR_BE):</strong> Expands readership above duopoly when asymmetry is strong (<span className="math-var">m</span> small), and drops below duopoly only when <span className="math-var">m</span> is large.
            </li>
          </ul>
        </div>

        <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg p-4 text-[#166534]">
          <strong>Special Boundary Case (m = 0):</strong> When B has zero e-book-ready neighbors, B faces zero cannibalization in its own neighborhood and sets the exact same <span className="math-var">P</span><sub>e</sub> as an independent entrant — so <strong>TR_BE = TR_IE</strong>!
        </div>
      </div>
    </div>
  );
};

export const PART3_SLIDES: SlideDefinition[] = [
  /* SLIDE 15: SECTION 5.1 INDEPENDENT ENTRY UNDER ASYMMETRY */
  {
    id: 'slide-15-asym-independent',
    number: 15,
    section: 'asymmetries',
    sectionLabel: 'Section 5.1 · Asymmetric Market · Independent E',
    shortTitle: 'Asymmetries & U-Curve (m*)',
    title: 'Independent E-Book Entry Under Asymmetry: The Non-Linear U-Curve in m',
    subtitle: 'Physical asymmetry (k) intensifies price competition monotonically; e-book asymmetry (m) bends prices in a U-shape.',
    speakerNotes: [
      'Now we move to Section 5, the paper’s headline contribution: combining physical market asymmetry (k) and e-book market asymmetry (m).',
      'Explain Panel A (varying k with m=1): A and B still set equal prices and keep fixed share/profit ratios (S_B/S_A = k), but unlike the pre-entry duopoly, lower k now forces E to slash its price, intensifying price competition and hurting Offline Seller B.',
      'Explain Panel B (varying m with k=1): Drag the slider across m* = sqrt(2) - 1 ≈ 0.414! As m initially drops from 1 toward 0.414, weaker e-book demand near B forces E to cut P_e (hurting A). Below m* = 0.414, E abandons B’s tiny e-book segment and RAISES P_e to harvest high margins in A’s neighborhood—relaxing competition and helping BOTH A and B!',
    ],
    render: () => (
      <div className="space-y-4">
        <AsymmetryDualCharts />
        <div className="bg-white border border-[#DFDCD4] rounded-lg px-4 py-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <strong className="text-[#1D4ED8]">Opposing Effects on Online Seller A:</strong>{' '}
            <span className="text-[#57534E]">
              Physical asymmetry (<span className="math-var">k</span> ↓) expands A’s reach, but intensifies price competition. E-book asymmetry (<span className="math-var">m</span> ↓) hurts A above <span className="math-var">m</span>* = 0.414 and helps A below <span className="math-var">m</span>*.
            </span>
          </div>
          <div>
            <strong className="text-[#15803D]">Asymmetric Impact on Offline Seller B:</strong>{' '}
            <span className="text-[#57534E]">
              Lower <span className="math-var">k</span> hurts B’s share and profit; lower <span className="math-var">m</span> strictly shields B because B’s physical customers are less likely to switch to e-books.
            </span>
          </div>
        </div>
      </div>
    ),
  },

  /* SLIDE 16: SECTION 5.2 ONLINE A VS OFFLINE B OWNERSHIP */
  {
    id: 'slide-16-ownership-asymmetry',
    number: 16,
    section: 'asymmetries',
    sectionLabel: 'Section 5.2 · Asymmetric Ownership Regimes',
    shortTitle: 'Defensive A vs. Offensive B',
    title: 'Defensive vs. Offensive Ownership: Online Seller A vs. Offline Seller B',
    subtitle: 'Market asymmetries create fundamentally opposite strategic motives for owning the e-book platform.',
    speakerNotes: [
      'Compare Lemma 5 (Online Seller A owns E, e.g., Amazon) and Lemma 6 (Offline Seller B owns E, e.g., Barnes & Noble).',
      'Highlight the core strategic contrast from Section 5.3: For Online Seller A, owning E is a DEFENSIVE strategy—protecting its large, tech-savvy physical customer base from an aggressive independent e-book rival by internalizing competition and raising e-book prices.',
      'For Offline Seller B, owning E is an OFFENSIVE strategy—because B has few e-book adopters nearby (small m), launching an e-book platform lets B invade Online Seller A’s neighborhood with minimal self-cannibalization!',
    ],
    render: () => (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Online A owns E */}
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between border-b border-[#EAE7DF] pb-3 mb-4">
              <div>
                <div className="font-mono text-xs font-semibold text-[#1D4ED8]">Lemma 5 · Online Seller A Owns E</div>
                <h3 className="font-display text-xl font-semibold text-[#1A1816] mt-0.5">
                  Defensive Integration (Amazon Kindle)
                </h3>
              </div>
              <span className="font-mono text-xs font-semibold text-[#B91C1C]">Lowest TR</span>
            </div>

            <ul className="space-y-2.5 text-xs text-[#1A1816] leading-relaxed">
              <li>
                <strong>Paper Share Insulation:</strong> A’s physical share <span className="font-mono">S_A^3 = [V(1−ρ)+ρt_e1−c]/(kt)</span> is <em>completely independent of m</em>. A adjusts prices so e-book asymmetry never erodes its paper share.
              </li>
              <li>
                <strong>Rival B’s Behavior:</strong> B sets the exact same markup formula over <span className="math-var">P</span><sub>e</sub> as when E is independent; <span className="math-var">k</span> only affects B indirectly through <span className="math-var">P</span><sub>e</sub>.
              </li>
              <li>
                <strong>Symmetry Effect (m = 1):</strong> As <span className="math-var">k</span> ↑ (more symmetric), A raises both paper and e-book prices; A’s e-book share rises in <span className="math-var">k</span> iff <span className="font-mono">t_e1 &gt; c</span>.
              </li>
            </ul>
          </div>

          <div className="mt-5 bg-[#EFF6FF] border border-[#BFDBFE] rounded-md p-3.5 text-xs text-[#1E3A8A]">
            <strong>Strategic Motive — Defensive:</strong> Stronger asymmetries magnify the threat of an independent E invading A’s large base, giving A the strongest incentive to own E and suppress price competition.
          </div>
        </div>

        {/* Offline B owns E */}
        <div className="bg-white border border-[#DFDCD4] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between border-b border-[#EAE7DF] pb-3 mb-4">
              <div>
                <div className="font-mono text-xs font-semibold text-[#15803D]">Lemma 6 · Offline Seller B Owns E</div>
                <h3 className="font-display text-xl font-semibold text-[#1A1816] mt-0.5">
                  Offensive Integration (Barnes &amp; Noble Nook)
                </h3>
              </div>
              <span className="font-mono text-xs font-semibold text-[#15803D]">Higher TR</span>
            </div>

            <ul className="space-y-2.5 text-xs text-[#1A1816] leading-relaxed">
              <li>
                <strong>Paper Share Independence:</strong> B’s physical share <span className="font-mono">S_B^4 = [V(1−mρ)+mρt_e1−c]/t</span> is <em>independent of k</em>, and strictly decreases in <span className="math-var">m</span> (fewer physical sales as e-books spread to B’s base).
              </li>
              <li>
                <strong>Rival A’s Behavior:</strong> Online A’s pricing and market-share formulas match its independent-E response: a markup over B’s e-book price <span className="math-var">P</span><sub>e</sub><sup>4</sup>.
              </li>
              <li>
                <strong>E-Book Share Thresholds:</strong> At <span className="math-var">k</span>=1, B’s e-book share rises in <span className="math-var">m</span> iff <span className="font-mono">4(c − t_e1) + t &gt; 0</span>; at <span className="math-var">m</span>=1, rises in <span className="math-var">k</span> iff <span className="font-mono">(2−ρ)t_e1 &gt; V(1−ρ)+c</span>.
              </li>
            </ul>
          </div>

          <div className="mt-5 bg-[#F0FDF4] border border-[#BBF7D0] rounded-md p-3.5 text-xs text-[#166534]">
            <strong>Strategic Motive — Offensive:</strong> Under strong asymmetries (small <span className="math-var">m</span>, small <span className="math-var">k</span>), B faces little cannibalization at home and uses e-books aggressively to capture customers in A’s neighborhood!
          </div>
        </div>
      </div>
    ),
  },

  /* SLIDE 17: FIGURE 5 3D SURFACE RATIOS */
  {
    id: 'slide-17-fig5',
    number: 17,
    section: 'asymmetries',
    sectionLabel: 'Section 5.3 · Ownership & Readership Ratios',
    shortTitle: '3D Readership Ratios (Fig. 5)',
    title: 'Figure 5: Readership Reduction Across Joint (m, k) Asymmetry Space',
    subtitle: 'Toggle between Online A ownership and Offline B ownership — hover any mesh cell for exact ratios.',
    speakerNotes: [
      'This interactive 3D isometric surface directly reproduces Figure 5 from page 10 of the paper (ratios TR_IE/TR_AE and TR_IE/TR_BE over m in [0,1] and k in [0.90, 1.00]).',
      'Point out the opposite tilts of the two surfaces! When Online A owns E (first tab), the readership penalty TR_IE/TR_AE is LARGEST (up to ~1.07) when market asymmetry is strongest (low m, low k).',
      'Toggle to the second tab (Offline B owns E): the surface slopes the OPPOSITE way! The penalty is near 1.00 (no loss) when m is small, and grows largest (~1.05) only when the market becomes symmetric (m -> 1, k -> 1).',
      'Connect to the Bakos & Katsamakas (2008) contrast: in two-sided intermediary networks, integrated ownership boosts welfare by internalizing positive network externalities—here, it hurts welfare by internalizing price competition!',
    ],
    render: () => (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <Figure5SurfaceViz />
        </div>
        <div className="lg:col-span-5 space-y-4 text-xs leading-relaxed">
          <div className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#1A1816]">Opposite Slopes in (m, k) Space</h3>
            <p className="text-[#57534E]">
              Every point on both surfaces satisfies <span className="font-mono text-[#1A1816]">Ratio ≥ 1.00</span>, proving independent entry always achieves equal or higher total readership than integrated ownership.
            </p>
            <div className="space-y-2 pt-1">
              <div className="p-2.5 bg-[#FEF2F2] border border-[#FECACA] rounded text-[#991B1B]">
                <strong>A Owns E (TR_IE / TR_AE):</strong> Readership loss gets <em>stronger</em> as market becomes <strong>more asymmetric</strong> (small <span className="math-var">m</span>, small <span className="math-var">k</span> → ratio peaks ~1.07).
              </div>
              <div className="p-2.5 bg-[#F0FDF4] border border-[#BBF7D0] rounded text-[#166534]">
                <strong>B Owns E (TR_IE / TR_BE):</strong> Readership loss gets <em>stronger</em> as market becomes <strong>more symmetric</strong> (<span className="math-var">m</span> → 1, <span className="math-var">k</span> → 1 → ratio rises from 1.00 to ~1.05).
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
            <div className="font-semibold text-[#1A1816] mb-1">Contrast with Platform Literature</div>
            <p className="text-[#57534E]">
              Unlike Bakos &amp; Katsamakas (2008)—where integrated ownership of Internet intermediaries boosts welfare by internalizing <em>network externalities</em>—integrated e-book ownership lowers welfare by internalizing <em>product competition</em>.
            </p>
          </div>
        </div>
      </div>
    ),
  },

  /* SLIDE 18: FIGURE 6 READERSHIP HIERARCHY */
  {
    id: 'slide-18-fig6',
    number: 18,
    section: 'asymmetries',
    sectionLabel: 'Section 5.3 · Total Readership Hierarchy',
    shortTitle: 'Readership Hierarchy (Fig. 6)',
    title: 'Figure 6: Why Online Seller Ownership Yields the Lowest Total Readership',
    subtitle: 'Interactive exact reproduction of Figure 6 — scrub m from 0 to 1 and test physical asymmetry k.',
    speakerNotes: [
      'This is arguably the single most memorable chart in the entire paper (Figure 6, page 10).',
      'Scrub the m slider from 0.0 to 1.0: show the audience that the red line (TR_AE — Amazon owns Kindle) lies strictly BELOW the dashed pre-entry duopoly line (TR_D) across the entire domain!',
      'Show the green line (TR_BE — Barnes & Noble owns Nook): at m = 0 it touches TR_IE (matching an independent entrant!) and only falls below the duopoly line at high m (above ~0.75).',
      'Deliver the policy/welfare punchline: Amazon’s control of e-books via Kindle is socially inferior to either an offline bookstore offering e-books or an independent platform like Apple.',
    ],
    render: () => <Slide18Figure6 />,
  },

  /* SLIDE 19: LIVE CLASSROOM ECONOMIC SIMULATOR */
  {
    id: 'slide-19-simulator',
    number: 19,
    section: 'asymmetries',
    sectionLabel: 'Interactive Lab · Full Model Sandbox',
    shortTitle: 'Live Economic Simulator',
    title: 'Interactive Classroom Lab: Stress-Testing Ownership & Market Asymmetries',
    subtitle: 'Test audience "what-if" scenarios live using exact closed-form equilibria from Lemmas 1, 3, 5, and 6.',
    speakerNotes: [
      'Pause here for 2–3 minutes of live class Q&A! Invite students to propose parameter shifts: "What happens if Kindle becomes super sleek (t_e1 drops to 14)?" or "What if online reach gets even stronger (k = 0.86)?"',
      'Click the "Mature E-Book Tech" preset to show how lowering t_e1 from 20 to 15 eventually allows even integrated ownership to lift readership above the physical duopoly—though independent E still wins on readership!',
      'Click "Perfect E-Book Asymmetry (m = 0)" to demonstrate the exact numerical convergence TR_BE = TR_IE live.',
    ],
    render: () => <LiveSimulator />,
  },

  /* SLIDE 20: REAL-WORLD INDUSTRY MAPPING */
  {
    id: 'slide-20-industry',
    number: 20,
    section: 'takeaways',
    sectionLabel: 'Section 06 · Managerial & Industry Implications',
    shortTitle: 'Amazon, B&N, Apple & Publishers',
    title: 'Mapping Theory to Industry Strategy: Amazon, Barnes & Noble, and Apple',
    subtitle: 'How the model explains real-world moves in the 2007–2010 e-book value-chain battle.',
    speakerNotes: [
      'Translate the mathematical players directly into the industry titans discussed in Sections 1, 5, and 6.',
      'Explain why publishers were alarmed by Amazon’s Kindle dominance and—quoting The Economist (2010)—"turned to Apple to help them twist Amazon’s arm." In the model, an independent entrant like Apple expands total book readership and prevents an integrated online seller from squeezing both readers and value-chain partners.',
      'Point out the five managerial factors from Section 6 that leaders must continuously re-calibrate in high-velocity digital markets: pre-existing differentiation (t, k), cost gap (c), move-order leadership, adoption share (ρ), and perceived quality (t_e1).',
    ],
    render: () => (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              firm: 'Amazon (Online Seller A + Kindle)',
              role: 'Defensive Integrated Incumbent',
              color: 'text-[#1D4ED8]',
              border: 'border-[#BFDBFE]',
              points: [
                'Leverages low k (wide online reach) and high ρ (tech-ready accounts, 1-click payment, wishlists).',
                'Owning Kindle defends against independent e-book erosion and raises combined profit (3.781 vs 3.425).',
                'Social downside: Internalizing competition yields the lowest total readership (TR_AE < TR_D).',
              ],
            },
            {
              firm: 'Barnes & Noble (Offline B + Nook)',
              role: 'Offensive Chain Challenger',
              color: 'text-[#15803D]',
              border: 'border-[#BBF7D0]',
              points: [
                'Faced direct downward paper price pressure (P_B^3 < P^D) when Amazon launched Kindle.',
                'Launching Nook is an offensive play: low self-cannibalization at home (small m) while contesting Amazon’s digital buyers.',
                'Socially superior to online ownership (TR_BE > TR_AE) across all asymmetric markets.',
              ],
            },
            {
              firm: 'Apple iPad / iBooks (Independent E)',
              role: 'Independent Third-Party Entrant',
              color: 'text-[#B45309]',
              border: 'border-[#FDE68A]',
              points: [
                'No physical book sales to cannibalize—prices aggressively to expand the e-book market.',
                'Delivers the highest total readership (TR_IE) and highest social welfare across every (m, k).',
                'Explains why publishers "turned to Apple to help them twist Amazon’s arm" (The Economist 2010).',
              ],
            },
          ].map((card) => (
            <div key={card.firm} className={`bg-white border ${card.border} rounded-lg p-5 flex flex-col`}>
              <div className={`text-xs font-semibold ${card.color}`}>{card.role}</div>
              <h3 className="font-display text-lg font-semibold text-[#1A1816] mt-1">{card.firm}</h3>
              <ul className="mt-3 space-y-2 text-xs text-[#57534E] leading-relaxed">
                {card.points.map((pt, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-mono text-[#1A1816] font-semibold">·</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#DFDCD4] rounded-lg p-4">
          <div className="text-xs font-semibold text-[#1A1816] mb-2">
            Five Strategic Levers for Managers Navigating Digital Transformation (Section 6)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            {[
              ['1. Physical Friction', 'Differentiation & reach (t, k)'],
              ['2. Cost Gap', 'Print/shipping cost c vs 0'],
              ['3. Move Order', 'First- vs second-mover timing'],
              ['4. Digital Readiness', 'Adoption share ρ & asymmetry m'],
              ['5. Tech Quality', 'Device/DRM disutility t_e1'],
            ].map(([h, d]) => (
              <div key={h} className="bg-[#F8F7F4] rounded p-2.5 border border-[#EAE7DF]">
                <div className="font-semibold text-[#1A1816]">{h}</div>
                <div className="text-[11px] text-[#57534E] mt-0.5">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },

  /* SLIDE 21: FIVE COUNTER-INTUITIVE TAKEAWAYS */
  {
    id: 'slide-21-takeaways',
    number: 21,
    section: 'takeaways',
    sectionLabel: 'Synthesis · Key Findings',
    shortTitle: 'Five Counter-Intuitive Findings',
    title: 'Five Counter-Intuitive Findings That Challenge Conventional Wisdom',
    subtitle: 'Each result flows rigorously from strategic interaction between physical and digital channels.',
    speakerNotes: [
      'Use this slide to crystallize the paper’s lasting intellectual contributions in five crisp takeaways that students will remember for exams and discussions.',
      'Emphasize the thread tying all five together: digital technology alone does not determine market outcomes—ownership structure and customer asymmetries govern whether digitization expands welfare or restricts it.',
    ],
    render: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            num: '01',
            myth: '“E-book entry always pushes paper book prices down.”',
            reality: 'Paper prices can RISE after entry (Case 2: $18 → $18.153; Case 3: $18 → $18.559) as sellers focus on loyal nearby buyers when disutility is high (V < t_e1 + t/4).',
          },
          {
            num: '02',
            myth: '“Wider e-book adoption always intensifies price wars.”',
            reality: 'In early transformation stages (high t_e1), rising ρ actually RELAXES price competition in Case 2—pushing both paper and e-book prices upward (Proposition 2).',
          },
          {
            num: '03',
            myth: '“Adding a zero-marginal-cost digital channel always expands readership.”',
            reality: 'Integrated ownership can SHRINK total readership below the pre-entry physical duopoly (0.907 vs. 0.914), leaving more readers unserved.',
          },
          {
            num: '04',
            myth: '“Pure paper rivals dread competing with an integrated giant.”',
            reality: 'Pure paper seller B earns HIGHER profit competing with integrated A (3.638) than with an independent E (3.425), because A prices e-books high ($5.79) to avoid self-cannibalization.',
          },
          {
            num: '05',
            myth: '“Online leaders owning e-book platforms maximize digital access.”',
            reality: 'Online seller ownership produces the LOWEST total readership (TR_AE < TR_BE < TR_IE) because defensive integration suppresses competition where e-book demand is concentrated.',
          },
          {
            num: 'Bonus',
            myth: '“E-book asymmetry monotonically shifts prices.”',
            reality: 'Under independent entry, e-book and online paper prices follow a U-shaped curve in m with an exact minimum at m* = √2 − 1 ≈ 0.414.',
          },
        ].map((item) => (
          <div key={item.num} className="bg-white border border-[#DFDCD4] rounded-lg p-4 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-semibold text-[#B45309]">{item.num}</div>
              <div className="font-display italic text-sm text-[#57534E] mt-1">{item.myth}</div>
              <p className="text-xs text-[#1A1816] mt-2.5 leading-relaxed">{item.reality}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },

  /* SLIDE 22: CONCLUSION, LIMITATIONS & DISCUSSION */
  {
    id: 'slide-22-conclusion',
    number: 22,
    section: 'takeaways',
    sectionLabel: 'Section 06 · Conclusion & Seminar Discussion',
    shortTitle: 'Conclusion & Discussion',
    title: 'Conclusion, Model Limitations & Class Discussion Questions',
    subtitle: 'Opening the floor to connect Jiang & Katsamakas (2010) to modern digital markets.',
    speakerNotes: [
      'Wrap up by recapping the contribution: Jiang & Katsamakas answer Agarwal & Lucas’s (2005) call to study how digitization transforms information-goods industries, proving that ownership and market asymmetries drive welfare.',
      'Be candid about the model’s stylized boundaries (which make great exam/seminar discussion hooks): single e-book seller (no Kindle vs. Nook vs. Apple multi-platform e-book competition), exogenous move order (footnote 6 notes endogenous timing is future work), uniform fixed royalty (before the 2010–2012 Apple agency-pricing antitrust case!), and no device hardware pricing.',
      'Open the floor using the 3 discussion questions on the right!',
    ],
    render: (goToSlide) => (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          <div className="bg-white border border-[#DFDCD4] rounded-lg p-5 space-y-2.5">
            <h3 className="font-display text-lg font-semibold text-[#1A1816]">Scope &amp; Model Limitations</h3>
            <ul className="space-y-2 text-xs text-[#57534E] leading-relaxed">
              <li>
                <strong className="text-[#1A1816]">Single E-Book Seller:</strong> Analyzes one e-book entrant at a time—does not model head-to-head Kindle vs. Nook vs. iBooks competition.
              </li>
              <li>
                <strong className="text-[#1A1816]">Exogenous Timing:</strong> Move order (Cases 1–3) is given exogenously; endogenous timing is noted as open future work (Footnote 6).
              </li>
              <li>
                <strong className="text-[#1A1816]">Normalized Royalties &amp; Hardware:</strong> Abstracts away publisher-retailer agency vs. wholesale contracts and Kindle hardware subsidies.
              </li>
              <li>
                <strong className="text-[#1A1816]">Uncovered Market Focus:</strong> Assumes <span className="font-mono">(V−c)(k+1) &lt; kt</span> throughout to evaluate readership expansion.
              </li>
            </ul>
          </div>

          <div className="bg-[#F8F7F4] border border-[#DFDCD4] rounded-lg p-4 text-xs text-[#57534E] space-y-1.5">
            <div className="font-semibold text-[#1A1816]">Full Citation</div>
            <p className="leading-relaxed">
              Jiang, Y., &amp; Katsamakas, E. (2010). Impact of e-book technology: Ownership and market asymmetries in digital transformation. <em>Electronic Commerce Research and Applications</em>, 9(5), 386–399.
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => goToSlide(0)}
                className="px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-white border border-[#DFDCD4] hover:border-[#1D4ED8] rounded transition-colors whitespace-nowrap"
              >
                ↺ Restart Deck
              </button>
              <button
                type="button"
                onClick={() => goToSlide(18)}
                className="px-3 py-1.5 text-xs font-semibold text-[#1A1816] bg-white border border-[#DFDCD4] hover:border-[#1D4ED8] rounded transition-colors whitespace-nowrap"
              >
                Open Live Simulator
              </button>
              <button
                type="button"
                onClick={() => downloadProjectZip()}
                className="px-3 py-1.5 text-xs font-semibold text-[#1A1816] bg-white border border-[#DFDCD4] hover:border-[#1D4ED8] rounded transition-colors whitespace-nowrap"
              >
                Download Code (.zip)
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#DFDCD4] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold text-[#1D4ED8]">Class Seminar Prompts</div>
            <h3 className="font-display text-xl font-semibold text-[#1A1816] mt-1 mb-4">
              Questions for Discussion
            </h3>
            <div className="space-y-4">
              {[
                {
                  q: 'Q1. Agency Pricing & Antitrust (Post-2010 Reality)',
                  body: 'Shortly after this paper appeared, publishers and Apple adopted the “agency model” (publishers set retail e-book prices) to counter Amazon’s $9.99 pricing—triggering a DOJ antitrust suit. How does shifting pricing power from retailers to publishers alter the paper’s readership conclusions?',
                },
                {
                  q: 'Q2. Beyond Books: Streaming, Audiobooks & Cloud Gaming',
                  body: 'Does the defensive vs. offensive ownership asymmetry (Online A vs. Offline B vs. Independent E) explain how incumbent media firms (e.g., Disney+, Audible, Xbox Cloud) price digital substitutes alongside legacy physical or theatrical channels?',
                },
                {
                  q: 'Q3. Has E-Book Disutility Crossed the Threshold?',
                  body: 'More than a decade after 2010, e-books stabilized around ~15–20% of US trade book revenue while physical print rebounded. What does this suggest about type t_e2 (non-adopters) and the permanence of physical book preferences?',
                },
              ].map((item) => (
                <div key={item.q} className="pb-3.5 border-b border-[#EAE7DF] last:border-0 last:pb-0">
                  <div className="text-sm font-semibold text-[#1A1816]">{item.q}</div>
                  <p className="text-xs text-[#57534E] mt-1 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#EAE7DF] text-xs text-[#57534E] flex items-center justify-between">
            <span>Thank you · Questions &amp; Discussion</span>
            <span className="font-mono">22 / 22</span>
          </div>
        </div>
      </div>
    ),
  },
];
