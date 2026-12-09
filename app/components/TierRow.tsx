import type { Player, Tier } from '@/app/data/mock';
import { PlayerCard } from './PlayerCard';
import { useEffect, useRef } from 'react';

type TierRowProps = {
  tier: Tier;
  players: Player[];
  isFirst: boolean;
  isLast: boolean;
  /** Подсветить строку как цель для переноса (когда выбран игрок) */
  isTarget?: boolean;
  /** Показать инпут вместо названия */
  isEditingName?: boolean;
  onRowClick?: () => void;
  onPlayerClick?: (playerId: string) => void;
  onNameDoubleClick: () => void;
  onNameSubmit: (name: string) => void;
  onColorChange: (color: string) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
  onCloseEdit: () => void;
};

export function TierRow({
  tier,
  players,
  isFirst,
  isLast,
  isTarget = false,
  isEditingName = false,
  onRowClick,
  onPlayerClick,
  onNameDoubleClick,
  onNameSubmit,
  onColorChange,
  onMoveUp,
  onMoveDown,
  onDelete,
  onCloseEdit,
}: TierRowProps) {
  const editTierRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!editTierRef.current) {
      return;
    }

    editTierRef.current.focus();
    editTierRef.current.select();
  }, [isEditingName]);

  return (
    <div className="flex min-h-32 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
      {/* Название тира */}
      <div
        className="flex w-24 shrink-0 items-center justify-center p-2"
        style={{ backgroundColor: tier.color }}
        onDoubleClick={onNameDoubleClick}
      >
        {isEditingName ? (
          <input
            ref={editTierRef}
            defaultValue={tier.name}
            onBlur={(e) => onNameSubmit?.(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onNameSubmit(e.currentTarget.value);
              if (e.key === 'Escape') {
                e.stopPropagation();
                onCloseEdit();
              }
            }}
            className="w-full rounded bg-white/80 px-1 py-0.5 text-center text-lg font-black text-slate-900 outline-none"
          />
        ) : (
          <span className="text-center text-3xl font-black wrap-break-word text-slate-900 select-none">
            {tier.name}
          </span>
        )}
      </div>

      {/* Игроки в тире */}
      <div
        onClick={onRowClick}
        className={[
          'flex flex-1 flex-wrap content-start gap-2 p-2 transition',
          isTarget ? 'cursor-pointer bg-white/5 hover:bg-white/10' : '',
        ].join(' ')}
      >
        {players.map((player) => (
          <div
            key={player.id}
            onClick={(e) => {
              e.stopPropagation();
              onPlayerClick?.(player.id);
            }}
          >
            <PlayerCard player={player} />
          </div>
        ))}

        {players.length === 0 && (
          <p className="self-center px-2 text-sm text-slate-500">
            {isTarget ? 'Kliknij, aby dodać zawodnika' : 'Pusto'}
          </p>
        )}
      </div>

      {/* Управление */}
      <div className="flex w-12 shrink-0 flex-col items-center justify-center gap-1 border-l border-slate-800 bg-slate-900 p-1">
        <label
          className="h-6 w-6 cursor-pointer overflow-hidden rounded-full border-2 border-slate-600"
          style={{ backgroundColor: tier.color }}
          title="Kolor"
        >
          <input
            type="color"
            value={tier.color}
            onChange={(e) => onColorChange(e.target.value)}
            className="h-0 w-0 opacity-0"
          />
        </label>
        <IconButton label="W górę" onClick={onMoveUp} disabled={isFirst}>
          ▲
        </IconButton>
        <IconButton label="W dół" onClick={onMoveDown} disabled={isLast}>
          ▼
        </IconButton>
        <IconButton label="Usuń" onClick={onDelete} danger>
          ✕
        </IconButton>
      </div>
    </div>
  );
}

type IconButtonProps = {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
};

function IconButton({ label, onClick, disabled, danger, children }: IconButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={[
        'flex h-7 w-7 items-center justify-center rounded-md text-xs text-slate-300 transition',
        'hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent',
        danger ? 'hover:bg-red-500/20 hover:text-red-400' : '',
      ].join(' ')}
    >
      {children}
    </button>
  );
}
