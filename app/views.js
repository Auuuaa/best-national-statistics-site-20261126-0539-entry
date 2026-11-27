// StatAtlas views: each page of the site is a function that returns HTML
// for #app. The router in main.js calls one per hash route.

import { COUNTRIES, INDICATORS, YEARS, countryByCode, indicatorById, indicatorValue, rankedBy, worldTotals } from './data.js';
import { barChart, lineChart, CHART_COLOURS } from './charts.js';
import { formatValue, formatPlain, formatHeadcount, formatGdpBillions, changePercent, formatArea } from './format.js';

// Shared page chrome: a section heading with a short description.
function sectionHead(title, text) {
  return `<div class="section-head"><h2>${title}</h2><p>${text}</p></div>`;
}

// One key-figure card: big number, label, source and year.
function statCard(indicator, value, extra = '') {
  return `<div class="stat-card">
    <div class="stat-value">${formatValue(indicator, value)}</div>
    <div class="stat-label">${indicator.label}</div>
    <div class="stat-source">${indicator.source.split(',')[0]} · ${indicator.year}${extra}</div>
  </div>`;
}

// The site's country grid: a card per country with its headline figures.
function countryGrid(countries) {
  return `<div class="country-grid">${countries
    .map(
      (c) => `<a class="country-card" href="#/country/${c.code}">
        <span class="country-name">${c.name}</span>
        <span class="country-region">${c.region}</span>
        <span class="country-figures">
          <span><strong>${formatValue(INDICATORS[0], c.pop[c.pop.length - 1])}</strong> people</span>
          <span><strong>${formatValue(INDICATORS[1], c.gdp[c.gdp.length - 1])}</strong> GDP</span>
          <span><strong>${formatValue(INDICATORS[3], c.latest.life)}</strong> life expectancy</span>
        </span>
        <span class="country-note">${c.note}</span>
      </a>`,
    )
    .join('')}</div>`;
}

