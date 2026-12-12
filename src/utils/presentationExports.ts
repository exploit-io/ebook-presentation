export interface SummarySection {
  heading: string;
  bullets: string[];
}

export interface SlideTranscription {
  slideNumber: number;
  section: string;
  shortTitle: string;
  title: string;
  duration: string;
  cue?: string;
  keyTakeaway: string;
  transcript: string;
}

export const PAPER_META = {
  title: 'Impact of E-Book Technology: Ownership and Market Asymmetries in Digital Transformation',
  authors: 'Yabing Jiang & Evangelos Katsamakas (Fordham University)',
  journal: 'Electronic Commerce Research and Applications, Vol. 9, Issue 5 (2010), pp. 386–399',
  baseline: 'Baseline Parameters: V = 26, c = 10, t = 35, t_e1 = 20, ρ = 0.20 (symmetric k = m = 1)',
};

export const EXECUTIVE_SUMMARY_SECTIONS: SummarySection[] = [
  {
    heading: '1. Context & Central Research Question',
    bullets: [
      'Between 2007 and 2010, Amazon Kindle ($9.99 bestsellers vs. $20+ physical list prices), Sony Reader, Barnes & Noble Nook, and Apple iPad disrupted a $24.3 billion U.S. book market where total sales fell 2.8% while e-books grew 68.4% (reaching $113M in 2008).',
      'Research Question: How do e-book seller ownership, advances in e-book technology, and asymmetries between physical and digital book markets affect book prices, profits, and total readership?',
    ],
  },
  {
    heading: '2. Game-Theoretic Model (Extended Salop Circle)',
    bullets: [
      'Two physical book sellers—Online Seller A (e.g., Amazon) and Offline Seller B (e.g., Barnes & Noble)—sit opposite each other on a unit circle (circumference = 1, reservation value V, paper marginal cost c vs. zero e-book marginal cost).',
      'Physical Book Market Asymmetry (k <= 1): Customers incur disutility kt per unit distance from Online A vs. t from Offline B, capturing online personalization and zero travel cost.',
      'E-Book Market Asymmetry (m <= 1): Consumers have binary e-book disutility t_e in {t_e1, t_e2} with t_e1 < V < t_e2. Share ρ near Online A consider e-books versus only m*ρ near Offline B.',
      'Pre-Entry Benchmark (Lemma 1): In an uncovered physical duopoly ((V - c)(k + 1) < kt), both sellers price as local monopolists at P_A^D = P_B^D = (V + c)/2 = $18.00 (independent of k and t), with S_B^D / S_A^D = Π_B^D / Π_A^D = k and baseline total readership TR_D = 0.914.',
    ],
  },
  {
    heading: '3. Symmetric Market Findings (k = m = 1, Lemmas 2–5 & Table 2)',
    bullets: [
      'Case 1 (Independent E Leads): E sets P_e = $3.417, paper prices fall to $17.742, and total readership expands from 0.914 to 0.955 (vs. 0.957 under simultaneous moves).',
      'Proposition 1 (Case 2 — Paper Sellers Lead): Counter-intuitively, e-book entry causes paper prices to RISE ($18.00 -> $18.153) and paper readership to SHRINK whenever V < t_e1 + t/4 (26 < 28.75 at baseline).',
      'Proposition 2 (Adoption Paradox in Case 2): When e-book disutility is high (V < t_e1 + t/4), wider e-book consideration (ρ ↑) RELAXES price competition so all prices rise; once e-book technology matures past the threshold (V > t_e1 + t/4), rising ρ triggers a price war.',
      'Proposition 3 (Case 3 — Integrated A Owns E): Seller A raises its paper price ($18.559 > $18.000 > $17.979 = P_B) and sets a steep e-book price ($5.794) to limit self-cannibalization. A’s paper price is completely invariant to e-book quality (∂P_A^3/∂t_e1 = 0), and total readership falls BELOW the pre-entry duopoly (0.907 < 0.914).',
      'Strategic Surprises (Table 2): (a) Second-mover advantage holds for both E and paper sellers because prices are strategic complements (Gal-Or 1985); (b) Pure paper rival B earns HIGHER profit competing against integrated A (3.638) than against independent E (3.425).',
    ],
  },
  {
    heading: '4. Market Asymmetries & Ownership Effects (Section 5, Figs. 5–6)',
    bullets: [
      'Independent E under Physical Asymmetry (k ↓): Stronger online reach forces E to cut P_e, intensifying price competition and eroding Offline Seller B’s price, share, and profit.',
      'Non-Linear U-Curve in E-Book Asymmetry (m): At k = 1, P_e^1(m) and P_A^1(m) follow a U-shape with an exact minimum at m* = sqrt(2) - 1 ≈ 0.414. Above m*, smaller m pushes prices down; below m*, E abandons B’s tiny e-book segment and raises P_e to harvest A’s digital base.',
      'Defensive vs. Offensive Ownership: Online Seller A (Amazon) owns E defensively to shield its large tech-ready paper base (S_A^3 is independent of m). Offline Seller B (Barnes & Noble) owns E offensively to invade A’s neighborhood with minimal home cannibalization (S_B^4 is independent of k).',
      'Strict Total Readership Hierarchy (Figure 6): TR_IE > TR_BE > TR_AE for all m > 0. Online seller ownership strictly reduces readership below pre-entry duopoly (TR_AE < TR_D everywhere), whereas at perfect asymmetry (m = 0), Offline B owning E achieves the exact same maximum readership as an independent entrant (TR_BE = TR_IE).',
    ],
  },
  {
    heading: '5. Managerial Implications & Limitations',
    bullets: [
      'Industry Mapping: Explains why Amazon used Kindle defensively, why Barnes & Noble launched Nook offensively, and why book publishers courted independent platform Apple (iPad/iBooks) to counter Amazon’s control and expand total readership.',
      'Limitations & Extensions: Single e-book seller (no multi-platform e-book competition), exogenous move order, normalized uniform publisher royalties (predating the agency-pricing antitrust shift), and no hardware subsidy modeling.',
    ],
  },
];

