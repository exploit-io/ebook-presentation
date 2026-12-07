export interface ModelParams {
  /** Consumers' common reservation value for a book title */
  V: number;
  /** Paper book sellers' marginal production and distribution cost */
  c: number;
  /** Consumers' unit-distance disutility of purchasing a paper book from B */
  t: number;
  /** Low e-book disutility (consumers who consider e-books) */
  te1: number;
  /** Fraction of A's neighborhood with low e-book disutility te1 */
  rho: number;
  /** Paper book market asymmetry (k <= 1; symmetric at k = 1) */
  k: number;
  /** E-book market asymmetry (m <= 1; symmetric at m = 1) */
  m: number;
}

export const BASELINE_PARAMS: ModelParams = {
  V: 26,
  c: 10,
  t: 35,
  te1: 20,
  rho: 0.2,
  k: 1,
  m: 1,
};

export interface DuopolyResult {
  PA: number;
  PB: number;
  SA: number;
  SB: number;
  piA: number;
  piB: number;
  yA: number;
  yBdist: number;
  totalReadership: number;
  isUncovered: boolean;
}

export interface EquilibriumResult {
  PA: number;
  PB: number;
  Pe: number;
  SA: number;
  SB: number;
  Se: number;
  piA: number;
  piB: number;
  piE: number;
  /** Marginal paper buyer distance from A */
  yA: number;
  /** Marginal paper buyer distance from B (i.e. 1/2 - yB) */
  yBdist: number;
  /** Indifference location between A's paper book and e-book */
  ypA: number;
  /** Indifference distance from B between B's paper book and e-book */
  ypBdist: number;
  totalReadership: number;
}

export interface OwnershipComparison {
  duopoly: DuopolyResult;
  independent: EquilibriumResult; // Case 1 (Lemma 3)
  onlineOwnsE: EquilibriumResult; // Case 3 (Lemma 5)
  offlineOwnsE: EquilibriumResult; // Case 4 (Lemma 6)
  ratioIEtoAE: number;
  ratioIEtoBE: number;
}

export interface SymmetricTable2 {
  duopoly: DuopolyResult;
  simultaneous: EquilibriumResult;
  case1: EquilibriumResult;
  case2: EquilibriumResult;
  case3: EquilibriumResult;
}

/**
 * Checks whether the physical book duopoly market is uncovered:
 * (V - c)(k + 1) < k * t (Lemma 1 condition).
 */
export function isMarketUncovered(params: ModelParams): boolean {
  const { V, c, t, k } = params;
  return (V - c) * (k + 1) < k * t;
}

/**
 * Computes exact demands and profits from Derivation D1 (Equations A1-A6)
 * given prices (PA, PB, Pe) and model parameters.
 */
export function evaluateDemandFromPrices(
  params: ModelParams,
  PA: number,
  PB: number,
  Pe: number
): EquilibriumResult {
  const { V, c, t, te1, rho, k, m } = params;
  const yA = (V - PA) / (k * t);
  const yBdist = (V - PB) / t;
  const ypA = (Pe + te1 - PA) / (k * t);
  const ypBdist = (Pe + te1 - PB) / t;

  // Equations A1, A2, A3
  const SA = 2 * (yA - rho * (yA - ypA));
  const SB = 2 * (yBdist - m * rho * (yBdist - ypBdist));
  const Se = 2 * (rho * (0.25 - ypA) + m * rho * (0.25 - ypBdist));

  // Equations A4, A5, A6
  const piA = (PA - c) * SA;
  const piB = (PB - c) * SB;
  const piE = Pe * Se;
  const totalReadership = SA + SB + Se;

  return {
    PA,
    PB,
    Pe,
    SA,
    SB,
    Se,
    piA,
    piB,
    piE,
    yA,
    yBdist,
    ypA,
    ypBdist,
    totalReadership,
  };
}

/**
 * Lemma 1: Physical book duopoly equilibrium before e-book entry.
 */
export function solveDuopoly(params: ModelParams): DuopolyResult {
  const { V, c, t, k } = params;
  const PA = (V + c) / 2;
  const PB = (V + c) / 2;
  const yA = (V - c) / (2 * k * t);
  const yBdist = (V - c) / (2 * t);
  const SA = (V - c) / (k * t);
  const SB = (V - c) / t;
  const piA = ((V - c) * (V - c)) / (2 * k * t);
  const piB = ((V - c) * (V - c)) / (2 * t);
  return {
    PA,
    PB,
    SA,
    SB,
    piA,
    piB,
    yA,
    yBdist,
    totalReadership: SA + SB,
    isUncovered: isMarketUncovered(params),
  };
}

/**
 * Lemma 2: Simultaneous-move benchmark with an independent e-book seller (symmetric k=m=1).
 */
export function solveSimultaneousSymmetric(params: ModelParams): EquilibriumResult {
  const { V, c, t, te1, rho } = params;
  const symParams: ModelParams = { ...params, k: 1, m: 1 };
  const P = (8 * c + t * rho + 4 * te1 * rho + 8 * V - 8 * V * rho) / (16 - 4 * rho);
  const Pe = (2 * c + t - 4 * te1 + 2 * te1 * rho + 2 * V - 2 * V * rho) / (8 - 2 * rho);
  return evaluateDemandFromPrices(symParams, P, P, Pe);
}

