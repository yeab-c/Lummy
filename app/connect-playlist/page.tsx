'use client';

import { useState } from 'react';
import { Button } from '@/app/components/Button';
import { PlaylistCard } from '@/app/components/PlaylistCard';
import { demoPlaylists } from '@/app/lib/demo-data';

export default function ConnectPlaylistPage() {
  const [isConnected, setIsConnected] = useState(false);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-cream">
      {/* PAGE HEADER */}
      <section className="section-light py-12 md:py-16 px-6">
        <div className="max-w-[600px] mx-auto text-center">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-black mb-4">
            Connect your playlist
          </h1>
          <p className="font-sans text-base md:text-lg text-black/80">
            Link your Spotify account, then choose a playlist to analyze.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-8 md:py-12 px-6">
        <div className="max-w-[600px] mx-auto flex flex-col gap-8 md:gap-10">
          
          {/* CONNECT SPOTIFY SECTION */}
          <div className="flex flex-col items-center gap-4">
            {!isConnected ? (
              <Button 
                variant="primary" 
                onClick={() => setIsConnected(true)}
              >
                Connect Spotify
              </Button>
            ) : (
              <div className="flex items-center gap-2 text-green-600 font-sans text-lg font-medium">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Connected to Spotify
              </div>
            )}
          </div>

          {/* PLAYLIST LIST */}
          {isConnected && (
            <div className="transition-opacity duration-500 flex flex-col gap-6">
              <h2 className="font-sans text-xl font-medium text-black">Your playlists</h2>
              
              <div className="grid grid-cols-1 gap-4">
                {demoPlaylists.map((playlist) => (
                  <PlaylistCard 
                    key={playlist.id}
                    playlist={playlist}
                    selected={selectedPlaylistId === playlist.id}
                    onSelect={() => setSelectedPlaylistId(playlist.id)}
                  />
                ))}
              </div>

              {/* CONTINUE BUTTON */}
              {selectedPlaylistId && (
                <div className="mt-8 flex justify-center">
                  <Button 
                    variant="primary" 
                    href="/playlist-results"
                  >
                    Analyze this playlist
                  </Button>
                </div>
              )}
            </div>
          )}
          
        </div>
      </section>
    </main>
  );
}
