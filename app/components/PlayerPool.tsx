import type { Player } from '@/app/data/mock';
import { PlayerCard } from './PlayerCard';

type PlayerPoolProps = {
  players: Player[];
  selectedPlayerId: string | null;
  sortAsc: boolean;
  onPlayerClick: (playerId: string) => void;
  onSortToggle?: () => void;
};

export function PlayerPool({
  players,
  selectedPlayerId,
  sortAsc,
  onPlayerClick,
  onSortToggle,
}: PlayerPoolProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <header className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-white">
          Pula zawodników <span className="text-slate-500">({players.length})</span>
        </h2>
        <button
          type="button"
          onClick={onSortToggle}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition hover:border-slate-500 hover:text-white cursor-pointer"
        >
          Sortuj {sortAsc ? 'A → Z' : 'Z → A'}
        </button>
      </header>

      {players.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              isSelected={player.id === selectedPlayerId}
              onClick={() => onPlayerClick(player.id)}
            />
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-slate-500">Wszyscy zawodnicy są w tierach 🎉</p>
      )}
    </section>
  );
}