/**
 * Lemma 3 (Case 1): Independent e-book seller E moves first (general k, m).
 */
export function solveCase1IndependentLeader(params: ModelParams): EquilibriumResult {
  const { V, c, t, te1, rho, k, m } = params;
  const num =
    2 * c * (1 + k * m) +
    2 * (V * (1 - rho) - (2 - rho) * te1) +
    k * ((1 + m) * t + 2 * m * (te1 * (m * rho - 2) + V * (1 - m * rho)));
  const den = 4 * (2 - rho + k * m * (2 - m * rho));
  const Pe = num / den;
  const PA = 0.5 * (c + rho * te1 + V * (1 - rho) + rho * Pe);
  const PB = 0.5 * (c + m * rho * te1 + V * (1 - m * rho) + m * rho * Pe);
  return evaluateDemandFromPrices(params, PA, PB, Pe);
}

/**
 * Lemma 4 (Case 2): Physical book sellers move first, independent E follows (symmetric k=m=1).
 */
export function solveCase2PaperLeadersSymmetric(params: ModelParams): EquilibriumResult {
  const { V, c, t, te1, rho } = params;
  const symParams: ModelParams = { ...params, k: 1, m: 1 };
  const P = (8 * V + 8 * c - 4 * c * rho - 8 * rho * V + t * rho + 4 * te1 * rho) / (16 - 8 * rho);
  const Pe = (4 * P + t - 4 * te1) / 8;
  return evaluateDemandFromPrices(symParams, P, P, Pe);
}

/**
 * Lemma 5 (Case 3): Online seller A owns E and moves first (general k, m).
 */
export function solveCase3OnlineOwnsE(params: ModelParams): EquilibriumResult {
  const { V, c, t, te1, rho, k, m } = params;
  const numPe =
    2 * c * k * m +
    4 * (1 - rho) * (V - te1) +
    k * ((1 + m) * t + 2 * m * (te1 * (m * rho - 2) + V * (1 - m * rho)));
  const den = 4 * (2 - 2 * rho + k * m * (2 - m * rho));
  const Pe = numPe / den;
  const PA = 0.5 * (V * (1 - rho) + c + rho * te1) + rho * Pe;
  const PB = 0.5 * (c + m * rho * te1 + V * (1 - m * rho) + m * rho * Pe);
  return evaluateDemandFromPrices(params, PA, PB, Pe);
}

/**
 * Lemma 6 (Case 4): Offline seller B owns E and moves first (general k, m).
 */
export function solveCase4OfflineOwnsE(params: ModelParams): EquilibriumResult {
  const { V, c, t, te1, rho, k, m } = params;
  const numPe =
    2 * c +
    k * t * (1 + m) +
    2 * te1 * (rho - 2 + 2 * k * m * (m * rho - 1)) +
    2 * V * (1 - rho + 2 * k * m * (1 - m * rho));
  const den = 4 * (2 - rho + 2 * k * m * (1 - m * rho));
  const Pe = numPe / den;
  const PA = 0.5 * (c + rho * te1 + V * (1 - rho) + rho * Pe);
  const PB = 0.5 * (V * (1 - m * rho) + c + m * rho * te1) + m * rho * Pe;
  return evaluateDemandFromPrices(params, PA, PB, Pe);
}

/**
 * Computes full Table 2 comparison for symmetric market (k=m=1).
 */
export function computeSymmetricTable2(params: ModelParams = BASELINE_PARAMS): SymmetricTable2 {
  const symParams: ModelParams = { ...params, k: 1, m: 1 };
  return {
    duopoly: solveDuopoly(symParams),
    simultaneous: solveSimultaneousSymmetric(symParams),
    case1: solveCase1IndependentLeader(symParams),
    case2: solveCase2PaperLeadersSymmetric(symParams),
    case3: solveCase3OnlineOwnsE(symParams),
  };
}

/**
 * Computes comparison across all ownership regimes for general (k, m).
 */
export function compareOwnershipRegimes(params: ModelParams): OwnershipComparison {
  const duopoly = solveDuopoly(params);
  const independent = solveCase1IndependentLeader(params);
  const onlineOwnsE = solveCase3OnlineOwnsE(params);
  const offlineOwnsE = solveCase4OfflineOwnsE(params);
  return {
    duopoly,
    independent,
    onlineOwnsE,
    offlineOwnsE,
    ratioIEtoAE: independent.totalReadership / onlineOwnsE.totalReadership,
    ratioIEtoBE: independent.totalReadership / offlineOwnsE.totalReadership,
  };
}

/**
 * Proposition 1 & 2 threshold value: te1 + t / 4.
 * When V < te1 + t/4, prices rise in Case 2 and increase with rho.
 */
export function getProposition1Threshold(params: Pick<ModelParams, 'te1' | 't'>): number {
  return params.te1 + params.t / 4;
}

/**
 * Critical e-book market asymmetry m* = sqrt(2) - 1 (~0.41421)
 * where Pe^1 and PA^1 reach their minimum when k = 1 (Section 5.1).
 */
export const CRITICAL_M_STAR = Math.SQRT2 - 1;
