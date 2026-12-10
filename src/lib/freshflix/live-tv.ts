import internationalCatalog from 'virtual:fresh-tv-catalog';
import catalogInfo from './tv-catalog-info.json';

export const liveTvRegions = ['Central', 'Western', 'Northern'] as const;
export const liveTvCategories = [...new Set(['General', 'Entertainment', 'Faith', ...catalogInfo.categories.map(category => category.id === 'religious' ? 'Faith' : category.name)])].sort();
export const liveTvCountries = catalogInfo.countries.slice().sort((a, b) => a.name.localeCompare(b.name));
export const liveTvCatalogMetadata = catalogInfo.metadata;

export type LiveTvRegion = string;
export type LiveTvCategory = string;

export interface LiveTvChannel {
  id: string;
  name: string;
  streamUrl: string;
  logo: string;
  website: string;
  region: LiveTvRegion;
  city: string;
  language: string;
  category: LiveTvCategory;
  schedule: 'continuous' | 'scheduled';
  country: string;
  countryCode: string;
  categories: string[];
}

// Public broadcaster feeds listed by iptv-org, cross-checked against LugaFlix's
// public station directory. Check child playlists and video segments with an
// Origin header, not just a master playlist. Availability remains broadcaster-owned.
const ugandaPresets: Omit<LiveTvChannel, 'country' | 'countryCode' | 'categories'>[] = [
  { id: 'bukedde-tv-1', name: 'Bukedde TV 1', streamUrl: 'https://stream.hydeinnovations.com/bukedde1flussonic/index.m3u8', logo: 'https://i.imgur.com/HFq5QlJ.png', website: 'https://www.bukedde.co.ug/', region: 'Central', city: 'Kampala', language: 'Luganda', category: 'General', schedule: 'continuous' },
  { id: 'bukedde-tv-2', name: 'Bukedde TV 2', streamUrl: 'https://stream.hydeinnovations.com/bukedde2flussonic/index.m3u8', logo: 'https://i.imgur.com/ukwPZeY.png', website: 'https://www.bukedde.co.ug/', region: 'Central', city: 'Kampala', language: 'Luganda', category: 'General', schedule: 'scheduled' },
  { id: 'tv-west', name: 'TV West', streamUrl: 'https://stream.hydeinnovations.com/tvwest-flussonic/index.m3u8', logo: 'https://i.imgur.com/EiJzkIz.png', website: 'https://tvwest.co.ug/', region: 'Western', city: 'Mbarara', language: 'Runyankore & Rukiga', category: 'General', schedule: 'continuous' },
  { id: 'wan-luo-tv', name: 'Wan Luo TV', streamUrl: 'https://stream.hydeinnovations.com/luotv-flussonic/index.m3u8', logo: 'https://i.imgur.com/4PUUp3E.png', website: 'https://www.newvision.co.ug/tv/11', region: 'Northern', city: 'Gulu', language: 'Luo & English', category: 'General', schedule: 'continuous' },
  { id: 'tooro-tv', name: 'Tooro TV', streamUrl: 'https://media.hydeinnovations.com/Tooro_TV-srt/index.m3u8', logo: 'https://i.imgur.com/2bwPHgZ.png', website: 'https://toorotv.com/', region: 'Western', city: 'Fort Portal', language: 'Rutooro & English', category: 'General', schedule: 'continuous' },
  { id: 'tayari-west-tv', name: 'Tayari West TV', streamUrl: 'https://stream.hydeinnovations.com/tarari-west/index.m3u8', logo: 'https://i.imgur.com/tbnOtUZ.jpeg', website: '', region: 'Western', city: 'Mbarara', language: 'Runyankore & English', category: 'General', schedule: 'continuous' },
  { id: 'krc-tv', name: 'KRC TV', streamUrl: 'https://channels.ad-ug.com/live/ch03/index.m3u8', logo: 'https://i.imgur.com/8c9Uqks.jpeg', website: 'https://krcfm.com/', region: 'Western', city: 'Fort Portal', language: 'Rutooro & English', category: 'General', schedule: 'continuous' },
  { id: 'ktv', name: 'KTV', streamUrl: 'https://stream.kingdommediaug.com/ktv/video.m3u8', logo: 'https://i.imgur.com/IA8Srft.jpg', website: 'https://kingdommediaug.com/', region: 'Central', city: 'Kampala', language: 'Luganda & English', category: 'General', schedule: 'continuous' },
  { id: 'btv', name: 'BTV', streamUrl: 'https://streamfi-alphadgtl1.zettawiseroutes.com:8181/hls/stream.m3u8', logo: 'https://i.imgur.com/rcHZ1al.png', website: 'https://imc.ug/', region: 'Central', city: 'Kampala', language: 'Luganda & English', category: 'Entertainment', schedule: 'continuous' },
  { id: 'alpha-digital', name: 'Alpha Digital', streamUrl: 'https://streamfi-alphatvdgtl1.zettawiseroutes.com:8181/hls/stream.m3u8', logo: 'https://i.imgur.com/sLt242H.png', website: 'https://imc.ug/', region: 'Central', city: 'Kampala', language: 'English', category: 'Faith', schedule: 'continuous' },
  { id: 'dream-tv', name: 'Dream TV', streamUrl: 'https://streamfi-dreamtv1.zettawiseroutes.com:8181/hls/stream.m3u8', logo: 'https://i.imgur.com/XRUDhqQ.png', website: 'https://imc.ug/', region: 'Central', city: 'Kampala', language: 'Luganda & English', category: 'Faith', schedule: 'continuous' },
  { id: 'doxa-tv', name: 'Doxa TV', streamUrl: 'https://streamfi-alphadgtl1.zettawiseroutes.com:8181/hls/stream_hd720.m3u8', logo: 'https://i.imgur.com/Lo3PJPA.png', website: 'https://imc.ug/', region: 'Central', city: 'Kampala', language: 'English', category: 'Faith', schedule: 'continuous' },
  { id: 'ark-tv', name: 'Ark TV', streamUrl: 'https://stream.hydeinnovations.com/arktv-international/index.fmp4.m3u8', logo: 'https://i.imgur.com/yCHNZXD.png', website: 'https://www.holycityentebbe.org/', region: 'Central', city: 'Entebbe', language: 'Luganda & English', category: 'Faith', schedule: 'scheduled' },
  { id: 'kbs-tv', name: 'KBS TV', streamUrl: 'https://kbstv.co.ug/live/abr/master.m3u8', logo: 'https://i.imgur.com/yOBbuCg.png', website: 'https://kbstv.co.ug/', region: 'Central', city: 'Kampala', language: 'Luganda & English', category: 'Entertainment', schedule: 'continuous' },
  { id: 'spark-tv', name: 'Spark TV', streamUrl: 'https://ams-2629.antmedia.cloud/LiveApp/streams/spark2026_adaptive.m3u8', logo: 'https://i.imgur.com/c4pthr9.png', website: 'https://www.sparktv.co.ug/', region: 'Central', city: 'Kampala', language: 'Luganda & English', category: 'Entertainment', schedule: 'continuous' },
  { id: 'fort-tv', name: 'FORT TV', streamUrl: 'https://fort.co-works.org/memfs/87017643-274a-4bc0-a786-7767a0d159c2.m3u8', logo: 'https://i.ibb.co/4KN5zW9/fort-tv-logo-GENE.png', website: 'https://fort.co-works.org/', region: 'Western', city: 'Fort Portal', language: 'Rutooro & English', category: 'Entertainment', schedule: 'continuous' },
];

