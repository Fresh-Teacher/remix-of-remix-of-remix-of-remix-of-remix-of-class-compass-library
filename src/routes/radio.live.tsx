import { createFileRoute } from '@tanstack/react-router';
import { Globe, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { FilterSelect } from '@/components/shared/FilterSelect';
import { StationCards } from '@/components/music/LiveStations';
import { countryStationCounts, filterStations, liveStations, radioCatalogMetadata, radioCountries, stationGenres, stationRegions } from '@/lib/music/live-stations';

const PAGE = 24;

export const Route = createFileRoute('/radio/live')({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { q?: string; region?: string; genre?: string; country?: string } => ({
    ...(typeof search['q'] === 'string' && search['q'] ? { q: search['q'] } : {}),
    ...(typeof search['region'] === 'string' && search['region'] ? { region: search['region'] } : {}),
    ...(typeof search['genre'] === 'string' && search['genre'] ? { genre: search['genre'] } : {}),
    ...(typeof search['country'] === 'string' && radioCountries.some(country => country.name === search['country']) ? { country: search['country'] } : {}),
  }),
  head: () => ({ meta: [
    { title: 'Worldwide Live Radio Stations | Fresh Radio' },
    { name: 'description', content: `Explore ${liveStations.length.toLocaleString('en')} live radio stations across ${radioCatalogMetadata.countriesWithStations} countries and territories, including Uganda’s favorites.` },
    { property: 'og:title', content: 'Worldwide Live Radio Stations | Fresh Radio' },
    { property: 'og:description', content: 'Listen to international radio by country, station name, language and genre, alongside your favorite Ugandan stations.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: LiveRadioPage,
});

function LiveRadioPage() {
  const { q = '', region = '', genre = '', country = '' } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [limit, setLimit] = useState(PAGE);
  const set = (patch: { q?: string; region?: string; genre?: string; country?: string }) => {
    setLimit(PAGE);
    const next = { q, region, genre, country, ...patch };
    void navigate({ to: '.', replace: true, search: { ...(next.q ? { q: next.q } : {}), ...(next.region ? { region: next.region } : {}), ...(next.genre ? { genre: next.genre } : {}), ...(next.country ? { country: next.country } : {}) } });
  };
  const stations = useMemo(() => filterStations(q, region, genre, country), [q, region, genre, country]);
  return <div className="live-radio-page">
    <header className="home-intro live-radio-intro"><div><p className="home-eyebrow"><Globe className="size-4" />Fresh Radio · Worldwide</p><h1>Live radios</h1></div><span className="text-sm text-muted-foreground">{stations.length.toLocaleString('en')} of {liveStations.length.toLocaleString('en')} stations<br />{radioCatalogMetadata.countriesWithStations} countries & territories</span></header>
    <div className="live-radio-search"><Search className="size-4" aria-hidden="true" /><input aria-label="Search radio stations" placeholder="Search stations, countries or languages" value={q} onChange={event => set({ q: event.target.value })} type="search" /></div>
    <div className="filter-select-row">
      <FilterSelect label="Country" allLabel="All countries" options={radioCountries.map(c => c.name)} value={country} onPick={v => set({ country: v, region: '' })} />
      {country === 'Uganda' && <FilterSelect label="Region" allLabel="All regions" options={stationRegions} value={region} onPick={v => set({ region: v })} />}
      <FilterSelect label="Genre" allLabel="All genres" options={stationGenres} value={genre} onPick={v => set({ genre: v })} />
    </div>
    <div className="live-radio-chips mt-4" aria-label="Popular countries">
      {['', 'Uganda', 'Kenya', 'Tanzania', 'Nigeria', 'South Africa', 'United Kingdom', 'United States', 'India'].map(name => <Button key={name || 'all'} variant="outline" aria-pressed={country === name} onClick={() => set({ country: name, region: '' })}>{name || 'Worldwide'}</Button>)}
    </div>
    {country && <p className="text-sm text-muted-foreground">{country} · {countryStationCounts.get(country) ?? 0} stations</p>}
    <div className="mt-4"><StationCards stations={stations.slice(0, limit)} /></div>
    {stations.length > limit && <div className="live-radio-more"><Button variant="outline" onClick={() => setLimit(limit + PAGE)}>Show more stations ({stations.length - limit} left)</Button></div>}
    {!stations.length && <div role="status" className="py-12 text-center text-muted-foreground"><p>{country && !countryStationCounts.get(country) ? `No stations available for ${country} in this snapshot.` : 'No stations match these filters.'}</p><Button variant="ghost" className="mt-3" onClick={() => set({ q: '', country: '', region: '', genre: '' })}>Reset filters</Button></div>}
    <p className="mt-8 text-xs text-muted-foreground">Radio Browser · Catalog updated {radioCatalogMetadata.snapshotDate} · Stream availability may change.</p>
  </div>;
}
