'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get('returnUrl') || '/connect-playlist';

  const handleSpotifyLogin = () => {
    // Demo: redirect to the page they came from or connect-playlist as default
    window.location.href = returnUrl;
  };

  return (
    <main className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-8">
            <div className="w-10 h-10 rounded-sm bg-rust flex items-center justify-center">
              <span className="text-cream text-base font-bold font-[var(--font-serif)] leading-none">
                L
              </span>
            </div>
          </Link>
          <h1 className="font-serif text-3xl md:text-4xl text-black mb-3">
            Connect to get started
          </h1>
          <p className="text-black/60 text-base leading-relaxed max-w-sm mx-auto">
            Connect your Spotify account to analyze your playlists and discover new music.
          </p>
        </div>

        {/* Spotify Login Button */}
        <div className="mb-8">
          <button
            onClick={handleSpotifyLogin}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#1DB954] hover:bg-[#1ed760] text-white transition-all text-base font-semibold rounded-full shadow-lg hover:shadow-xl"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
            Continue with Spotify
          </button>
        </div>

        {/* Info Section */}
        <div className="bg-cream-dark/50 border border-border-light rounded-sm p-6 space-y-3">
          <h3 className="font-semibold text-black text-sm">Why we need Spotify access:</h3>
          <ul className="space-y-2 text-sm text-black/70 leading-relaxed">
            <li className="flex items-start gap-2">
              <svg className="w-4 h-4 mt-0.5 shrink-0 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Read your playlists and liked songs
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-4 h-4 mt-0.5 shrink-0 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Analyze track features and audio characteristics
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-4 h-4 mt-0.5 shrink-0 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Generate personalized recommendations
            </li>
          </ul>
          <p className="text-xs text-black/50 pt-2">
            We never access your private information or make changes without your permission.
          </p>
        </div>

        {/* Terms */}
        <p className="mt-8 text-xs text-center text-black/40 leading-relaxed">
          By continuing, you agree to Lummy&apos;s{' '}
          <Link href="/terms" className="underline hover:text-black/60">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="underline hover:text-black/60">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
