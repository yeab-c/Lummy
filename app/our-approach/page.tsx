import { Metadata } from 'next';
import { Button } from '@/app/components/Button';

export const metadata: Metadata = {
  title: 'Our Approach',
};

export default function OurApproachPage() {
  return (
    <main className="min-h-screen">
      {/* HEADER */}
      <section className="section-dark py-16 md:py-20 lg:py-24 px-6 text-center text-cream">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif mb-6">Our approach</h1>
          <p className="text-lg md:text-xl lg:text-2xl text-cream/80 max-w-2xl mx-auto font-sans">
            How Lummy finds music differently.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="section-light py-12 md:py-16 lg:py-20 px-6">
        <div className="max-w-[720px] mx-auto space-y-12 md:space-y-16 text-black font-sans">
          
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-serif text-accent mb-4 md:mb-6">The problem with recommendations</h2>
            <p className="text-base md:text-lg leading-relaxed">
              Most music recommendation systems work by finding patterns in what you already listen to, then serving more of the same. The result: you hear songs you have already discovered, or minor variations of them. The pool stays small. Your taste stays static.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-serif text-accent mb-4 md:mb-6">What we do instead</h2>
            <p className="text-base md:text-lg leading-relaxed">
              Lummy analyzes the sonic and structural qualities of your music, then searches beyond the boundaries of your existing library. We look at tempo, key, instrumentation, vocal character, production style, and lyrical tone.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              The goal is to find tracks that belong in the same room as your favorites but that you have genuinely never encountered.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-serif text-accent mb-4 md:mb-6">Playlist mode</h2>
            <p className="text-base md:text-lg leading-relaxed">
              When you give Lummy a full playlist, we treat it as a single mood profile rather than a collection of individual songs. This means the results reflect the overall feeling of the playlist, not just its most popular track.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-serif text-accent mb-4 md:mb-6">Single song mode</h2>
            <p className="text-base md:text-lg leading-relaxed">
              Sometimes you want to start from one track and find its closest relatives. Single song mode does exactly that. You give us one song, and we find the tracks that share its DNA without being obvious copies.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-serif text-accent mb-4 md:mb-6">What we do not do</h2>
            <p className="text-base md:text-lg leading-relaxed">
              We do not use collaborative filtering ("people who liked X also liked Y"). We do not prioritize songs based on label deals or popularity metrics. We do not show you ads. The only objective is to surface music you will genuinely enjoy.
            </p>
          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="section-cream py-16 md:py-20 lg:py-24 px-6 text-center">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-black mb-6 md:mb-8">Ready to hear something new?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" href="/login?returnUrl=/connect-playlist">
              Connect a playlist
            </Button>
            <Button variant="secondary" href="/login?returnUrl=/song-search">
              Search a song
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