export const ugandaLiveTvChannels: LiveTvChannel[] = ugandaPresets.map(channel => ({ ...channel, country: 'Uganda', countryCode: 'UG', categories: [channel.category] }));
const countryNames = new Map(liveTvCountries.map(country => [country.code, country.name]));
// Verified streams that the IPTV-org snapshot does not carry yet.
const extraLiveTvChannels: LiveTvChannel[] = [
  { id: 'naija-gold-tv', name: 'Naija Gold TV', streamUrl: 'https://streams2.sofast.tv/ptnr-limex/title-Naija_Gold_LIMEX/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/a073607c-e642-458a-a502-d2dc6ab07e04/master.m3u8', logo: '', website: 'https://naijaonline.tv/naija-gold-tv', region: '', city: '', language: 'English', category: 'Movies', schedule: 'continuous', country: countryNames.get('NG') ?? 'Nigeria', countryCode: 'NG', categories: ['Movies'] },
];
const categoryNames = new Map(catalogInfo.categories.map(category => [category.id, category.id === 'religious' ? 'Faith' : category.name]));
export const liveTvChannels: LiveTvChannel[] = [...ugandaLiveTvChannels, ...extraLiveTvChannels, ...internationalCatalog.map(([id, name, streamUrl, logo, website, countryCode, language, categoryIds, scheduled]): LiveTvChannel => {
  const categories = categoryIds.map(category => categoryNames.get(category) ?? 'General');
  return { id, name, streamUrl, logo, website, countryCode, country: countryNames.get(countryCode) ?? countryCode, region: '', city: '', language, categories, category: categories[0] ?? 'General', schedule: scheduled ? 'scheduled' : 'continuous' };
})];
export const liveTvCountryCounts = new Map<string, number>();
for (const channel of liveTvChannels) liveTvCountryCounts.set(channel.countryCode, (liveTvCountryCounts.get(channel.countryCode) ?? 0) + 1);
const channelById = new Map(liveTvChannels.map(channel => [channel.id, channel]));

const featuredIds = ['bukedde-tv-1', 'tv-west', 'wan-luo-tv', 'tooro-tv', 'dream-tv', 'ktv'];
export const featuredLiveTvChannels = featuredIds.flatMap(id => liveTvChannels.filter(channel => channel.id === id));
const heroIds = ['bukedde-tv-1', 'tv-west', 'wan-luo-tv', 'tooro-tv', 'spark-tv'];
export const heroLiveTvChannels = heroIds.flatMap(id => liveTvChannels.filter(channel => channel.id === id));
export const defaultLiveTvChannel = (() => {
  const channel = liveTvChannels.find(entry => entry.id === 'bukedde-tv-1');
  if (!channel) throw new Error('The default live TV channel is missing.');
  return channel;
})();

export interface LiveTvSearch {
  q?: string;
  region?: string;
  category?: string;
  channel?: string;
  country?: string;
}

export function validateLiveTvSearch(search: Record<string, unknown>): LiveTvSearch {
  const value = (key: keyof LiveTvSearch) => typeof search[key] === 'string' && search[key] ? { [key]: search[key] } : {};
  return { ...value('q'), ...value('region'), ...value('category'), ...value('channel'), ...value('country') };
}

export function getLiveTvChannel(id?: string) {
  return id ? channelById.get(id) : undefined;
}

export function filterLiveTvChannels(query = '', region = '', category = '', country = '') {
  const needle = query.trim().toLowerCase();
  return liveTvChannels.filter(channel =>
    (!region || channel.region === region) &&
    (!category || channel.categories.includes(category)) &&
    (!country || country === 'all' || channel.countryCode === country) &&
    `${channel.name} ${channel.country} ${channel.city} ${channel.region} ${channel.language} ${channel.categories.join(' ')}`.toLowerCase().includes(needle),
  );
}
