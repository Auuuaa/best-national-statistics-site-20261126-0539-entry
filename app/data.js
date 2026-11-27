// StatAtlas data: national statistics for fourteen countries.
// Figures are rounded values from the World Bank World Development
// Indicators (2023, unless a different year is noted) and the United
// Nations. Population and GDP series cover 2015-2023. Values shown on
// the site always carry their source and year beside them.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023];

export const INDICATORS = [
  {
    id: 'population',
    label: 'Population',
    short: 'Population',
    unit: 'million people',
    source: 'World Bank, World Development Indicators 2023',
    year: 2023,
    format: 'millions',
    blurb:
      'Total population at mid-year, counting all residents regardless of legal status or citizenship.',
  },
  {
    id: 'gdp',
    label: 'Gross domestic product',
    short: 'GDP',
    unit: 'US$ trillion',
    source: 'World Bank, World Development Indicators 2023',
    year: 2023,
    format: 'trillions',
    blurb:
      'The value of all final goods and services produced in a country in a year, in current US dollars.',
  },
  {
    id: 'gdpPerCapita',
    label: 'GDP per capita',
    short: 'GDP per capita',
    unit: 'US$',
    source: 'World Bank, World Development Indicators 2023',
    year: 2023,
    format: 'dollars',
    blurb:
      'Gross domestic product divided by mid-year population: a rough gauge of average economic output per person.',
  },
  {
    id: 'life',
    label: 'Life expectancy at birth',
    short: 'Life expectancy',
    unit: 'years',
    source: 'World Bank, World Development Indicators 2023',
    year: 2023,
    format: 'years',
    blurb:
      'How long a newborn would live on average if mortality patterns at birth stayed the same.',
  },
  {
    id: 'unemployment',
    label: 'Unemployment rate',
    short: 'Unemployment',
    unit: '% of labour force',
    source: 'ILO modelled estimates, World Bank 2023',
    year: 2023,
    format: 'percent',
    blurb:
      'Share of the labour force without work but available for and seeking employment (ILO modelled estimate).',
  },
  {
    id: 'internet',
    label: 'People using the internet',
    short: 'Internet users',
    unit: '% of population',
    source: 'World Bank, World Development Indicators 2023',
    year: 2023,
    format: 'percent',
    blurb:
      'Share of the population that used the internet in the last three months, from any device.',
  },
  {
    id: 'co2',
    label: 'CO2 emissions per capita',
    short: 'CO2 per capita',
    unit: 'tonnes per person',
    source: 'World Bank, World Development Indicators 2021',
    year: 2021,
    format: 'tonnes',
    blurb:
      'Carbon dioxide emissions from burning fossil fuels and making cement, per person.',
  },
];

