'use client';

import { initialTiers, type Player, players, playersMap, type Tier } from '@/app/data/mock';
import { PlayerPool } from './PlayerPool';
import { TierRow } from './TierRow';
import { useEffect, useState } from 'react';
import { useDebounce } from '@/app/hooks/useDebounce';

export function TierList() {
  const [tiers, setTiers] = useState<Tier[]>(initialTiers);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [editingTierId, setEditingTierId] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState('');

  const debouncedSearchValue = useDebounce(searchValue, 300);

  const assignedPlayerIds = new Set(tiers.flatMap((tier) => tier.playerIds));
  const poolPlayers = players.filter((player) => {
    return (
      !assignedPlayerIds.has(player.id) &&
      (player.name.toLowerCase().includes(debouncedSearchValue.toLowerCase()) ||
        !debouncedSearchValue)
    );
  });

  poolPlayers.sort((playerA, playerB) => {
    const playerASurname = playerA.name.split(' ')[1];
    const playerBSurname = playerB.name.split(' ')[1];

    return sortAsc
      ? playerASurname.localeCompare(playerBSurname, 'pl')
      : playerBSurname.localeCompare(playerASurname, 'pl');
  });

  const getTierPlayers = (tier: Tier): Player[] => {
    const result: Player[] = [];

    tier.playerIds.forEach((playerId) => {
      const foundPlayer = playersMap.get(playerId);

      if (foundPlayer) {
        result.push(foundPlayer);
      }
    });

    return result;
  };

  const selectPlayer = (playerId: string) => {
    setSelectedPlayerId((prev) => {
      if (prev === playerId) {
        return null;
      }

      return playerId;
    });
  };

  const setPlayerToTier = (tierId: string) => {
    if (!selectedPlayerId) {
      return;
    }

    updateTier(tierId, (prevTier) => ({
      ...prevTier,
      playerIds: [...prevTier.playerIds, selectedPlayerId],
    }));

    setSelectedPlayerId(null);
  };

  const removePlayerFromTier = (playerId: string, tierId: string) => {
    updateTier(tierId, (prevTier) => ({
      ...prevTier,
      playerIds: prevTier.playerIds.filter((id) => id !== playerId),
    }));
  };

  const updateTierName = (tierId: string, tierName: string) => {
    const preparedTierName = tierName.trim();

    setEditingTierId(null);

    if (!preparedTierName.length) {
      return;
    }

    updateTier(tierId, (prevTier) => ({ ...prevTier, name: preparedTierName }));
  };

  const changeTierColor = (tierId: string, color: string) => {
    updateTier(tierId, (prevTier) => ({ ...prevTier, color }));
  };

  const updateTier = (tierId: string, change: (tier: Tier) => Tier) => {
    setTiers((prevTiers) => {
      return prevTiers.map((prevTier) => {
        if (prevTier.id === tierId) {
          return change(prevTier);
        }

        return prevTier;
      });
    });
  };

  const deleteTier = (tierId: string) => {
    setTiers((prevTiers) => {
      return prevTiers.filter((prevTier) => prevTier.id !== tierId);
    });
  };

  const swapTiers = (tierPosition: number, newTierPosition: number) => {
    setTiers((prevTiers) => {
      if (newTierPosition < 0 || newTierPosition >= prevTiers.length) {
        return prevTiers;
      }

      const tiersCopy = [...prevTiers];

      [tiersCopy[tierPosition], tiersCopy[newTierPosition]] = [
        tiersCopy[newTierPosition],
        tiersCopy[tierPosition],
      ];

      return tiersCopy;
    });
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPlayerId(null);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight">
              Foot<span className="text-red-500">Tier</span>
            </h1>
            <p className="text-sm text-slate-400">Ułóż swój tier list zawodników</p>
          </div>
          <div className="flex gap-3 text-sm">
            <Stat label="W tierach" value={assignedPlayerIds.size} />
            <Stat label="W puli" value={poolPlayers.length} />
          </div>
        </header>

        <div className="flex flex-col gap-2">
          {tiers.map((tier, index) => (
            <TierRow
              key={tier.id}
              tier={tier}
              players={getTierPlayers(tier)}
              isEditingName={editingTierId === tier.id}
              isFirst={index === 0}
              isLast={index === tiers.length - 1}
              isTarget={selectedPlayerId !== null}
              onRowClick={() => setPlayerToTier(tier.id)}
              onPlayerClick={(playerId) => removePlayerFromTier(playerId, tier.id)}
              onNameDoubleClick={() => setEditingTierId(tier.id)}
              onNameSubmit={(tierName) => updateTierName(tier.id, tierName)}
              onCloseEdit={() => setEditingTierId(null)}
              onColorChange={(color) => changeTierColor(tier.id, color)}
              onDelete={() => deleteTier(tier.id)}
              onMoveUp={() => swapTiers(index, index - 1)}
              onMoveDown={() => swapTiers(index, index + 1)}
            />
          ))}
        </div>

        <input
          value={searchValue}
          type="search"
          placeholder="Szukaj zawodnika..."
          onChange={(e) => setSearchValue(e.currentTarget.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm placeholder:text-slate-500 outline-none"
        />

        <PlayerPool
          players={poolPlayers}
          selectedPlayerId={selectedPlayerId}
          sortAsc={sortAsc}
          onSortToggle={() => setSortAsc((prev) => !prev)}
          onPlayerClick={selectPlayer}
        />
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2">
      <span className="text-slate-400">{label}: </span>
      <span className="font-bold text-white tabular-nums">{value}</span>
    </div>
  );
}
