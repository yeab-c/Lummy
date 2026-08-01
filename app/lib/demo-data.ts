export interface Track {
  id: string;
  title: string;
  artist: string;
  albumColors: [string, string];
  reason: string;
}

export interface Playlist {
  id: string;
  name: string;
  trackCount: number;
  coverColors: [string, string];
}

export const demoPlaylists: Playlist[] = [
  {
    id: "pl-1",
    name: "Late Night Drive",
    trackCount: 47,
    coverColors: ["#1B3A4B", "#4A7C8F"],
  },
  {
    id: "pl-2",
    name: "Sunday Morning Slow",
    trackCount: 32,
    coverColors: ["#8B6F47", "#D4A574"],
  },
  {
    id: "pl-3",
    name: "Deep Focus",
    trackCount: 61,
    coverColors: ["#2D2D3F", "#5A5A8F"],
  },
  {
    id: "pl-4",
    name: "Golden Hour",
    trackCount: 28,
    coverColors: ["#7A4419", "#C4956A"],
  },
];

export const demoTracks: Track[] = [
  {
    id: "t-1",
    title: "Weightless Roads",
    artist: "Maren Soleil",
    albumColors: ["#5B3A29", "#A67B52"],
    reason: "Warm guitar layers that mirror the acoustic intimacy of your playlist.",
  },
  {
    id: "t-2",
    title: "Refracted Light",
    artist: "Orla Keen",
    albumColors: ["#1B3A4B", "#6BA3B7"],
    reason: "Spacious synth work that shares the same unhurried tempo.",
  },
  {
    id: "t-3",
    title: "Paper Doors",
    artist: "Hale Juno",
    albumColors: ["#4A3728", "#8B6F47"],
    reason: "Lyrical phrasing with the same understated confidence.",
  },
  {
    id: "t-4",
    title: "Silver Basin",
    artist: "Dex Calloway",
    albumColors: ["#2D3A2D", "#6B8F6B"],
    reason: "Jazz-inflected chords paired with electronic textures.",
  },
  {
    id: "t-5",
    title: "Low Fog",
    artist: "Yuna Takara",
    albumColors: ["#3D2419", "#7A4419"],
    reason: "A slow build that rewards patience, matching the playlist mood.",
  },
  {
    id: "t-6",
    title: "Half Remembered",
    artist: "Quinn Aster",
    albumColors: ["#4B2D5B", "#8F6BA3"],
    reason: "Dream pop layering with vocals that sit just behind the mix.",
  },
  {
    id: "t-7",
    title: "Tide Pull",
    artist: "Nori Vance",
    albumColors: ["#1A2F3D", "#4A7C8F"],
    reason: "Rhythmic pulse that keeps the energy steady without pushing.",
  },
  {
    id: "t-8",
    title: "Ember Walk",
    artist: "Cassia Lyle",
    albumColors: ["#5C2A1A", "#C4956A"],
    reason: "Folk-adjacent storytelling over clean fingerpicked guitar.",
  },
  {
    id: "t-9",
    title: "Glass Hours",
    artist: "Fen Moreau",
    albumColors: ["#2D2D3F", "#5A5A8F"],
    reason: "Ambient textures with enough melody to hold your attention.",
  },
  {
    id: "t-10",
    title: "Ochre Line",
    artist: "Sable Wren",
    albumColors: ["#6B4226", "#B8860B"],
    reason: "Warm, analog production that shares the lo-fi sensibility.",
  },
  {
    id: "t-11",
    title: "Vanishing Point",
    artist: "Idris Cole",
    albumColors: ["#1A1A2E", "#4A4A6A"],
    reason: "Minimalist arrangement that lets each note breathe.",
  },
  {
    id: "t-12",
    title: "Soft Meridian",
    artist: "Lira Penn",
    albumColors: ["#3D4B3D", "#7A8F7A"],
    reason: "A balance of electronic and organic sounds, gently layered.",
  },
];

export const searchSuggestions: string[] = [
  "Bon Iver - Skinny Love",
  "Khruangbin - Time (You and I)",
  "Adrianne Lenker - anything",
  "Japanese Breakfast - Be Sweet",
  "Big Thief - Not",
];

export const singleMatchTrack: Track & { longReason: string } = {
  id: "t-single",
  title: "Northern Window",
  artist: "Calla Drift",
  albumColors: ["#2A1810", "#6B4226"],
  reason: "A close tonal match with layered vocals and restrained percussion.",
  longReason:
    "This track shares the same emotional register as your search: a slow, deliberate build over restrained percussion, with vocals that favor texture over power. The production leaves space between instruments in a way that feels intentional rather than sparse. Where your original song uses acoustic guitar as its foundation, Northern Window substitutes a bowed bass and muted piano, but the result occupies the same sonic territory. The key signature and BPM are close enough to feel like a natural companion, while the melodic choices are distinct enough that it will not feel like a copy.",
};

export const demoSearchedSong: Track = {
  id: "t-searched",
  title: "Holocene",
  artist: "Bon Iver",
  albumColors: ["#8B9B7A", "#C4D4A9"],
  reason: "The song you searched for.",
};

export const demoSourcePlaylist: Playlist = demoPlaylists[0];
