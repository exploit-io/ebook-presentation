import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASELINE_PARAMS,
  CRITICAL_M_STAR,
  compareOwnershipRegimes,
  computeSymmetricTable2,
  evaluateDemandFromPrices,
  getProposition1Threshold,
  isMarketUncovered,
  solveCase1IndependentLeader,
  solveCase2PaperLeadersSymmetric,
  solveCase3OnlineOwnsE,
  solveCase4OfflineOwnsE,
  solveDuopoly,
} from './ebookModel';

function assertClose(actual: number, expected: number, tolerance = 0.002, label = '') {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `${label}: expected ${expected} (+/- ${tolerance}), got ${actual}`
  );
}

test('Table 2 exact reproduction at baseline parameters (V=26, c=10, t=35, te1=20, rho=0.2)', () => {
  const t2 = computeSymmetricTable2(BASELINE_PARAMS);

  // Duopoly
  assertClose(t2.duopoly.PA, 18.0, 0.001, 'Duopoly P');
  assertClose(t2.duopoly.SA, 0.457, 0.001, 'Duopoly S');
  assertClose(t2.duopoly.piA, 3.657, 0.001, 'Duopoly Pi');
  assertClose(t2.duopoly.totalReadership, 0.914, 0.001, 'Duopoly TR');

  // Simultaneous-move benchmark
  assertClose(t2.simultaneous.PA, 17.724, 0.001, 'Sim PA');
  assertClose(t2.simultaneous.SA, 0.441, 0.001, 'Sim SA');
  assertClose(t2.simultaneous.piA, 3.409, 0.001, 'Sim PiA');
  assertClose(t2.simultaneous.Pe, 3.237, 0.001, 'Sim Pe');
  assertClose(t2.simultaneous.Se, 0.074, 0.001, 'Sim Se');
  assertClose(t2.simultaneous.piE, 0.239, 0.001, 'Sim PiE');
  assertClose(t2.simultaneous.totalReadership, 0.957, 0.001, 'Sim TR');

  // Case 1 (E as leader)
  assertClose(t2.case1.PA, 17.742, 0.001, 'Case 1 PA');
  assertClose(t2.case1.SA, 0.442, 0.001, 'Case 1 SA');
  assertClose(t2.case1.piA, 3.425, 0.001, 'Case 1 PiA');
  assertClose(t2.case1.Pe, 3.417, 0.001, 'Case 1 Pe');
  assertClose(t2.case1.Se, 0.070, 0.001, 'Case 1 Se');
  assertClose(t2.case1.piE, 0.240, 0.001, 'Case 1 PiE');
  assertClose(t2.case1.totalReadership, 0.955, 0.001, 'Case 1 TR');

  // Case 2 (A & B as leaders)
  assertClose(t2.case2.PA, 18.153, 0.001, 'Case 2 PA');
  assertClose(t2.case2.SA, 0.419, 0.001, 'Case 2 SA');
  assertClose(t2.case2.piA, 3.418, 0.001, 'Case 2 PiA');
  assertClose(t2.case2.Pe, 3.451, 0.001, 'Case 2 Pe');
  assertClose(t2.case2.Se, 0.079, 0.001, 'Case 2 Se');
  assertClose(t2.case2.piE, 0.272, 0.001, 'Case 2 PiE');
  assertClose(t2.case2.totalReadership, 0.916, 0.002, 'Case 2 TR');

  // Case 3 (A owns E and leads)
  assertClose(t2.case3.PA, 18.559, 0.001, 'Case 3 PA');
  assertClose(t2.case3.PB, 17.979, 0.001, 'Case 3 PB');
  assertClose(t2.case3.SA, 0.423, 0.001, 'Case 3 SA');
  assertClose(t2.case3.SB, 0.456, 0.001, 'Case 3 SB');
  assertClose(t2.case3.piA, 3.619, 0.001, 'Case 3 PiA');
  assertClose(t2.case3.piB, 3.638, 0.001, 'Case 3 PiB');
  assertClose(t2.case3.Pe, 5.794, 0.001, 'Case 3 Pe');
  assertClose(t2.case3.Se, 0.028, 0.001, 'Case 3 Se');
  assertClose(t2.case3.piE, 0.162, 0.001, 'Case 3 PiE');
  assertClose(t2.case3.piA + t2.case3.piE, 3.781, 0.001, 'Case 3 Total A Profit');
  assertClose(t2.case3.totalReadership, 0.907, 0.001, 'Case 3 TR');
});

test('Proposition 1 & 2: Case 2 price rises when V < te1 + t/4 and falls when V > te1 + t/4', () => {
  const highDisutility = { ...BASELINE_PARAMS, te1: 20 }; // 20 + 8.75 = 28.75 > 26
  assert.ok(highDisutility.V < getProposition1Threshold(highDisutility));
  const dHigh = solveDuopoly(highDisutility);
  const c2High = solveCase2PaperLeadersSymmetric(highDisutility);
  assert.ok(c2High.PA > dHigh.PA, 'Price rises when V < te1 + t/4');

  // Price increases in rho when V < te1 + t/4
  const c2HighMoreRho = solveCase2PaperLeadersSymmetric({ ...highDisutility, rho: 0.35 });
  assert.ok(c2HighMoreRho.PA > c2High.PA);
  assert.ok(c2HighMoreRho.Pe > c2High.Pe);

  const lowDisutility = { ...BASELINE_PARAMS, te1: 14 }; // 14 + 8.75 = 22.75 < 26
  assert.ok(lowDisutility.V > getProposition1Threshold(lowDisutility));
  const c2Low = solveCase2PaperLeadersSymmetric(lowDisutility);
  assert.ok(c2Low.PA < dHigh.PA, 'Price falls when V > te1 + t/4');

  // Price decreases in rho when V > te1 + t/4
  const c2LowMoreRho = solveCase2PaperLeadersSymmetric({ ...lowDisutility, rho: 0.35 });
  assert.ok(c2LowMoreRho.PA < c2Low.PA);
  assert.ok(c2LowMoreRho.Pe < c2Low.Pe);
});

