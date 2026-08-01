import type { Metadata } from 'next';
import { Button } from '@/app/components/Button';
import { TrackCard } from '@/app/components/TrackCard';
import { demoTracks, demoSourcePlaylist } from '@/app/lib/demo-data';

export const metadata: Metadata = {
  title: 'Playlist Results',
};

export default function PlaylistResultsPage() {
  return (
    <main>
      {/* HEADER SECTION */}
      <section className="section-dark py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-accent text-sm font-bold uppercase tracking-wider mb-2">
            Results
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-cream font-serif font-bold mb-4">
            New tracks for you
          </h1>
          <p className="text-cream/80 text-lg md:text-xl">
            Based on: {demoSourcePlaylist.name}
          </p>
        </div>
      </section>

      {/* ACTION BAR */}
      <section className="section-light border-b border-border-light py-6">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap gap-4">
          <Button variant="primary">Save playlist</Button>
          <Button variant="secondary">Regenerate</Button>
          <Button variant="secondary">Export</Button>
        </div>
      </section>

      {/* TRACK GRID */}
      <section className="section-light py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {demoTracks.map((track, index) => (
              <TrackCard key={track.id} track={track} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
