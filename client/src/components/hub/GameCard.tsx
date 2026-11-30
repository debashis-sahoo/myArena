import { useState, type CSSProperties, type ReactElement } from 'react';
import type { GameDefinition } from '@myarena/shared';
import { HubArtFallback } from '../../art/HubArtFallback';
import { sfx } from '../../audio/sfx';
import type { HubEntryMode } from '../../routes/HubPage';

const GAME_ART: Readonly<Record<string, string>> = {
  ludo: '/brand/games/ludo.webp',
  housie: '/brand/games/housie.webp',
  bingo: '/brand/games/bingo.webp',
  uno: '/brand/games/uno.webp',
};

/** Decorative sparkle positions and sizes, as percent of the art box. Deterministic so renders are stable. */
const SPARKLES: ReadonlyArray<{ x: number; y: number; s: number }> = [
  { x: 12, y: 14, s: 7 },
  { x: 86, y: 10, s: 9 },
  { x: 50, y: 5, s: 5 },
  { x: 6, y: 46, s: 5.5 },
  { x: 93, y: 44, s: 6 },
  { x: 18, y: 82, s: 8 },
  { x: 82, y: 86, s: 7 },
  { x: 48, y: 93, s: 5 },
  { x: 30, y: 30, s: 4 },
  { x: 70, y: 62, s: 4 },
  { x: 62, y: 20, s: 3.5 },
  { x: 26, y: 62, s: 3.5 },
];

const SPARKLE_COLORS: readonly string[] = ['#ffffff', 'var(--accent)', 'var(--yellow)', 'var(--cyan)', 'var(--pink)', 'var(--accent-2)'];

function sparkleStyle(s: { x: number; y: number; s: number }, i: number, cardIndex: number): CSSProperties {
  return {
    '--x': `${s.x}%`,
    '--y': `${s.y}%`,
    '--s': `${s.s}%`,
    '--c': SPARKLE_COLORS[(i + cardIndex) % SPARKLE_COLORS.length],
    '--d': `${((i * 0.43 + cardIndex * 0.71) % 3).toFixed(2)}s`,
    '--t': `${(1.8 + ((i * 7 + cardIndex * 3) % 5) * 0.3).toFixed(2)}s`,
  } as CSSProperties;
}

interface Props {
  game: GameDefinition;
  index: number;
  onPlay?: (game: GameDefinition) => void;
  entryMode: HubEntryMode;
}

/** Premium active-game card. Host mode launches; player mode remains a clear non-interactive showcase. */
export function GameCard({ game, index, onPlay, entryMode }: Props): ReactElement {
  const [artFailed, setArtFailed] = useState(false);
  const artPath = GAME_ART[game.id];
  const interactive = entryMode === 'host' && onPlay !== undefined;
  const style = {
    '--accent': game.theme.accent,
    '--accent-2': game.theme.accent2,
    '--i': index,
  } as CSSProperties;

  const play = (): void => {
    if (!interactive) return;
    sfx.tap();
    onPlay?.(game);
  };

  return (
    <article
      className={`game-card reveal ${interactive ? 'active' : 'showcase'}`}
      style={style}
      aria-label={game.name}
      onClick={interactive ? play : undefined}
    >
      <span className="card-badge live">Active</span>
      <span className="card-ring" aria-hidden="true" />
      <div className="card-inner">
        <div className="card-art">
          {artPath && !artFailed ? (
            <img
              src={artPath}
              alt=""
              width="768"
              height="768"
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              onError={() => setArtFailed(true)}
            />
          ) : (
            <HubArtFallback />
          )}
          <span className="card-fx" aria-hidden="true">
            {SPARKLES.map((s, i) => (
              <i key={i} style={sparkleStyle(s, i, index)} />
            ))}
          </span>
        </div>
        <h2 className="card-title">{game.name}</h2>
        <p className="card-tagline">{game.tagline}</p>
        {interactive ? (
          <button
            type="button"
            className="btn card-play"
            onClick={(event) => {
              event.stopPropagation();
              play();
            }}
          >
            PLAY NOW
          </button>
        ) : (
          <div className="soon-label">ASK A HOST FOR THE ROOM CODE</div>
        )}
      </div>
    </article>
  );
}
