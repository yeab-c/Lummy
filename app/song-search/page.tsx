'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/app/components/Button';
import { searchSuggestions } from '@/app/lib/demo-data';

export default function SongSearchPage() {
  const [mode, setMode] = useState<'playlist' | 'single'>('playlist');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen flex flex-col">
      <section className="section-dark py-16 md:py-24 px-6 text-center text-cream flex-shrink-0">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-4 text-cream">Start from a song</h1>
          <p className="text-base md:text-lg opacity-80 max-w-2xl mx-auto font-sans text-cream">
            Enter any track and we will find music that matches.
          </p>
        </div>
      </section>

      <section className="section-light flex-grow py-8 md:py-12 px-6 flex flex-col items-center">
        <div className="w-full max-w-[600px] flex flex-col items-center">
          
          <div className="w-full mb-8">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for a song or artist..."
              className="w-full py-3.5 px-5 border border-border-light bg-white text-sm focus:outline-none focus:border-rust transition-colors text-black font-sans"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 w-full">
            <Button
              variant={mode === 'playlist' ? 'primary' : 'secondary'}
              onClick={() => setMode('playlist')}
              className="flex-1 justify-center"
            >
              Find similar songs
            </Button>
            <Button
              variant={mode === 'single' ? 'primary' : 'secondary'}
              onClick={() => setMode('single')}
              className="flex-1 justify-center"
            >
              Find one similar song
            </Button>
          </div>

          <div className="mb-12 text-center w-full">
            <p className="text-sm text-black opacity-60 mb-4 font-sans">Try one of these</p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {searchSuggestions.map((suggestion, index) => (
                <Link
                  key={index}
                  href={`/song-results?mode=${mode}`}
                  className="text-sm font-sans text-rust hover:underline underline-offset-4"
                >
                  {suggestion}
                </Link>
              ))}
            </div>
          </div>

          <Button
            href={`/song-results?mode=${mode}`}
            variant="primary"
          >
            Search
          </Button>

        </div>
      </section>
    </div>
  );
}
