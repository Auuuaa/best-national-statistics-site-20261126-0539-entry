// StatAtlas router: a tiny hash router. Routes:
//   #/                          home
//   #/country/<code>            country profile
//   #/indicators?indicator=<id> indicator explorer
//   #/compare?a=<code>&b=<code>&c=<code>  comparison
//   #/about                     sources and method
// No framework, no network: every page is rendered from data.js.

import { COUNTRIES } from './data.js';
import { homeView, countryView, indicatorsView, compareView, aboutView } from './views.js';

const app = document.getElementById('app');

// Read the query part of a hash route, e.g. "#/compare?a=usa&b=chn".
function hashQuery(hash) {
  const queryIndex = hash.indexOf('?');
  if (queryIndex === -1) return new URLSearchParams();
  return new URLSearchParams(hash.slice(queryIndex + 1));
}

function render() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0];
  const query = hashQuery(hash);
  const parts = path.split('/').filter(Boolean);

  let html;
  if (parts.length === 0) {
    html = homeView();
  } else if (parts[0] === 'country' && parts[1]) {
    html = countryView(parts[1]);
  } else if (parts[0] === 'indicators') {
    html = indicatorsView(query.get('indicator') ?? 'population');
  } else if (parts[0] === 'compare') {
    html = compareView(query.get('a'), query.get('b'), query.get('c'));
  } else if (parts[0] === 'about') {
    html = aboutView();
  } else {
    html = `<section class="panel wide"><h1>Page not found</h1>
      <p>That page does not exist on StatAtlas. <a href="#/">Back to the home page →</a></p></section>`;
  }

  app.innerHTML = html;
  document.title = pageTitle(parts, query);
  window.scrollTo(0, 0);
  wirePage();
  markActiveNav(parts[0] ?? '');
}

// A readable tab title for each route, so bookmarks and history make sense.
function pageTitle(parts, query) {
  if (parts[0] === 'country' && parts[1]) {
    const country = COUNTRIES.find((c) => c.code === parts[1]);
    return country ? `${country.name} — StatAtlas` : 'Country not found — StatAtlas';
  }
  if (parts[0] === 'indicators') return 'Indicators — StatAtlas';
  if (parts[0] === 'compare') return 'Compare countries — StatAtlas';
  if (parts[0] === 'about') return 'Sources & method — StatAtlas';
  return 'StatAtlas — National Statistics Explorer';
}

// Highlight the current section in the header navigation.
function markActiveNav(section) {
  document.querySelectorAll('.main-nav a').forEach((link) => {
    const target = link.getAttribute('data-section') ?? '';
    link.classList.toggle('active', target === section);
  });
}

// Wire up the interactive bits of the page that has just rendered.
function wirePage() {
  wireSearch();
  wireCompareForm();
}

// The home page search: filter countries as you type, link to profiles.
function wireSearch() {
  const box = document.getElementById('search-box');
  const results = document.getElementById('search-results');
  const form = document.getElementById('home-search');
  if (!box || !results || !form) return;

  const showMatches = () => {
    const term = box.value.trim().toLowerCase();
    if (term.length < 2) {
      results.hidden = true;
      results.innerHTML = '';
      return;
    }
    const matches = COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.region.toLowerCase().includes(term) ||
        c.capital.toLowerCase().includes(term),
    );
    if (matches.length === 0) {
      results.hidden = false;
      results.innerHTML = `<p class="no-match">No country matches “${box.value.trim()}”. Try another name.</p>`;
      return;
    }
    results.hidden = false;
    results.innerHTML = matches
      .map(
        (c) => `<a href="#/country/${c.code}"><strong>${c.name}</strong><span>${c.region} · capital ${c.capital}</span></a>`,
      )
      .join('');
  };

  box.addEventListener('input', showMatches);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const term = box.value.trim().toLowerCase();
    const first = COUNTRIES.find(
      (c) => c.name.toLowerCase().includes(term) || c.capital.toLowerCase().includes(term),
    );
    if (first) window.location.hash = `#/country/${first.code}`;
  });
}

// The compare form: rebuild the hash from the three dropdowns.
function wireCompareForm() {
  const form = document.getElementById('compare-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const a = document.getElementById('compare-a').value;
    const b = document.getElementById('compare-b').value;
    const c = document.getElementById('compare-c').value;
    const params = new URLSearchParams({ a, b });
    if (c) params.set('c', c);
    window.location.hash = `#/compare?${params.toString()}`;
  });
}

window.addEventListener('hashchange', render);
render();
