// StatAtlas charts: small SVG charts drawn by hand, with no library.
// Every chart is plain inline SVG, so it renders with no network request
// and scales cleanly from a phone to a desktop.

const BAR_COLOUR = '#0f766e';
const BAR_HIGHLIGHT = '#d97706';
const LINE_COLOUR = '#0f766e';
const GRID_COLOUR = '#d7dee3';
const TEXT_COLOUR = '#334155';

// Escape text that goes into an SVG label.
function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

// A horizontal bar chart. `rows` is [{ label, value, text, href, highlight }].
// Bars scale to the largest value; each row is a link when href is given.
export function barChart(rows, options = {}) {
  const width = options.width ?? 760;
  const rowHeight = 34;
  const labelWidth = options.labelWidth ?? 150;
  const valueWidth = 90;
  const height = rows.length * rowHeight + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const plotWidth = width - labelWidth - valueWidth;
  const body = rows
    .map((row, i) => {
      const y = 8 + i * rowHeight;
      const barWidth = Math.max(2, (row.value / max) * plotWidth);
      const colour = row.highlight ? BAR_HIGHLIGHT : BAR_COLOUR;
      const label = `<text x="${labelWidth - 10}" y="${y + 19}" text-anchor="end" font-size="13" fill="${TEXT_COLOUR}">${esc(row.label)}</text>`;
      const bar = `<rect x="${labelWidth}" y="${y + 4}" width="${barWidth}" height="20" rx="3" fill="${colour}"/>`;
      const value = `<text x="${labelWidth + barWidth + 8}" y="${y + 19}" font-size="13" font-weight="600" fill="#0f172a">${esc(row.text)}</text>`;
      const inner = label + bar + value;
      if (row.href) {
        return `<a href="${esc(row.href)}">${inner}<rect x="0" y="${y}" width="${width}" height="${rowHeight}" fill="transparent"/></a>`;
      }
      return inner;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Bar chart">${body}</svg>`;
}

// A line chart over the years 2015-2023. `series` is [{ label, values, colour }].
// One series is the usual case; several series draw together for comparisons.
export function lineChart(series, options = {}) {
  const width = options.width ?? 760;
  const height = options.height ?? 300;
  const padLeft = 58;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 34;
  const years = options.years ?? [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023];
  const all = series.flatMap((s) => s.values);
  let min = Math.min(...all);
  let max = Math.max(...all);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  min -= span * 0.08;
  max += span * 0.08;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const xFor = (i) => padLeft + (i / (years.length - 1)) * plotWidth;
  const yFor = (v) => padTop + (1 - (v - min) / (max - min)) * plotHeight;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = min + (max - min) * f;
    const y = yFor(v);
    const label = options.formatTick ? options.formatTick(v) : v.toFixed(1);
    return `<line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="${GRID_COLOUR}" stroke-width="1"/><text x="${padLeft - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${TEXT_COLOUR}">${esc(label)}</text>`;
  });

  // Show every other year so labels never collide on a phone screen.
  const yearLabels = years
    .map((year, i) => ({ year, i }))
    .filter(({ i }) => i % 2 === 0)
    .map(({ year, i }) => `<text x="${xFor(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${TEXT_COLOUR}">${year}</text>`)
    .join('');

  const lines = series
    .map((s) => {
      const points = s.values.map((v, i) => `${xFor(i).toFixed(1)},${yFor(v).toFixed(1)}`).join(' ');
      const dots = s.values
        .map((v, i) => `<circle cx="${xFor(i)}" cy="${yFor(v)}" r="3.5" fill="${s.colour}"><title>${s.label} ${years[i]}: ${s.values[i]}</title></circle>`)
        .join('');
      return `<polyline points="${points}" fill="none" stroke="${s.colour}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}`;
    })
    .join('');

  const legend =
    series.length > 1
      ? `<g font-size="12" fill="${TEXT_COLOUR}">${series
          .map((s, i) => {
            const x = padLeft + i * 170;
            return `<rect x="${x}" y="2" width="14" height="4" fill="${s.colour}"/><text x="${x + 20}" y="7">${esc(s.label)}</text>`;
          })
          .join('')}</g>`
      : '';

  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Line chart">${legend}${gridLines.join('')}${yearLabels}${lines}</svg>`;
}

export const CHART_COLOURS = ['#0f766e', '#d97706', '#2563eb', '#b45309', '#7c3aed'];
export { LINE_COLOUR };