export const SLIDE_TRANSCRIPTIONS: SlideTranscription[] = [
  {
    slideNumber: 1,
    section: 'Context',
    shortTitle: 'Title & Core Thesis',
    title: 'Impact of E-Book Technology: Ownership and Market Asymmetries in Digital Transformation',
    duration: '00:00–00:50',
    keyTakeaway: 'E-book ownership and market asymmetries—not digital technology alone—determine whether digitization lowers prices and expands reading.',
    transcript:
      'Good morning everyone. Today I am presenting Jiang and Katsamakas’s 2010 paper from Electronic Commerce Research and Applications: "Impact of E-Book Technology: Ownership and Market Asymmetries in Digital Transformation." When e-books took off, conventional wisdom assumed a zero-marginal-cost digital format would automatically drive book prices down and expand total readership. Using a spatial game-theoretic model, the authors prove that both assumptions can fail dramatically—and that who owns the e-book platform matters just as much as the technology itself.',
  },
  {
    slideNumber: 2,
    section: 'Context',
    shortTitle: '2007–2010 E-Book Disruption',
    title: 'A Nascent Digital Channel Reshaping a $24.3 Billion Industry',
    duration: '00:50–01:45',
    keyTakeaway: 'In 2008, U.S. e-books were just $113M of a $24.3B market, yet surged +68.4% while overall book sales declined -2.8%.',
    transcript:
      'Let us set the historical context. Between late 2007 and early 2010, four major e-book ecosystems collided: Amazon unveiled the Kindle at $9.99 for bestsellers compared to $20-plus paperbacks, Sony launched the Sony Reader, Barnes & Noble introduced the Nook in late 2009, and Apple debuted the iPad in April 2010. In 2008, physical bookchains held 32.5% of consumer purchases and online bookstores held 30%. E-books represented only $113 million of a $24.3 billion U.S. book market, yet they grew 68.4% in a single year while total book sales shrank 2.8%.',
  },
  {
    slideNumber: 3,
    section: 'Context',
    shortTitle: 'Research Question & Fig. 1',
    title: 'From Physical Channel Competition to Digital-Physical Strategic Interaction',
    duration: '01:45–02:40',
    keyTakeaway: 'Bridges a gap in IS literature by modeling strategic interaction between physical channels and a digital product entrant.',
    transcript:
      'Prior Information Systems research studied digital piracy, DRM, and bundling—or compared online versus offline physical retailers—but had not modeled direct strategic competition between physical books and e-books across asymmetric channels. Figure 1 frames this shift: we move from a pre-entry physical duopoly between Seller A and Seller B to a three-way interaction once E-Book Seller E enters. Our central research question asks how platform ownership, e-book technological advances, and market asymmetries jointly shape equilibrium prices and total readership.',
  },
  {
    slideNumber: 4,
    section: 'Model',
    shortTitle: 'Salop Circle & Physical k',
    title: 'Extending Salop’s Unit Circle: Physical Book Market Asymmetry (k)',
    duration: '02:40–03:40',
    cue: 'Interact: drag the k slider from 1.00 down to 0.70 to show Seller A’s catchment arc expanding.',
    keyTakeaway: 'Parameter k <= 1 captures Online Seller A’s superior reach (kt vs. t disutility), expanding A’s share relative to Offline B.',
    transcript:
      'The authors extend Salop’s classic 1979 unit circle of circumference 1, where consumers share a common book valuation V. Seller A—an online bookstore like Amazon—sits at the top, and Offline Seller B—a bookstore chain like Barnes & Noble—sits directly opposite at the bottom. Consumers buying from B incur disutility t per unit distance, whereas buying from A incurs kt, where k is at most 1. Watch what happens as I lower k on the slider: because online stores offer personalization and zero travel cost, Seller A’s catchment arc expands rapidly while Seller B’s remains fixed, giving a share ratio S_B over S_A equal to k.',
  },
  {
    slideNumber: 5,
    section: 'Model',
    shortTitle: 'E-Book Preferences & m',
    title: 'Consumer E-Book Preferences and E-Book Market Asymmetry (m)',
    duration: '03:40–04:35',
    cue: 'Interact: move the m slider from 1.0 down to 0.2 to illustrate asymmetric digital readiness.',
    keyTakeaway: 'Share ρ near Online A consider e-books vs. only m*ρ near Offline B, capturing gradual channel-product digitization.',
    transcript:
      'Next, consumers differ along a second dimension: their e-book disutility t_e, reflecting device cost, DRM restrictions, and screen comfort. Type t_e2 readers have disutility above V and never buy e-books, while type t_e1 readers consider them. Crucially, the authors introduce e-book market asymmetry m: in Online Seller A’s neighborhood, a fraction rho of readers consider e-books, whereas near Offline Seller B only m times rho do. As I adjust m downward, you can see how digital transformation moves along a continuum from physical-channel physical-books, to digital-channel physical-books, to fully digital e-books.',
  },
  {
    slideNumber: 6,
    section: 'Model',
    shortTitle: 'Notation & Costs (Table 1)',
    title: 'Model Notation, Baseline Calibration, and Cost Asymmetry',
    duration: '04:35–05:25',
    cue: 'Interact: click c and t_e1 rows to highlight cost normalization and disutility interpretation.',
    keyTakeaway: 'Normalizing common author/publisher royalties leaves marginal cost c > 0 for paper books and 0 for e-books.',
    transcript:
      'Slide 6 summarizes Table 1’s notation and the numerical baseline used throughout the paper: reservation value V equals 26, paper marginal cost c equals 10, transportation disutility t equals 35, low e-book disutility t_e1 equals 20, and consideration share rho equals 0.2. Notice the cost structure: since both physical and digital sellers pay comparable royalties, the authors normalize common royalties out, leaving marginal production and shipping cost c for paper books versus zero marginal distribution cost for e-books.',
  },
  {
    slideNumber: 7,
    section: 'Model',
    shortTitle: 'Physical Duopoly (Lemma 1)',
    title: 'Pre-Entry Benchmark: Physical Book Duopoly (Lemma 1)',
    duration: '05:25–06:15',
    cue: 'Interact: slide k to demonstrate that prices remain fixed at $18.00 while A’s share grows.',
    keyTakeaway: 'In an uncovered duopoly, P_A^D = P_B^D = (V+c)/2 = $18.00 is invariant to k and t; baseline readership is 91.4%.',
    transcript:
      'Before e-books enter, Lemma 1 establishes the physical duopoly benchmark. The authors impose the uncovered market condition, (V minus c)(k plus 1) less than kt, so some consumers remain unserved—allowing us to test whether e-books genuinely expand total readership. Because Sellers A and B do not touch on the circle, both behave as local monopolists and set identical prices (V plus c)/2, or $18.00 at baseline. Notice as I drag k: prices never budge from $18.00, even though Online Seller A’s market share and profit grow by 1/k.',
  },
  {
    slideNumber: 8,
    section: 'Symmetric',
    shortTitle: 'Entry & Move-Order Regimes',
    title: 'How Timing and Ownership Structure the Symmetric Pricing Game',
    duration: '06:15–07:00',
    keyTakeaway: 'Section 4 fixes k = m = 1 to isolate move-order leadership (Simultaneous, Case 1, Case 2) and integrated ownership (Case 3).',
    transcript:
      'In Section 4, the authors first analyze a symmetric market where k equals m equals 1 so we can cleanly isolate timing and ownership. We compare four game structures: a simultaneous-move Nash benchmark, Case 1 where an independent e-book entrant moves first as Stackelberg leader, Case 2 where incumbent paper sellers anticipate entry and move first, and Case 3 where integrated Seller A owns the e-book platform—like Amazon owning Kindle—and sets both prices first.',
  },
  {
    slideNumber: 9,
    section: 'Symmetric',
    shortTitle: 'Case 1 & Market Map (Fig. 3)',
    title: 'Case 1: Independent E-Book Leader Expands Both Channels',
    duration: '07:00–08:00',
    cue: 'Interact: scrub ρ upward to show e-book expansion and paper cannibalization in Figure 3.',
    keyTakeaway: 'Independent E entry lowers paper prices ($18 -> $17.742) and expands total readership from 0.914 to 0.955.',
    transcript:
      'Figure 3 maps one quarter of the circular market in Case 1, where independent E moves first. The horizontal axis shows consumer distance from Seller A, and the vertical axis shows e-book disutility. Compare the dotted duopoly boundary y^D to the solid line y: because Seller A cuts its paper price from $18.00 to $17.742, it captures newly served non-e-book buyers in that green band. Meanwhile, E wins both cannibalized switchers and newly served e-book readers on the bottom right, lifting total readership from 91.4% to 95.5%.',
  },
  {
    slideNumber: 10,
    section: 'Symmetric',
    shortTitle: 'Case 2 & Proposition 1 (Fig. 4)',
    title: 'Case 2: When E-Book Entry Causes Paper Book Prices to Rise',
    duration: '08:00–09:05',
    cue: 'Interact: drag t_e1 from 20 down below 17.25 to watch the red priced-out band flip into green expansion.',
    keyTakeaway: 'Proposition 1: When paper sellers lead and V < t_e1 + t/4, e-book entry causes paper prices to RISE ($18 -> $18.153).',
    transcript:
      'Now comes the first counter-intuitive surprise, Proposition 1. In Case 2, when incumbent paper sellers move first and e-book disutility is relatively high—specifically whenever V is less than t_e1 plus t over 4—e-book entry causes paper book prices to RISE from $18.00 to $18.153! Look at Figure 4: the solid line y shifts LEFT of the dotted duopoly line, pricing out distant paper readers in that red band so incumbents can harvest higher margins from loyal nearby customers. Watch what happens when I drag t_e1 below the critical threshold of 17.25: once e-book quality improves enough, the red band flips green and paper sellers cut prices.',
  },
  {
    slideNumber: 11,
    section: 'Symmetric',
    shortTitle: 'Proposition 2 · Adoption Paradox',
    title: 'Proposition 2: More E-Book Adopters Can Relax Price Competition',
    duration: '09:05–09:55',
    cue: 'Interact: toggle between Early Tech (t_e1 = 20) and Mature Tech (t_e1 = 14) buttons.',
    keyTakeaway: 'In Case 2, higher ρ raises all prices in early-stage tech (V < t_e1 + t/4) and lowers all prices once tech matures.',
    transcript:
      'Proposition 2 uncovers an adoption paradox across the technology lifecycle. In Case 2, both paper and e-book prices slope in the same direction with respect to rho, the share of consumers considering e-books. When e-book technology is still immature at t_e1 equals 20, increasing consumer acceptance actually RELAXES price competition—both curves slope upward! Click to Mature Tech at t_e1 equals 14, and the exact same growth in rho flips both slopes downward into an aggressive price war.',
  },
  {
    slideNumber: 12,
    section: 'Symmetric',
    shortTitle: 'Case 3 · Integrated Seller A',
    title: 'Case 3: Integrated Ownership Internalizes Cannibalization—at Readership’s Expense',
    duration: '09:55–10:50',
    cue: 'Interact: drag t_e1 slider to demonstrate that P_A^3 stays glued at $18.559 (Proposition 3).',
    keyTakeaway: 'Integrated A sets P_A = $18.559 (invariant to t_e1) and P_e = $5.794, shrinking total readership to 0.907 (< 0.914 duopoly).',
    transcript:
      'What happens in Case 3 when Seller A owns the e-book platform, like Amazon owning Kindle? Because Seller A internalizes self-cannibalization, it raises its paper price to $18.559 and hikes the e-book price to $5.794—nearly 70% higher than an independent entrant—while pure paper rival B is forced to cut its price to $17.979. Watch as I slide t_e1: per Proposition 3, Seller A’s paper price is completely invariant to Kindle’s perceived quality, yet A’s combined market share grows steadily. Crucially, total readership drops to 0.907—lower than before e-books even existed!',
  },
  {
    slideNumber: 13,
    section: 'Symmetric',
    shortTitle: 'Comparative Statics (Table A1)',
    title: 'Comparative Statics: How Costs, Differentiation, and Tech Shifts Move Equilibria',
    duration: '10:50–11:35',
    cue: 'Interact: click through Paper Disutility (t) and E-Book Disutility (t_e1) tabs.',
    keyTakeaway: 'Higher paper disutility t insulates sellers and raises all prices; lower e-book disutility t_e1 lets E raise prices and still gain share.',
    transcript:
      'Slide 13 synthesizes Appendix Table A1 across all four parameters. Higher paper cost c raises all prices through strategic complementarity. Surprisingly, higher paper disutility t also raises both paper and e-book prices because it insulates paper sellers from head-to-head competition while shrinking shares. And as e-book quality improves—meaning t_e1 falls—the e-book seller charges more and still takes market share away from pure paper rivals.',
  },
  {
    slideNumber: 14,
    section: 'Symmetric',
    shortTitle: 'Master Comparison (Table 2)',
    title: 'Table 2 Insights: Second-Mover Advantage & Why Rival B Prefers Integrated A',
    duration: '11:35–12:35',
    cue: 'Interact: switch between Total Readership and Profits tabs in Table 2.',
    keyTakeaway: 'Prices exhibit second-mover advantage (Gal-Or 1985), and pure paper rival B earns higher profit under Case 3 (3.638) than Case 1 (3.425).',
    transcript:
      'Table 2 pulls all five symmetric regimes side by side and highlights three big surprises. First, because prices are strategic complements, Gal-Or’s second-mover advantage applies: both E and the paper sellers earn more as followers than as leaders. Second, switch to the Profits tab: pure paper rival B actually prefers competing against integrated Seller A, earning 3.638 in Case 3 versus only 3.425 against an independent E in Case 1, because A’s steep $5.79 e-book price shields B from cannibalization. Third, Case 3 is the only regime that shrinks total readership below the pre-entry duopoly.',
  },
  {
    slideNumber: 15,
    section: 'Asymmetries',
    shortTitle: 'Asymmetries & U-Curve (m*)',
    title: 'Independent E-Book Entry Under Asymmetry: The Non-Linear U-Curve in m',
    duration: '12:35–13:45',
    cue: 'Interact: scrub m across m* = 0.414 on the right-hand U-curve chart.',
    keyTakeaway: 'Lower k cuts prices monotonically; varying m bends P_e^1 and P_A^1 into a U-curve with exact minimum at m* = sqrt(2) - 1 ≈ 0.414.',
    transcript:
      'Now we enter Section 5, where both physical asymmetry k and e-book asymmetry m come alive. On the left, reducing k—giving Online Seller A broader reach—forces independent E to cut prices monotonically, intensifying competition and hurting Offline Seller B. On the right is one of the coolest mathematical results in the paper: holding k at 1, as e-book asymmetry intensifies and m drops from 1, P_e and P_A follow a non-linear U-shaped curve with an exact minimum at m* equals square root of 2 minus 1, or 0.414. Above 0.414, weaker demand near B forces E to cut price; below 0.414, E gives up on B’s tiny digital segment and raises price to harvest margins in A’s tech-savvy base.',
  },
  {
    slideNumber: 16,
    section: 'Asymmetries',
    shortTitle: 'Defensive A vs. Offensive B',
    title: 'Defensive vs. Offensive Ownership: Online Seller A vs. Offline Seller B',
    duration: '13:45–14:40',
    keyTakeaway: 'Online A owns E defensively to shield its tech-ready paper base; Offline B owns E offensively to contest A’s neighborhood with little self-cannibalization.',
    transcript:
      'When we compare Lemma 5—Online Seller A owns E—against Lemma 6—Offline Seller B owns E—market asymmetries create diametrically opposite business motives. For Amazon, owning Kindle is a defensive strategy: its large, tech-ready customer base is the primary target of any independent e-book rival, and owning E lets A insulate its paper share completely from m. For Barnes & Noble, owning Nook is an offensive strategy: because relatively few of its offline shoppers adopt e-books, B faces minimal cannibalization at home and can price e-books aggressively to poach customers from Amazon’s neighborhood.',
  },
  {
    slideNumber: 17,
    section: 'Asymmetries',
    shortTitle: '3D Readership Ratios (Fig. 5)',
    title: 'Figure 5: Readership Reduction Across Joint (m, k) Asymmetry Space',
    duration: '14:40–15:35',
    cue: 'Interact: toggle between TR_IE/TR_AE and TR_IE/TR_BE 3D surfaces and hover mesh tiles.',
    keyTakeaway: 'The two 3D ratio surfaces slope in opposite directions: A’s readership penalty peaks under high asymmetry, while B’s peaks under symmetry.',
    transcript:
      'Figure 5 visualizes the total readership ratios across joint (m, k) space. Notice every tile on both surfaces is at least 1.0, proving an independent e-book seller always delivers equal or higher readership than integrated ownership. More remarkably, toggle between the two surfaces and observe their opposite tilts: when Online A owns E, the readership penalty peaks near 1.07 when asymmetry is strongest; when Offline B owns E, the penalty disappears toward 1.00 under strong asymmetry and only appears as the market becomes symmetric. Unlike Bakos and Katsamakas (2008), where integration helps welfare via network externalities, here integration hurts welfare by internalizing product competition.',
  },
  {
    slideNumber: 18,
    section: 'Asymmetries',
    shortTitle: 'Readership Hierarchy (Fig. 6)',
    title: 'Figure 6: Why Online Seller Ownership Yields the Lowest Total Readership',
    duration: '15:35–16:35',
    cue: 'Interact: scrub Slice m from 0.0 to 1.0 to show TR_BE merging with TR_IE at m = 0.',
    keyTakeaway: 'Strict ranking TR_IE > TR_BE > TR_AE for m > 0; TR_AE sits below physical duopoly everywhere, while TR_BE = TR_IE at m = 0.',
    transcript:
      'Figure 6 is the single most memorable chart in the paper. Across every level of e-book asymmetry m, total readership follows a strict hierarchy: Independent E on top, Offline B owning E in the middle, and Online A owning E at the very bottom. Look at the red line: Amazon owning Kindle yields strictly lower total readership than the pre-entry physical duopoly across the entire domain. Meanwhile, watch the green line as I slide m down to zero: under perfect asymmetry, Barnes & Noble has zero cannibalization in its own neighborhood, sets the exact same e-book price as an independent entrant, and matches the maximum readership of Apple!',
  },
  {
    slideNumber: 19,
    section: 'Asymmetries',
    shortTitle: 'Live Economic Simulator',
    title: 'Interactive Classroom Lab: Stress-Testing Ownership & Market Asymmetries',
    duration: '16:35–17:45',
    cue: 'Interact: test "Mature E-Book Tech" and "Perfect E-Book Asymmetry" presets with class questions.',
    keyTakeaway: 'Live closed-form sandbox verifying all Lemmas 1, 3, 5, and 6 dynamically across custom parameters.',
    transcript:
      'Before wrapping up, let us test a few live classroom what-if scenarios using the exact equilibrium equations from Lemmas 1, 3, 5, and 6. If I click "Mature E-Book Tech," dropping t_e1 to 15 and raising rho to 35%, notice that even integrated ownership finally rises above the pre-entry duopoly—yet independent entry still delivers the widest readership. And clicking "Perfect E-Book Asymmetry" confirms our Figure 6 boundary result right down to four decimal places: TR_IE over TR_BE equals exactly 1.0000.',
  },
  {
    slideNumber: 20,
    section: 'Takeaways',
    shortTitle: 'Amazon, B&N, Apple & Publishers',
    title: 'Mapping Theory to Industry Strategy: Amazon, Barnes & Noble, and Apple',
    duration: '17:45–18:35',
    keyTakeaway: 'Explains real-world value-chain alignments—including why publishers courted Apple to counterbalance Amazon’s Kindle dominance.',
    transcript:
      'Mapping the model back to industry reality explains the headline moves of 2007 to 2010. Amazon used Kindle defensively to shield its online paper dominance and maximize joint profit; Barnes & Noble launched Nook offensively to counter downward paper price pressure; and book publishers—quoting The Economist—"turned to Apple to help them twist Amazon’s arm," because an independent platform like iPad and iBooks expands total readership instead of suppressing it. For managers in any digitizing industry, Section 6 highlights five levers to re-calibrate continuously: physical friction, cost gap, move order, digital readiness, and tech quality.',
  },
  {
    slideNumber: 21,
    section: 'Takeaways',
    shortTitle: 'Five Counter-Intuitive Findings',
    title: 'Five Counter-Intuitive Findings That Challenge Conventional Wisdom',
    duration: '18:35–19:20',
    keyTakeaway: 'Five rigorous departures from naive intuition—all driven by ownership and customer asymmetries.',
    transcript:
      'To crystallize what you should take away from Jiang and Katsamakas, here are five findings that overturn naive intuition: first, e-book entry can actually raise paper book prices; second, wider e-book adoption can relax price competition in early stages; third, adding a zero-marginal-cost digital channel can shrink total readership; fourth, pure paper rivals earn more competing against an integrated giant than against an independent entrant; and fifth, online leader ownership yields the lowest total readership—plus the U-shaped price curve at m* equals 0.414.',
  },
  {
    slideNumber: 22,
    section: 'Takeaways',
    shortTitle: 'Conclusion & Discussion',
    title: 'Conclusion, Model Limitations & Class Discussion Questions',
    duration: '19:20–20:00',
    keyTakeaway: 'Recognizes single-platform and exogenous-timing limits while opening discussion on agency pricing and modern media digitization.',
    transcript:
      'In conclusion, Jiang and Katsamakas show that digital technology alone does not dictate welfare—ownership and market asymmetries do. Of course, the model has clear boundaries: it examines one e-book entrant at a time, assumes exogenous move order, and abstracts away hardware pricing and publisher-retailer agency contracts. That leads directly into our class discussion: how did Apple and publishers’ post-2010 agency pricing model change these dynamics, and how do these defensive versus offensive patterns show up today in streaming, audiobooks, and cloud gaming? Thank you—I would love to hear your thoughts.',
  },
];

