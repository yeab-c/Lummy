import type { Playlist } from "@/app/lib/demo-data";

interface PlaylistCardProps {
  playlist: Playlist;
  selected?: boolean;
  onSelect?: () => void;
}

export function PlaylistCard({
  playlist,
  selected = false,
  onSelect,
}: PlaylistCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center gap-4 p-4 border text-left transition-all duration-200 cursor-pointer ${
        selected
          ? "border-accent bg-accent/[0.06]"
          : "border-border-light hover:border-accent/40 bg-white/60 hover:bg-white"
      }`}
    >
      {/* Cover art placeholder */}
      <div
        className="w-14 h-14 shrink-0 rounded-sm"
        style={{
          background: `linear-gradient(135deg, ${playlist.coverColors[0]} 0%, ${playlist.coverColors[1]} 100%)`,
        }}
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-black truncate">
          {playlist.name}
        </h4>
        <p className="text-sm text-black/45 mt-0.5">
          {playlist.trackCount} tracks
        </p>
      </div>

      {/* Selection indicator */}
      <div
        className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all ${
          selected
            ? "border-accent bg-accent"
            : "border-black/15"
        }`}
      >
        {selected && (
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="2,5 4.5,7.5 8,3" />
          </svg>
        )}
      </div>
    </button>
  );
}
