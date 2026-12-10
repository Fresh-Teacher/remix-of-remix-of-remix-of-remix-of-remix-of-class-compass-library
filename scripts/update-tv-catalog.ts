import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { buildTvSnapshot, type TvDirectoryChannel, type TvDirectoryStream, type TvDirectoryLogo, type TvDirectoryFeed } from './tv-catalog';

const dir = resolve(tmpdir(), 'tv-catalog');
await mkdir(dir, { recursive: true });
async function read<T>(name: string): Promise<T> {
  const path = resolve(dir, `${name}.json`);
  if (!process.argv.includes('--cached')) {
    const response = await fetch(`https://iptv-org.github.io/api/${name}.json`);
    if (!response.ok) throw new Error(`${name}: ${response.status}`);
    await writeFile(path, await response.text());
  }
  return JSON.parse(await readFile(path, 'utf8')) as T;
}
const [channels, streams, countries, categories, logos, feeds, languages] = await Promise.all([
  read<TvDirectoryChannel[]>('channels'), read<TvDirectoryStream[]>('streams'), read<{ code: string; name: string }[]>('countries'),
  read<{ id: string; name: string }[]>('categories'), read<TvDirectoryLogo[]>('logos'), read<TvDirectoryFeed[]>('feeds'), read<{ code: string; name: string }[]>('languages'),
]);
// Read the curated source without importing the runtime module (which includes the generated snapshot).
const source = await readFile('src/lib/freshflix/live-tv.ts', 'utf8');
const presets = [...source.matchAll(/streamUrl: '(https:[^']+)'/g)].map(match => ({ streamUrl: match[1] ?? '' }));
const { rows, excluded } = buildTvSnapshot(channels, streams, countries, logos, feeds, languages, presets);
if (rows.length < 5000 || countries.length < 200) throw new Error('Incomplete TV directory; keeping the previous snapshot.');
const payload = JSON.stringify(rows);
const path = resolve(dir, 'international-tv.json');
await writeFile(path, payload);
const pointer = execFileSync('lovable-assets', ['create', '--file', path, '--filename', 'international-tv.json'], { encoding: 'utf8' });
const asset = JSON.parse(pointer) as { asset_id: string };
await mkdir(resolve(tmpdir(), 'fresh-radio-assets'), { recursive: true });
await writeFile(resolve(tmpdir(), 'fresh-radio-assets', `${asset.asset_id}.json`), payload);
await writeFile('src/lib/freshflix/international-tv.json.asset.json', pointer);
await writeFile('src/lib/freshflix/tv-catalog-info.json', JSON.stringify({ countries, categories, metadata: { source: 'IPTV-org', snapshotDate: new Date().toISOString(), directoryStreams: streams.length, internationalStreams: rows.length, presetChannels: presets.length, countriesWithStreams: new Set(['UG', ...rows.map(row => row[5])]).size, excluded } }));
console.log(JSON.stringify({ channels: rows.length + presets.length, countries: new Set(['UG', ...rows.map(row => row[5])]).size, bytes: payload.length, excluded }));