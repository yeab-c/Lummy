'use client';

import { Button } from '@/app/components/Button';
import { TrackCard } from '@/app/components/TrackCard';
import { demoTracks, demoSearchedSong, singleMatchTrack } from '@/app/lib/demo-data';

interface SongResultsContentProps {
  mode: 'single' | 'playlist';
}

export function SongResultsContent({ mode }: SongResultsContentProps) {
  if (mode === 'single') {
    return (
      <main className="min-h-screen">
        <section className="section-dark pb-16 pt-12">
          <div className="max-w-[1200px] mx-auto px-6">
            <p className="text-sm uppercase tracking-wider text-accent mb-2 font-sans">Your match</p>
            <h1 className="text-4xl md:text-5xl font-serif text-cream mb-6">One song, one match</h1>
          </div>
        </section>
        
        <section className="section-light py-12">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center">
            <div className="max-w-[700px] w-full bg-cream-dark p-8 rounded-lg flex flex-col md:flex-row gap-8 items-center md:items-start mb-12">
              <div 
                className="w-48 h-48 shrink-0 rounded-md"
                style={{ background: `linear-gradient(135deg, ${singleMatchTrack.albumColors[0]}, ${singleMatchTrack.albumColors[1]})` }}
              />
              <div>
                <h2 className="text-3xl font-serif text-black mb-2">{singleMatchTrack.title}</h2>
                <p className="text-lg text-black/70 font-sans mb-6">{singleMatchTrack.artist}</p>
                <p className="text-black/80 font-sans leading-relaxed">{singleMatchTrack.longReason}</p>
              </div>
            </div>
            
            <Button variant="secondary" href="/song-results?mode=playlist">
              Expand into a full playlist
            </Button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <section className="section-dark pb-12 pt-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-sm uppercase tracking-wider text-accent mb-2 font-sans">Songs like</p>
          <h1 className="text-4xl md:text-5xl font-serif text-cream mb-2">{demoSearchedSong.title}</h1>
          <p className="text-lg text-cream/70 font-sans">by {demoSearchedSong.artist}</p>
        </div>
      </section>

      <section className="section-light py-8 border-b border-border-light">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap gap-4">
          <Button variant="primary">Save Playlist</Button>
          <Button variant="secondary">Regenerate</Button>
          <Button variant="secondary">Export</Button>
        </div>
      </section>

      <section className="section-light py-12">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {demoTracks.map((track, index) => (
            <TrackCard key={track.id} track={track} index={index + 1} />
          ))}
        </div>
      </section>
    </main>
  );
}