// ---- Home page -------------------------------------------------------
export function homeView() {
  const totals = worldTotals();
  const byPop = rankedBy('population').slice(0, 5);
  const byGdp = rankedBy('gdp').slice(0, 5);
  const popIndicator = INDICATORS[0];
  const gdpIndicator = INDICATORS[1];

  return `
  <section class="hero">
    <p class="eyebrow">National statistics, in plain language</p>
    <h1>How countries compare, in numbers you can trust.</h1>
    <p class="lede">StatAtlas gathers population, economy, health and climate figures for
    fourteen countries — from the World Bank and the ILO — and turns them into
    charts and tables you can actually read. Every figure carries its source and year.</p>
    <form class="search" id="home-search" action="#/indicators">
      <label for="search-box">Find a country</label>
      <input id="search-box" type="search" placeholder="Try “Japan” or “Brazil”…" autocomplete="off">
      <button type="submit">Search</button>
    </form>
    <div class="search-results" id="search-results" hidden></div>
    <div class="hero-totals">
      <div><strong>${formatPlain(Math.round(totals.population * 1_000_000))}</strong><span>people across ${totals.countries} countries</span></div>
      <div><strong>$${totals.gdp.toFixed(1)} trillion</strong><span>combined GDP, 2023</span></div>
      <div><strong>14</strong><span>country profiles</span></div>
      <div><strong>7</strong><span>indicators, all sourced</span></div>
    </div>
  </section>

  <section class="chart-pair">
    <article class="panel">
      ${sectionHead('Largest populations, 2023', 'India passed China in 2023. Together the top five hold more than half the people on earth.')}
      ${barChart(
        byPop.map((c, i) => ({
          label: c.name,
          value: c.pop[c.pop.length - 1],
          text: formatValue(popIndicator, c.pop[c.pop.length - 1]),
          href: `#/country/${c.code}`,
          highlight: i === 0,
        })),
      )}
      <p class="panel-foot">Source: World Bank, World Development Indicators 2023. <a href="#/indicators">See all countries →</a></p>
    </article>
    <article class="panel">
      ${sectionHead('Largest economies, 2023', 'The United States is still the biggest economy by a wide margin; India is now fifth.')}
      ${barChart(
        byGdp.map((c, i) => ({
          label: c.name,
          value: c.gdp[c.gdp.length - 1],
          text: formatValue(gdpIndicator, c.gdp[c.gdp.length - 1]),
          href: `#/country/${c.code}`,
          highlight: i === 0,
        })),
      )}
      <p class="panel-foot">Source: World Bank, World Development Indicators 2023. <a href="#/indicators">See all countries →</a></p>
    </article>
  </section>

  <section class="panel wide">
    ${sectionHead('At a glance: the fourteen countries', 'Population, GDP and life expectancy for every country on StatAtlas. Tap a card for the full profile.')}
    ${countryGrid(COUNTRIES)}
    <p class="panel-foot">Figures are rounded; full sources and years are on each country page. <a href="#/about">How we handle data →</a></p>
  </section>

  <section class="panel wide">
    ${sectionHead('What would you like to know?', 'Start with a question and StatAtlas points you at the numbers.')}
    <div class="question-grid">
      <a href="#/indicators?indicator=life">Which country lives longest? <span>Life expectancy, ranked →</span></a>
      <a href="#/indicators?indicator=gdpPerCapita">Where is output per person highest? <span>GDP per capita, ranked →</span></a>
      <a href="#/indicators?indicator=internet">Who is most connected? <span>Internet use, ranked →</span></a>
      <a href="#/compare">How do three countries stack up? <span>Compare side by side →</span></a>
    </div>
  </section>`;
}

// ---- Country profile ---------------------------------------------------
export function countryView(code) {
  const country = countryByCode(code);
  if (!country) {
    return `<section class="panel wide"><h1>Country not found</h1>
      <p>There is no country with the code “${code}” on StatAtlas.
      <a href="#/">Browse all fourteen countries →</a></p></section>`;
  }
  const pop = country.pop[country.pop.length - 1];
  const gdp = country.gdp[country.gdp.length - 1];
  const others = COUNTRIES.filter((c) => c.code !== code);
  const popRank = rankedBy('population').findIndex((c) => c.code === code) + 1;
  const gdpRank = rankedBy('gdp').findIndex((c) => c.code === code) + 1;

  const tableRows = INDICATORS.map((ind) => {
    const value = indicatorValue(country, ind.id);
    const rank = rankedBy(ind.id).findIndex((c) => c.code === code) + 1;
    return `<tr>
      <td>${ind.label}</td>
      <td class="num"><strong>${formatValue(ind, value)}</strong></td>
      <td class="num">${ind.unit}</td>
      <td class="num">#${rank} of ${COUNTRIES.length}</td>
      <td>${ind.year}</td>
      <td>${ind.source}</td>
    </tr>`;
  }).join('');

  return `
  <section class="country-hero">
    <p class="eyebrow"><a href="#/">Countries</a> · ${country.region}</p>
    <h1>${country.name}</h1>
    <p class="lede">${country.note}</p>
    <dl class="facts">
      <div><dt>Capital</dt><dd>${country.capital}</dd></div>
      <div><dt>Land area</dt><dd>${formatArea(country.areaKm2)}</dd></div>
      <div><dt>Currency</dt><dd>${country.currency}</dd></div>
      <div><dt>Region</dt><dd>${country.region}</dd></div>
    </dl>
  </section>

  <section class="stat-grid">
    ${statCard(INDICATORS[0], pop, ` · #${popRank} of ${COUNTRIES.length}`)}
    ${statCard(INDICATORS[1], gdp, ` · #${gdpRank} of ${COUNTRIES.length}`)}
    ${statCard(INDICATORS[2], country.latest.gdpPerCapita)}
    ${statCard(INDICATORS[3], country.latest.life)}
    ${statCard(INDICATORS[4], country.latest.unemployment)}
    ${statCard(INDICATORS[5], country.latest.internet)}
  </section>

  <section class="chart-pair">
    <article class="panel">
      ${sectionHead(`Population, 2015–2023`, `${country.name} had ${formatHeadcount(pop)} in 2023 — ${changePercent(country.pop)} since 2015.`)}
      ${lineChart([{ label: country.name, values: country.pop, colour: CHART_COLOURS[0] }], {
        formatTick: (v) => `${v.toFixed(0)}m`,
      })}
      <p class="panel-foot">Source: World Bank, World Development Indicators. Population in millions.</p>
    </article>
    <article class="panel">
      ${sectionHead(`GDP, 2015–2023`, `${country.name}’s economy was worth ${formatGdpBillions(gdp)} in 2023 — ${changePercent(country.gdp)} since 2015.`)}
      ${lineChart([{ label: country.name, values: country.gdp, colour: CHART_COLOURS[1] }], {
        formatTick: (v) => `$${v.toFixed(1)}tn`,
      })}
      <p class="panel-foot">Source: World Bank, World Development Indicators. GDP in current US$ trillion.</p>
    </article>
  </section>

  <section class="panel wide">
    ${sectionHead(`All indicators for ${country.name}`, 'Every figure StatAtlas holds for this country, with its rank among the fourteen, its year and its source.')}
    <div class="table-scroll"><table class="data-table">
      <thead><tr><th>Indicator</th><th class="num">Value</th><th>Unit</th><th class="num">Rank</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${tableRows}</tbody>
    </table></div>
    <p class="panel-foot">CO2 emissions per capita are for 2021, the latest year the World Bank publishes for all fourteen countries. All other figures are 2023.</p>
  </section>

  <section class="panel wide">
    ${sectionHead('Compare with another country', 'See how ' + country.name + ' stacks up against the rest of the atlas.')}
    <div class="compare-links">${others
      .slice(0, 6)
      .map((o) => `<a href="#/compare?a=${country.code}&b=${o.code}">${country.name} vs ${o.name} →</a>`)
      .join('')}</div>
    <p class="panel-foot"><a href="#/compare">Open the full comparison tool →</a></p>
  </section>`;
}

// ---- Indicator explorer ------------------------------------------------
export function indicatorsView(selectedId) {
  const indicator = indicatorById(selectedId) ?? INDICATORS[0];
  const ranked = rankedBy(indicator.id);
  const rows = ranked.map((c, i) => ({
    label: c.name,
    value: indicatorValue(c, indicator.id),
    text: formatValue(indicator, indicatorValue(c, indicator.id)),
    href: `#/country/${c.code}`,
    highlight: i === 0,
  }));

  const tableRows = ranked
    .map(
      (c, i) => `<tr>
        <td class="num">${i + 1}</td>
        <td><a href="#/country/${c.code}">${c.name}</a></td>
        <td class="num"><strong>${formatValue(indicator, indicatorValue(c, indicator.id))}</strong></td>
        <td>${indicator.unit}</td>
        <td>${indicator.year}</td>
      </tr>`,
    )
    .join('');

  return `
  <section class="page-head">
    <p class="eyebrow">Indicators</p>
    <h1>${indicator.label}</h1>
    <p class="lede">${indicator.blurb}</p>
    <p class="source-line">Source: ${indicator.source} · Year: ${indicator.year}</p>
  </section>

  <nav class="indicator-tabs" aria-label="Choose an indicator">
    ${INDICATORS.map(
      (ind) =>
        `<a href="#/indicators?indicator=${ind.id}" class="${ind.id === indicator.id ? 'active' : ''}">${ind.short}</a>`,
    ).join('')}
  </nav>

  <section class="panel wide">
    ${sectionHead(`Ranked: ${indicator.label} (${indicator.year})`, `All fourteen countries, largest first. The leader is highlighted.`)}
    ${barChart(rows, { labelWidth: 130 })}
    <p class="panel-foot">Source: ${indicator.source}. Tap a bar to open that country’s profile.</p>
  </section>

  <section class="panel wide">
    ${sectionHead('The full table', 'The same ranking as a table, for copying or checking.')}
    <div class="table-scroll"><table class="data-table">
      <thead><tr><th class="num">Rank</th><th>Country</th><th class="num">Value</th><th>Unit</th><th>Year</th></tr></thead>
      <tbody>${tableRows}</tbody>
    </table></div>
  </section>`;
}

