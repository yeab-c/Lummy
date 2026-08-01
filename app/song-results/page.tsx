import { SongResultsContent } from './SongResultsContent';

export const metadata = { title: 'Song Results' };

export default async function SongResultsPage({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  const { mode } = await searchParams;
  return <SongResultsContent mode={mode === 'single' ? 'single' : 'playlist'} />;
}