export function buildExecutiveSummaryMarkdown(): string {
  const lines: string[] = [
    `# Executive Summary: ${PAPER_META.title}`,
    '',
    `**Authors:** ${PAPER_META.authors}  `,
    `**Journal:** ${PAPER_META.journal}  `,
    `**Model Calibration:** ${PAPER_META.baseline}`,
    '',
    '---',
    '',
  ];

  for (const sec of EXECUTIVE_SUMMARY_SECTIONS) {
    lines.push(`## ${sec.heading}`);
    lines.push('');
    for (const b of sec.bullets) {
      lines.push(`- ${b}`);
    }
    lines.push('');
  }

  lines.push('## Baseline Equilibrium Snapshot (Table 2 · k = m = 1)');
  lines.push('');
  lines.push('| Regime | Paper Price (A / B) | E-Book Price (P_e) | Total Readership | Profit A / B / E |');
  lines.push('| --- | ---: | ---: | ---: | ---: |');
  lines.push('| Physical Duopoly (Pre-Entry) | $18.000 | — | 0.914 | 3.657 / 3.657 / — |');
  lines.push('| Simultaneous Move (Indep. E) | $17.724 | $3.237 | 0.957 | 3.409 / 3.409 / 0.239 |');
  lines.push('| Case 1 (Independent E Leads) | $17.742 | $3.417 | 0.955 | 3.425 / 3.425 / 0.240 |');
  lines.push('| Case 2 (Paper Sellers Lead) | $18.153 | $3.451 | 0.916 | 3.418 / 3.418 / 0.272 |');
  lines.push('| Case 3 (Integrated A Owns E) | $18.559 / $17.979 | $5.794 | 0.907 | 3.781* / 3.638 / 0.162 |');
  lines.push('');
  lines.push('*Case 3 Seller A total profit = 3.619 (paper) + 0.162 (e-book) = 3.781.');

  return lines.join('\n');
}

export function buildTranscriptionText(): string {
  const lines: string[] = [
    `FULL LECTURE TRANSCRIPTION (~20 MINUTES)`,
    `Title: ${PAPER_META.title}`,
    `Paper: ${PAPER_META.authors} — ${PAPER_META.journal}`,
    `Slides: ${SLIDE_TRANSCRIPTIONS.length} Interactive Slides`,
    '================================================================================',
    '',
  ];

  for (const s of SLIDE_TRANSCRIPTIONS) {
    lines.push(
      `SLIDE ${String(s.slideNumber).padStart(2, '0')} / ${SLIDE_TRANSCRIPTIONS.length} · ${s.section.toUpperCase()} [${s.duration}]`
    );
    lines.push(`${s.title}`);
    lines.push(`Key Takeaway: ${s.keyTakeaway}`);
    if (s.cue) {
      lines.push(`[${s.cue}]`);
    }
    lines.push('');
    lines.push(s.transcript);
    lines.push('');
    lines.push('--------------------------------------------------------------------------------');
    lines.push('');
  }

  return lines.join('\n');
}
