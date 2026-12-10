// Run with bun scripts/update-radio-catalog.ts. Directory requests happen only here, never in the app.
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { buildRadioSnapshot, type DirectoryStation } from './radio-catalog';

const mirrors = ['de1', 'de2', 'fi1'];
async function directoryJson(path: string): Promise<unknown> {
  for (let attempt = 0; attempt < 6; attempt++) {
    const mirror = mirrors[attempt % mirrors.length];
    try {
      const response = await fetch(`https://${mirror}.api.radio-browser.info/json/${path}`, {
        headers: { 'User-Agent': 'FreshRadioStaticCatalog/1.0' }, signal: AbortSignal.timeout(60000),
      });
      if (!response.ok) throw new Error(`Directory returned ${response.status}`);
      return await response.json();
    } catch (error) {
      console.warn(`Directory attempt ${attempt + 1} failed: ${String(error)}`);
    }
  }
  throw new Error('Could not download the complete directory; existing catalog left unchanged.');
}

const stats = await directoryJson('stats') as { stations: number };
const records: DirectoryStation[] = [];
for (let offset = 0; ; offset += 10000) {
  const page = await directoryJson(`stations/search?limit=10000&offset=${offset}&order=name&reverse=false&hidebroken=false`) as DirectoryStation[];
  if (!Array.isArray(page)) throw new Error('Invalid directory page');
  records.push(...page);
  console.log(`Downloaded ${records.length} directory records`);
  if (page.length < 10000) break;
}
if (records.length < stats.stations * 0.99) throw new Error('Incomplete snapshot; existing catalog left unchanged.');
await writeFile('/tmp/fresh-radio-directory.json', JSON.stringify(records));
const base = new URL('../src/lib/music/', import.meta.url);
const countries = JSON.parse(await readFile(new URL('radio-countries.json', base), 'utf8')) as { code: string }[];
const presets = JSON.parse(await readFile(new URL('live-stations-catalog.json', base), 'utf8')) as string[][];
const { rows, excluded } = buildRadioSnapshot(records, countries, presets);
const codes = new Set(['UG', ...rows.map(row => row[2])]);
const metadata = {
  source: 'Radio Browser', sourceUrl: 'https://www.radio-browser.info/', snapshotDate: new Date().toISOString().slice(0, 10),
  selection: 'All last-check-successful HTTPS streams with a recognized country, without a country quota; duplicate streams removed within each country and all existing Uganda presets preserved. Directory health checks are not a guarantee of browser playback.',
  directoryRecords: records.length, internationalStations: rows.length, ugandaStations: presets.length,
  totalStations: rows.length + presets.length, countriesWithStations: codes.size, countryCategories: countries.length,
  perCountryLimit: null, excluded,
};
await writeFile('/tmp/fresh-radio-catalog.json', JSON.stringify(rows));
const pointer = execFileSync('lovable-assets', ['create', '--file', '/tmp/fresh-radio-catalog.json', '--filename', 'international-stations-catalog.json', '--content-type', 'application/json'], { encoding: 'utf8' });
JSON.parse(pointer);
await writeFile(new URL('international-stations-catalog.json.asset.json', base), pointer);
await writeFile(new URL('radio-catalog-metadata.json', base), `${JSON.stringify(metadata, null, 2)}\n`);
console.log(JSON.stringify(metadata, null, 2));