// ---- Compare -------------------------------------------------------------
export function compareView(aCode, bCode, cCode) {
  const picked = [aCode, bCode, cCode].filter(Boolean).map(countryByCode).filter(Boolean);
  const defaults = ['usa', 'chn', 'ind'];
  const shown = picked.length >= 2 ? picked.slice(0, 3) : defaults.map(countryByCode);

  const options = (selected) =>
    COUNTRIES.map(
      (c) => `<option value="${c.code}" ${c.code === selected ? 'selected' : ''}>${c.name}</option>`,
    ).join('');

  const rows = INDICATORS.map((ind) => {
    const cells = shown
      .map((c) => `<td class="num"><strong>${formatValue(ind, indicatorValue(c, ind.id))}</strong></td>`)
      .join('');
    return `<tr><td>${ind.label}<br><span class="row-source">${ind.source.split(',')[0]} · ${ind.year}</span></td>${cells}</tr>`;
  }).join('');

  const popSeries = shown.map((c, i) => ({
    label: c.name,
    values: c.pop,
    colour: CHART_COLOURS[i % CHART_COLOURS.length],
  }));
  const gdpSeries = shown.map((c, i) => ({
    label: c.name,
    values: c.gdp,
    colour: CHART_COLOURS[i % CHART_COLOURS.length],
  }));

  return `
  <section class="page-head">
    <p class="eyebrow">Compare</p>
    <h1>Compare countries side by side</h1>
    <p class="lede">Pick two or three countries and see every indicator next to each other, plus their population and GDP trends since 2015.</p>
  </section>

  <form class="compare-form" id="compare-form" method="get" action="#/compare">
    <label>Country A
      <select name="a" id="compare-a">${options(shown[0].code)}</select>
    </label>
    <label>Country B
      <select name="b" id="compare-b">${options(shown[1].code)}</select>
    </label>
    <label>Country C
      <select name="c" id="compare-c"><option value="">— none —</option>${options(shown[2] ? shown[2].code : '')}</select>
    </label>
    <button type="submit">Compare</button>
  </form>

  <section class="panel wide">
    ${sectionHead('Every indicator, side by side', shown.map((c) => c.name).join(' · ') + ' — 2023 unless noted.')}
    <div class="table-scroll"><table class="data-table compare-table">
      <thead><tr><th>Indicator</th>${shown.map((c) => `<th class="num"><a href="#/country/${c.code}">${c.name}</a></th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>

  <section class="chart-pair">
    <article class="panel">
      ${sectionHead('Population, 2015–2023', 'How each country’s population moved over nine years.')}
      ${lineChart(popSeries, { years: YEARS, formatTick: (v) => `${v.toFixed(0)}m` })}
      <p class="panel-foot">Source: World Bank, World Development Indicators. Population in millions.</p>
    </article>
    <article class="panel">
      ${sectionHead('GDP, 2015–2023', 'How each economy grew — or shrank — over nine years.')}
      ${lineChart(gdpSeries, { years: YEARS, formatTick: (v) => `$${v.toFixed(1)}tn` })}
      <p class="panel-foot">Source: World Bank, World Development Indicators. GDP in current US$ trillion.</p>
    </article>
  </section>`;
}

// ---- About / sources ------------------------------------------------------
export function aboutView() {
  return `
  <section class="page-head">
    <p class="eyebrow">About StatAtlas</p>
    <h1>What StatAtlas is, and where its numbers come from</h1>
    <p class="lede">StatAtlas is an independent national statistics explorer. It is not
    affiliated with the World Bank, the ILO, the United Nations or any national
    statistics office. It gathers their published figures and presents them in
    plain language, with the source and year beside every number.</p>
  </section>

  <section class="panel wide">
    ${sectionHead('Sources', 'Every figure on this site comes from one of these.')}
    <ul class="source-list">
      <li><strong>World Bank, World Development Indicators (2023)</strong> — population, GDP, GDP per capita, life expectancy, internet use and CO2 emissions per capita (2021). The World Bank’s open database of development data, compiled from national statistics offices.</li>
      <li><strong>International Labour Organization, modelled estimates (2023)</strong> — unemployment rates, as published through the World Bank.</li>
      <li><strong>United Nations</strong> — population totals cross-checked against UN World Population Prospects.</li>
    </ul>
  </section>

  <section class="panel wide">
    ${sectionHead('How we handle the data', 'Four rules we follow so the numbers stay honest.')}
    <ol class="method-list">
      <li><strong>Rounded, not invented.</strong> Figures are rounded to a sensible precision — population to 0.1 million, GDP to 0.01 trillion — and rounding never changes a ranking.</li>
      <li><strong>One year per indicator.</strong> Comparisons always use the same year for every country, so a ranking compares like with like. CO2 is 2021 because that is the latest year published for all fourteen countries.</li>
      <li><strong>Current dollars.</strong> GDP is in current US dollars, as the World Bank publishes it, not adjusted for purchasing power. GDP per capita divides that by mid-year population.</li>
      <li><strong>Nothing hidden.</strong> The site works entirely offline: every figure lives in its own files, and no request leaves your browser. If a number looks wrong, the source beside it tells you where to check.</li>
    </ol>
  </section>

  <section class="panel wide">
    ${sectionHead('The fourteen countries', 'Chosen to cover every inhabited continent and the full range of sizes, incomes and regions.')}
    ${countryGrid(COUNTRIES)}
  </section>`;
}