// One record per country. `pop` is population in millions, `gdp` is GDP in
// US$ trillion, both as 2015-2023 series. `latest` holds the 2023 values of
// the indicators that have no full series here.
export const COUNTRIES = [
  {
    code: 'ind',
    name: 'India',
    region: 'South Asia',
    capital: 'New Delhi',
    currency: 'Indian rupee (INR)',
    areaKm2: 3287263,
    pop: [1322.9, 1338.6, 1353.2, 1367.2, 1380.5, 1393.4, 1406.6, 1417.2, 1428.6],
    gdp: [2.10, 2.29, 2.65, 2.70, 2.83, 2.67, 3.15, 3.35, 3.57],
    latest: { gdpPerCapita: 2500, life: 67.7, unemployment: 4.2, internet: 55.3, co2: 1.9 },
    note: 'The world’s most populous country since 2023, and its fastest-growing large economy.',
  },
  {
    code: 'chn',
    name: 'China',
    region: 'East Asia',
    capital: 'Beijing',
    currency: 'Renminbi (CNY)',
    areaKm2: 9596961,
    pop: [1379.9, 1387.8, 1395.4, 1402.6, 1408.0, 1411.1, 1412.3, 1411.8, 1410.7],
    gdp: [11.06, 11.23, 12.31, 13.89, 14.28, 14.69, 17.82, 17.88, 17.79],
    latest: { gdpPerCapita: 12614, life: 78.2, unemployment: 4.7, internet: 77.5, co2: 8.0 },
    note: 'Population peaked in 2021 and has eased since; the second-largest economy in the world.',
  },
  {
    code: 'usa',
    name: 'United States',
    region: 'North America',
    capital: 'Washington, D.C.',
    currency: 'US dollar (USD)',
    areaKm2: 9833517,
    pop: [320.7, 323.1, 325.1, 327.2, 329.3, 331.5, 332.2, 333.3, 334.9],
    gdp: [18.24, 18.71, 19.48, 20.53, 21.44, 21.06, 23.32, 25.74, 27.72],
    latest: { gdpPerCapita: 82769, life: 78.4, unemployment: 3.6, internet: 92.0, co2: 14.3 },
    note: 'The world’s largest economy, with the highest GDP per capita of the fourteen countries here.',
  },
  {
    code: 'idn',
    name: 'Indonesia',
    region: 'Southeast Asia',
    capital: 'Jakarta',
    currency: 'Indonesian rupiah (IDR)',
    areaKm2: 1904569,
    pop: [259.1, 261.6, 264.1, 266.9, 269.6, 271.9, 273.8, 275.8, 277.5],
    gdp: [0.86, 0.93, 1.02, 1.04, 1.12, 1.06, 1.19, 1.32, 1.37],
    latest: { gdpPerCapita: 4919, life: 71.3, unemployment: 3.6, internet: 69.2, co2: 2.4 },
    note: 'The largest economy in Southeast Asia, spread across more than 17,000 islands.',
  },
  {
    code: 'bra',
    name: 'Brazil',
    region: 'South America',
    capital: 'Brasília',
    currency: 'Brazilian real (BRL)',
    areaKm2: 8514877,
    pop: [203.5, 205.2, 206.8, 208.5, 210.1, 211.8, 213.3, 214.8, 216.4],
    gdp: [1.80, 1.80, 2.06, 1.92, 1.88, 1.45, 1.65, 1.92, 2.17],
    latest: { gdpPerCapita: 10043, life: 75.9, unemployment: 8.0, internet: 84.4, co2: 2.3 },
    note: 'South America’s largest country and economy, home to most of the Amazon rainforest.',
  },
  {
    code: 'nga',
    name: 'Nigeria',
    region: 'West Africa',
    capital: 'Abuja',
    currency: 'Nigerian naira (NGN)',
    areaKm2: 923768,
    pop: [183.5, 187.7, 192.1, 196.6, 201.1, 206.1, 211.4, 217.5, 223.8],
    gdp: [0.49, 0.40, 0.38, 0.40, 0.45, 0.43, 0.44, 0.47, 0.36],
    latest: { gdpPerCapita: 1637, life: 52.7, unemployment: 5.4, internet: 45.2, co2: 0.6 },
    note: 'Africa’s most populous country, adding roughly four million people every year.',
  },
  {
    code: 'jpn',
    name: 'Japan',
    region: 'East Asia',
    capital: 'Tokyo',
    currency: 'Japanese yen (JPY)',
    areaKm2: 377975,
    pop: [127.1, 126.9, 126.7, 126.5, 126.3, 126.1, 125.7, 125.1, 124.6],
    gdp: [4.39, 4.95, 4.93, 5.04, 5.12, 5.04, 5.04, 4.26, 4.21],
    latest: { gdpPerCapita: 33806, life: 84.0, unemployment: 2.6, internet: 93.6, co2: 8.6 },
    note: 'The longest-lived population on earth, and the only country here whose population is shrinking.',
  },
  {
    code: 'mex',
    name: 'Mexico',
    region: 'North America',
    capital: 'Mexico City',
    currency: 'Mexican peso (MXN)',
    areaKm2: 1964375,
    pop: [120.1, 121.4, 122.6, 123.9, 125.1, 126.4, 127.5, 128.5, 129.7],
    gdp: [1.17, 1.08, 1.16, 1.22, 1.27, 1.10, 1.32, 1.46, 1.79],
    latest: { gdpPerCapita: 13926, life: 75.4, unemployment: 2.8, internet: 83.5, co2: 3.4 },
    note: 'The world’s largest Spanish-speaking country, and the United States’ biggest trading partner.',
  },
  {
    code: 'deu',
    name: 'Germany',
    region: 'Western Europe',
    capital: 'Berlin',
    currency: 'Euro (EUR)',
    areaKm2: 357588,
    pop: [81.2, 82.3, 82.7, 83.0, 83.2, 83.2, 83.2, 84.1, 84.7],
    gdp: [3.36, 3.47, 3.68, 3.98, 3.89, 3.85, 4.27, 4.09, 4.46],
    latest: { gdpPerCapita: 52824, life: 80.9, unemployment: 3.0, internet: 92.9, co2: 7.8 },
    note: 'Europe’s largest economy, built on manufacturing and exports.',
  },
  {
    code: 'gbr',
    name: 'United Kingdom',
    region: 'Northern Europe',
    capital: 'London',
    currency: 'Pound sterling (GBP)',
    areaKm2: 242495,
    pop: [65.1, 65.6, 66.1, 66.5, 66.8, 67.1, 67.3, 67.7, 67.7],
    gdp: [2.93, 2.67, 2.64, 2.87, 2.83, 2.70, 3.12, 3.09, 3.34],
    latest: { gdpPerCapita: 49463, life: 81.3, unemployment: 4.0, internet: 97.8, co2: 5.0 },
    note: 'Four nations in one state, with the highest internet use of the fourteen countries here.',
  },
  {
    code: 'fra',
    name: 'France',
    region: 'Western Europe',
    capital: 'Paris',
    currency: 'Euro (EUR)',
    areaKm2: 551695,
    pop: [66.6, 66.9, 67.1, 67.4, 67.6, 67.8, 68.0, 68.1, 68.2],
    gdp: [2.44, 2.47, 2.59, 2.79, 2.73, 2.64, 2.96, 2.78, 3.03],
    latest: { gdpPerCapita: 44461, life: 83.4, unemployment: 7.3, internet: 94.2, co2: 4.4 },
    note: 'Europe’s most-visited country, and its second-largest economy.',
  },
  {
    code: 'can',
    name: 'Canada',
    region: 'North America',
    capital: 'Ottawa',
    currency: 'Canadian dollar (CAD)',
    areaKm2: 9984670,
    pop: [35.7, 36.1, 36.5, 37.0, 37.6, 38.0, 38.2, 38.9, 39.6],
    gdp: [1.56, 1.53, 1.65, 1.72, 1.74, 1.65, 2.00, 2.14, 2.14],
    latest: { gdpPerCapita: 55525, life: 81.6, unemployment: 5.4, internet: 93.9, co2: 14.2 },
    note: 'The world’s second-largest country by land, with fewer people than California.',
  },
  {
    code: 'aus',
    name: 'Australia',
    region: 'Oceania',
    capital: 'Canberra',
    currency: 'Australian dollar (AUD)',
    areaKm2: 7692024,
    pop: [23.8, 24.2, 24.6, 25.0, 25.4, 25.7, 25.9, 26.1, 26.5],
    gdp: [1.35, 1.21, 1.33, 1.43, 1.40, 1.33, 1.56, 1.69, 1.72],
    latest: { gdpPerCapita: 64712, life: 83.3, unemployment: 3.7, internet: 94.6, co2: 15.2 },
    note: 'A continent and a country at once, with the highest CO2 emissions per person here.',
  },
  {
    code: 'kor',
    name: 'South Korea',
    region: 'East Asia',
    capital: 'Seoul',
    currency: 'South Korean won (KRW)',
    areaKm2: 100210,
    pop: [51.0, 51.2, 51.4, 51.6, 51.7, 51.8, 51.7, 51.7, 51.7],
    gdp: [1.47, 1.50, 1.62, 1.73, 1.65, 1.64, 1.81, 1.67, 1.71],
    latest: { gdpPerCapita: 33121, life: 83.5, unemployment: 2.6, internet: 98.0, co2: 11.4 },
    note: 'One of the most connected countries on earth, and the world’s lowest birth rate.',
  },
];

// Look an indicator up by its id; returns undefined for unknown ids.
export function indicatorById(id) {
  return INDICATORS.find((i) => i.id === id);
}

// Look a country up by its short code; returns undefined for unknown codes.
export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code);
}

// The latest value of an indicator for one country.
export function indicatorValue(country, indicatorId) {
  if (indicatorId === 'population') return country.pop[country.pop.length - 1];
  if (indicatorId === 'gdp') return country.gdp[country.gdp.length - 1];
  return country.latest[indicatorId];
}

// Countries ranked best-first for one indicator (largest value first).
export function rankedBy(indicatorId) {
  return [...COUNTRIES].sort(
    (a, b) => indicatorValue(b, indicatorId) - indicatorValue(a, indicatorId),
  );
}

// Sums used for the home page's world totals.
export function worldTotals() {
  const population = COUNTRIES.reduce((sum, c) => sum + c.pop[c.pop.length - 1], 0);
  const gdp = COUNTRIES.reduce((sum, c) => sum + c.gdp[c.gdp.length - 1], 0);
  return { population, gdp, countries: COUNTRIES.length };
}
