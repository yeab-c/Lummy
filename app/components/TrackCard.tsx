import type { Track } from "@/app/lib/demo-data";

interface TrackCardProps {
  track: Track;
  index?: number;
}

export function TrackCard({ track, index }: TrackCardProps) {
  return (
    <div className="group flex items-start gap-4 p-4 border border-border-light hover:border-accent/40 transition-all duration-200 bg-white/60 hover:bg-white">
      {/* Index number */}
      {index !== undefined && (
        <span className="text-xs text-black/25 font-medium pt-2.5 w-5 text-right shrink-0 tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}

      {/* Album art placeholder */}
      <div
        className="album-art w-14 h-14 shrink-0"
        style={{
          background: `linear-gradient(135deg, ${track.albumColors[0]} 0%, ${track.albumColors[1]} 100%)`,
        }}
      />

      {/* Track info */}
      <div className="flex-1 min-w-0 pt-0.5">
        <h4 className="text-sm font-semibold text-black truncate leading-tight">
          {track.title}
        </h4>
        <p className="text-sm text-black/50 mt-0.5">{track.artist}</p>
        <p className="text-xs text-black/40 mt-2 leading-relaxed line-clamp-2">
          {track.reason}
        </p>
      </div>
    </div>
  );
}
