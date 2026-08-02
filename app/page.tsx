import { Metadata } from 'next';
import { Button } from '@/app/components/Button';

export const metadata: Metadata = {
  title: 'Lummy',
  description: 'Discover new music you have never heard before. Lummy finds songs that match your mood, not the ones you already know.',
};

export default function HomePage() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="section-dark py-28 md:py-36 px-6">
        <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <h1 className="font-serif text-5xl md:text-6xl text-cream mb-6 max-w-3xl">
            Discover the music you have been missing
          </h1>
          <p className="text-xl text-cream/80 max-w-2xl mb-12">
            Lummy finds songs you have never heard before, not the ones you already know.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button
              variant="primary"
              href="/login?returnUrl=/connect-playlist"
              className="bg-cream text-black hover:bg-cream-dark border-cream"
            >
              Analyze a playlist
            </Button>
            <Button
              variant="secondary"
              href="/login?returnUrl=/song-search"
              className="border-cream/30 text-cream hover:border-cream/60 hover:bg-cream/5"
            >
              Find a song
            </Button>
          </div>
        </div>
      </section>

      {/* VALUE PROP SECTION */}
      <section className="section-light py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-black mb-16 text-center">
            A different kind of recommendation
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col">
              <span className="text-sm font-bold text-accent mb-4 tracking-wider uppercase">01</span>
              <h3 className="font-serif text-2xl text-black mb-4">New songs, not recycled ones</h3>
              <p className="text-black/70 leading-relaxed">
                Most recommendation engines show you songs you have already heard or nearly identical tracks. Lummy intentionally surfaces music that is new to you.
              </p>
            </div>
            
            <div className="flex flex-col">
              <span className="text-sm font-bold text-accent mb-4 tracking-wider uppercase">02</span>
              <h3 className="font-serif text-2xl text-black mb-4">Playlist mode</h3>
              <p className="text-black/70 leading-relaxed">
                Give us an entire playlist and we will find new tracks that match the collective mood, not just the most popular song on it.
              </p>
            </div>
            
            <div className="flex flex-col">
              <span className="text-sm font-bold text-accent mb-4 tracking-wider uppercase">03</span>
              <h3 className="font-serif text-2xl text-black mb-4">Single song mode</h3>
              <p className="text-black/70 leading-relaxed">
                Start from one song you love and find its nearest neighbors in sound, structure, and feeling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA SECTION */}
      <section className="section-cream py-24 px-6">
        <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <h2 className="font-serif text-3xl md:text-4xl text-black mb-4">
            Ready to hear something new?
          </h2>
          <p className="text-black/60 mb-8">Start free. Upgrade when you want more.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary" href="/login?returnUrl=/connect-playlist">
              Get started free
            </Button>
            <Button variant="secondary" href="/pricing">
              View pricing
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
