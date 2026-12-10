import galaxy from '@/assets/galaxy-fm-logo.webp.asset.json';
import simba from '@/assets/radio-simba-logo.webp.asset.json';
import crooze from '@/assets/crooze-fm-logo.webp.asset.json';
import catalog from './live-stations-catalog.json';
import internationalCatalog from 'virtual:fresh-radio-catalog';
import countries from './radio-countries.json';
import metadata from './radio-catalog-metadata.json';
import type { MusicTrack } from './types';

export const stationRegions = ['Central', 'Eastern', 'Northern', 'Western'] as const;
export const stationGenres = ['Music', 'News & Talk', 'Faith', 'Sports'] as const;

// Catalog rows: [id, title, frequency, region, genre, streamUrl, logo, website, language].
// Built from public Radio Browser listings; only HTTPS streams that answered with audio on 2026-12-08.
type Row = [string, string, string, string, string, string, string, string, string];
const localLogos: Record<string, string> = { 'galaxy-fm': galaxy.url, 'radio-simba': simba.url, 'crooze-fm': crooze.url };
const cities: Record<string, string> = { Central: 'Kampala', Eastern: 'Eastern Uganda', Northern: 'Northern Uganda', Western: 'Western Uganda' };

export const ugandaStations: MusicTrack[] = (catalog as Row[]).map(([id, title, frequency, region, genre, audioUrl, logo, website, language]) => ({
  id, title, audioUrl, artistId: 'live-radio', kind: 'radio',
  artist: `${frequency} · ${cities[region] ?? 'Uganda'}`,
  cover: localLogos[id] ?? logo,
  station: { frequency, location: `${region} Uganda`, language: language || 'Uganda', website, region, genre, country: 'Uganda', countryCode: 'UG' },
}));

export const radioCountries = countries;
export const radioCatalogMetadata = metadata;
const countryNames = new Map(countries.map(country => [country.code, country.name]));
// Snapshot rows: [id, title, countryCode, state, genre, stream, logo, website, languages, tags].
type InternationalRow = [string, string, string, string, string, string, string, string, string, string];
const internationalStations: MusicTrack[] = (internationalCatalog as InternationalRow[]).map(([id, title, countryCode, state, genre, audioUrl, cover, website, language, tags]) => {
  const country = countryNames.get(countryCode) ?? countryCode;
  const location = state ? `${state}, ${country}` : country;
  return { id, title, audioUrl, cover, artistId: 'live-radio', kind: 'radio', artist: location,
    station: { frequency: 'Online', location, language, website, genre, country, countryCode, tags } };
});
export const liveStations: MusicTrack[] = [...ugandaStations, ...internationalStations];
export const countryStationCounts = new Map(countries.map(country => [country.name, 0]));
for (const station of liveStations) {
  const country = station.station?.country;
  if (country) countryStationCounts.set(country, (countryStationCounts.get(country) ?? 0) + 1);
}

const featuredIds = ['galaxy-fm', 'radio-simba', 'crooze-fm', 'capital-fm', 'bukedde-fm', 'kfm', 'radio-maria', 'pearl-fm', 'nbs-fm', 'baba-fm', 'busoga-one-fm', 'radio-pacis'];
export const featuredStations = featuredIds.flatMap(id => liveStations.filter(s => s.id === id));

// Keep the slideshow region-balanced without changing the featured station shelf.
export const heroStations = stationRegions.flatMap(region => {
  const station = featuredStations.find(track => track.station?.region === region)
    ?? liveStations.find(track => track.station?.region === region);
  return station ? [station] : [];
});

export function filterStations(query: string, region = '', genre = '', country = '') {
  const needle = query.trim().toLowerCase();
  return liveStations.filter(s => (!region || s.station?.region === region) && (!genre || s.station?.genre === genre)
    && (!country || s.station?.country === country)
    && `${s.title} ${s.artist} ${s.station?.location} ${s.station?.language} ${s.station?.genre} ${s.station?.country} ${s.station?.tags ?? ''}`.toLowerCase().includes(needle));
}
