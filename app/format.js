// StatAtlas number formatting: every figure on the site goes through
// these helpers so values read the same everywhere.

const ONE_DECIMAL = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const TWO_DECIMALS = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const WHOLE = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

// Format a value the way its indicator wants it shown.
export function formatValue(indicator, value) {
  switch (indicator.format) {
    case 'millions':
      return `${ONE_DECIMAL.format(value)}m`;
    case 'trillions':
      return `$${TWO_DECIMALS.format(value)}tn`;
    case 'dollars':
      return `$${WHOLE.format(value)}`;
    case 'years':
      return `${ONE_DECIMAL.format(value)} yrs`;
    case 'percent':
      return `${ONE_DECIMAL.format(value)}%`;
    case 'tonnes':
      return `${ONE_DECIMAL.format(value)} t`;
    default:
      return String(value);
  }
}

// A plain number with thousands separators, e.g. 1,428,600,000.
export function formatPlain(value) {
  return WHOLE.format(value);
}

// Population in millions shown as a headcount, e.g. 1,428.6m people.
export function formatHeadcount(millions) {
  return `${formatPlain(Math.round(millions * 1_000_000))} people`;
}

// GDP in trillions shown as billions, e.g. $27,720bn.
export function formatGdpBillions(trillions) {
  return `$${formatPlain(Math.round(trillions * 1000))}bn`;
}

// Percentage change between the first and last value of a series.
export function changePercent(series) {
  const first = series[0];
  const last = series[series.length - 1];
  const change = ((last - first) / first) * 100;
  const sign = change >= 0 ? '+' : '';
  return `${sign}${ONE_DECIMAL.format(change)}%`;
}

// Land area in km² with separators.
export function formatArea(km2) {
  return `${formatPlain(km2)} km²`;
}

// A rank as "#3 of 14".
export function formatRank(rank, total) {
  return `#${rank} of ${total}`;
}
