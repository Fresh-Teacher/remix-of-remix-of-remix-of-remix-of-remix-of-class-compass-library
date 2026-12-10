import { createFileRoute } from '@tanstack/react-router';
import { LiveTvGuide } from '@/components/freshflix/LiveTvGuide';
import { freshflixHead } from '@/lib/freshflix/page-meta';
import { liveTvChannels, validateLiveTvSearch, type LiveTvSearch } from '@/lib/freshflix/live-tv';

export const Route = createFileRoute('/freshflix/live')({
  staticData: { sitemap: true },
  validateSearch: validateLiveTvSearch,
  head: () => freshflixHead({
    path: '/freshflix/live',
    title: 'Worldwide Live TV Channels — Fresh TV',
    description: `Browse ${liveTvChannels.length.toLocaleString('en-US')} public television streams worldwide by country and category, including Bukedde TV and TV West on Fresh TV.`,
  }),
  component: LiveTvPage,
});

function LiveTvPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const onSearchChange = (next: LiveTvSearch) => {
    void navigate({ to: '/freshflix/live', replace: true, search: {
      ...(next.q ? { q: next.q } : {}),
      ...(next.region ? { region: next.region } : {}),
      ...(next.category ? { category: next.category } : {}),
      ...(next.channel ? { channel: next.channel } : {}),
      ...(next.country ? { country: next.country } : {}),
    } });
  };
  return <LiveTvGuide search={search} onSearchChange={onSearchChange} />;
}
