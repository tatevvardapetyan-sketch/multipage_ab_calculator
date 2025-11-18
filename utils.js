// utils.js
function computeLift() {
  const aV = toNum(aVisitors.value);
  const aC = toNum(aConversions.value);
  const bV = toNum(bVisitors.value);
  const bC = toNum(bConversions.value);

  if ([aV, aC, bV, bC].some(n => !Number.isFinite(n) || n < 0)) {
    alert('Please enter valid non-negative numbers in all four fields.');
    return;
  }
  if (aV === 0 || bV === 0) {
    alert('Visitors for both A and B must be greater than zero.');
    return;
  }
  if (aC > aV || bC > bV) {
    alert('Conversions cannot exceed visitors.');
    return;
  }

  const pA = aC / aV;
  const pB = bC / bV;
  const diff = pB - pA;

  aRateEl.textContent = pct(pA);
  bRateEl.textContent = pct(pB);
  absLiftEl.textContent = (diff >= 0 ? '+' : '') + pct(diff);
  relLiftEl.textContent = (pA === 0 ? '—' : ((diff >= 0 ? '+' : '') + (diff / pA * 100).toFixed(2) + '%'));

  // ==== Significance (unpooled SE) ====
  const seA = Math.sqrt(pA * (1 - pA) / aV);
  const seB = Math.sqrt(pB * (1 - pB) / bV);
  const seDiff = Math.sqrt(seA*seA + seB*seB);
  const z = seDiff === 0 ? 0 : (diff / seDiff);

  const alpha = Number(alphaSel?.value ?? 0.05);
  const hypo = hypothesisSel?.value ?? 'two';
  let p;
  if (hypo === 'one') {
    p = 1 - cdfStandardNormal(z);                 // H1: pB > pA
  } else {
    p = 2 * (1 - cdfStandardNormal(Math.abs(z))); // two-sided
  }

  zScoreEl.textContent = z.toFixed(3);
  pValueEl.textContent = p.toFixed(4);
  sigResultEl.textContent = (p < alpha)
  ? `Significant at ${(1 - alpha) * 100}%`
  : `Not significant at ${(1 - alpha) * 100}%`;
  
  // ==== SRM check for 50/50 ====
  const nTot = aV + bV;
  if (nTot > 0) {
    const zSrm = (Math.abs(aV - nTot/2) - 0.5) / Math.sqrt(nTot * 0.25);
    const pSrm = 2 * (1 - cdfStandardNormal(Math.abs(zSrm)));
    if (pSrm < 0.01) {
      srmCard.hidden = false;
      srmPEl.textContent = pSrm.toFixed(4);
    } else {
      srmCard.hidden = true;
    }
  } else {
    srmCard.hidden = true;
  }

  liftResults.hidden = false;
}
// Numeric helpers
export function toNum(value) {
  if (typeof value !== "string") return Number(value) || 0;
  return Number(value.replace(/,/g, "")) || 0;
}

export function pct(value) {
  if (!isFinite(value)) return "—";
  return (value * 100).toFixed(2) + "%";
}

// Stats helpers (paste your existing cdfStandardNormal, inverseCDF, etc.)

export function cdfStandardNormal(z) {
  // <-- paste your existing implementation here
}

export function inverseCdfStandardNormal(p) {
  // <-- if you have one; or where you compute zAlpha / zBeta
}

// CSV helpers (your CSV export/import logic can move here as well)
// make helpers available to other scripts
window.toNum = toNum;
window.pct = pct;