test('Proposition 3: In Case 3 (symmetric), PA is independent of te1 and total share of A increases as te1 decreases', () => {
  const rHigh = solveCase3OnlineOwnsE({ ...BASELINE_PARAMS, te1: 21 });
  const rLow = solveCase3OnlineOwnsE({ ...BASELINE_PARAMS, te1: 16 });
  assertClose(rHigh.PA, rLow.PA, 1e-9, 'PA3 independent of te1');
  assert.ok(rLow.SA + rLow.Se > rHigh.SA + rHigh.Se, 'Total A share rises as te1 falls');
});

test('Section 5.1: U-shaped Pe(m) reaches exact minimum at m* = sqrt(2) - 1 when k = 1', () => {
  const atStar = solveCase1IndependentLeader({ ...BASELINE_PARAMS, k: 1, m: CRITICAL_M_STAR });
  const left = solveCase1IndependentLeader({ ...BASELINE_PARAMS, k: 1, m: CRITICAL_M_STAR - 0.05 });
  const right = solveCase1IndependentLeader({ ...BASELINE_PARAMS, k: 1, m: CRITICAL_M_STAR + 0.05 });
  assert.ok(atStar.Pe < left.Pe, 'Pe decreases approaching m* from left');
  assert.ok(atStar.Pe < right.Pe, 'Pe increases moving past m* to right');
  assert.ok(atStar.PA < left.PA && atStar.PA < right.PA, 'PA is also U-shaped with minimum at m*');
});

test('Symmetry & optimality checks for Lemma 5 (A owns E) and Lemma 6 (B owns E)', () => {
  // At k=1, m=1, Case 3 and Case 4 must be mirror symmetric
  const c3 = solveCase3OnlineOwnsE({ ...BASELINE_PARAMS, k: 1, m: 1 });
  const c4 = solveCase4OfflineOwnsE({ ...BASELINE_PARAMS, k: 1, m: 1 });
  assertClose(c3.Pe, c4.Pe, 1e-9, 'Pe3 == Pe4 at symmetry');
  assertClose(c3.PA, c4.PB, 1e-9, 'PA3 == PB4 at symmetry');
  assertClose(c3.PB, c4.PA, 1e-9, 'PB3 == PA4 at symmetry');
  assertClose(c3.totalReadership, c4.totalReadership, 1e-9, 'TR_AE == TR_BE at symmetry');

  // Verify Lemma 6 is an exact Stackelberg maximum for B under asymmetry (k=0.92, m=0.4)
  const asym = { ...BASELINE_PARAMS, k: 0.92, m: 0.4 };
  const eq4 = solveCase4OfflineOwnsE(asym);
  const bProfitAtEq = eq4.piB + eq4.piE;
  for (const dPe of [-0.05, 0.05]) {
    for (const dPB of [-0.05, 0.05]) {
      const testPe = eq4.Pe + dPe;
      const testPB = eq4.PB + dPB;
      // A best-responds to testPe
      const bestPA = 0.5 * (asym.c + asym.rho * asym.te1 + asym.V * (1 - asym.rho) + asym.rho * testPe);
      const res = evaluateDemandFromPrices(asym, bestPA, testPB, testPe);
      assert.ok(res.piB + res.piE < bProfitAtEq, 'Lemma 6 maximizes B total profit');
    }
  }
});

test('Figure 6 & Section 5.3: Total Readership hierarchy TR_IE > TR_BE > TR_AE, and TR_BE == TR_IE at m=0', () => {
  for (const m of [0.1, 0.3, 0.6, 0.9]) {
    const cmp = compareOwnershipRegimes({ ...BASELINE_PARAMS, k: 1, m });
    assert.ok(cmp.independent.totalReadership > cmp.offlineOwnsE.totalReadership, `TR_IE > TR_BE at m=${m}`);
    assert.ok(cmp.offlineOwnsE.totalReadership > cmp.onlineOwnsE.totalReadership, `TR_BE > TR_AE at m=${m}`);
    assert.ok(cmp.onlineOwnsE.totalReadership < cmp.duopoly.totalReadership, `TR_AE < TR_D at m=${m}`);
    assert.ok(cmp.independent.totalReadership > cmp.duopoly.totalReadership, `TR_IE > TR_D at m=${m}`);
  }

  // At m = 0 (perfect e-book asymmetry), TR_BE equals TR_IE
  const atZero = compareOwnershipRegimes({ ...BASELINE_PARAMS, k: 1, m: 0 });
  assertClose(atZero.offlineOwnsE.Pe, atZero.independent.Pe, 1e-9, 'Pe_BE == Pe_IE at m=0');
  assertClose(
    atZero.offlineOwnsE.totalReadership,
    atZero.independent.totalReadership,
    1e-9,
    'TR_BE == TR_IE at m=0'
  );
  assert.ok(isMarketUncovered(BASELINE_PARAMS));
});
