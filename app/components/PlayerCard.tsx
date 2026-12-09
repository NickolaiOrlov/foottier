import type { Player, Position } from '@/app/data/mock';

const positionStyles: Record<Position, string> = {
  GK: 'bg-amber-400/20 text-amber-300',
  DF: 'bg-sky-400/20 text-sky-300',
  MF: 'bg-emerald-400/20 text-emerald-300',
  FW: 'bg-rose-400/20 text-rose-300',
};

type PlayerCardProps = {
  player: Player;
  isSelected?: boolean;
  onClick?: () => void;
};

export function PlayerCard({ player, isSelected = false, onClick }: PlayerCardProps) {
  const surname = player.name.split(' ').slice(1).join(' ') || player.name;

  return (
    <button
      type="button"
      onClick={onClick}
      title={`${player.name} · ${player.club}`}
      className={[
        'group relative flex h-28 w-24 shrink-0 flex-col justify-between overflow-hidden rounded-xl p-2 text-left',
        'border bg-linear-to-b from-slate-800 to-slate-900 shadow-md transition cursor-pointer',
        'hover:-translate-y-0.5 hover:shadow-lg',
        isSelected
          ? 'border-white ring-2 ring-white ring-offset-2 ring-offset-slate-950'
          : 'border-slate-700 hover:border-slate-500',
      ].join(' ')}
    >
      <div className="flex items-start justify-between">
        <span className="text-2xl leading-none font-black text-white/90 tabular-nums">
          {player.number}
        </span>
        <span
          className={`rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${positionStyles[player.position]}`}
        >
          {player.position}
        </span>
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm leading-tight font-bold text-white">{surname}</p>
        <p className="truncate text-[11px] text-slate-400">{player.club}</p>
      </div>

      <span className="pointer-events-none absolute -right-3 -bottom-3 h-10 w-10 rounded-full bg-white/5" />
    </button>
  );
}
