import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { baffAudio } from '../../utils/baffAudio';

interface GameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
}

interface Coord {
  x: number;
  y: number;
}

interface BandmateEnemy {
  id: '2-D' | 'Russel' | 'Noodle';
  x: number;
  y: number;
  dx: number;
  dy: number;
}

const COLS = 6;
const ROWS = 4;

function randomFreeCell(exclude: Coord[]): Coord {
  for (let attempt = 0; attempt < 30; attempt++) {
    const x = Math.floor(Math.random() * COLS);
    const y = Math.floor(Math.random() * ROWS);
    if (!exclude.some((c) => c.x === x && c.y === y)) {
      return { x, y };
    }
  }
  return { x: 2, y: 1 };
}

export const KongStudiosGame: React.FC<GameProps> = ({ bestScore, onSaveScore }) => {
  const [phase, setPhase] = useState<'TITLE_MENU' | 'PLAYING' | 'GAME_OVER'>('TITLE_MENU');
  const [murdoc, setMurdoc] = useState<Coord>({ x: 0, y: 2 });
  const [fryer, setFryer] = useState<Coord>({ x: 4, y: 1 });
  const [enemies, setEnemies] = useState<BandmateEnemy[]>([
    { id: '2-D', x: 5, y: 0, dx: -1, dy: 0 },
    { id: 'Russel', x: 3, y: 3, dx: 0, dy: -1 },
    { id: 'Noodle', x: 2, y: 0, dx: 1, dy: 1 },
  ]);
  const [score, setScore] = useState(0);
  const [power, setPower] = useState(100);
  const [caughtBy, setCaughtBy] = useState<string | null>(null);

  const startGame = () => {
    baffAudio.playArcadeHit(400);
    setMurdoc({ x: 0, y: 2 });
    setFryer({ x: 4, y: 1 });
    setEnemies([
      { id: '2-D', x: 5, y: 0, dx: -1, dy: 0 },
      { id: 'Russel', x: 3, y: 3, dx: 0, dy: -1 },
      { id: 'Noodle', x: 2, y: 0, dx: 1, dy: 1 },
    ]);
    setScore(0);
    setPower(100);
    setCaughtBy(null);
    setPhase('PLAYING');
  };

  const moveMurdoc = useCallback(
    (dx: number, dy: number) => {
      if (phase !== 'PLAYING') return;
      setMurdoc((prev) => {
        const nx = Math.max(0, Math.min(COLS - 1, prev.x + dx));
        const ny = Math.max(0, Math.min(ROWS - 1, prev.y + dy));
        return { x: nx, y: ny };
      });
    },
    [phase]
  );

  // Keyboard support
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        moveMurdoc(0, -1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        moveMurdoc(0, 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveMurdoc(-1, 0);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveMurdoc(1, 0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, moveMurdoc]);

  // Check fryer pickup
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    if (murdoc.x === fryer.x && murdoc.y === fryer.y) {
      baffAudio.playArcadeHit(620);
      setScore((s) => s + 150);
      setPower((p) => Math.min(100, p + 35));
      setFryer(randomFreeCell([murdoc, ...enemies]));
    }
  }, [murdoc, fryer, enemies, phase]);

  // Enemy patrol & power drain loop
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const tick = window.setInterval(() => {
      setEnemies((prevEnemies) =>
        prevEnemies.map((enemy) => {
          let nx = enemy.x + enemy.dx;
          let ny = enemy.y + enemy.dy;
          let ndx = enemy.dx;
          let ndy = enemy.dy;

          if (nx < 0 || nx >= COLS) {
            ndx = -ndx;
            nx = Math.max(0, Math.min(COLS - 1, enemy.x + ndx));
          }
          if (ny < 0 || ny >= ROWS) {
            ndy = -ndy;
            ny = Math.max(0, Math.min(ROWS - 1, enemy.y + ndy));
          }
          return { ...enemy, x: nx, y: ny, dx: ndx, dy: ndy };
        })
      );
      setScore((s) => s + 10);
      setPower((p) => Math.max(0, p - 4));
    }, 550);

    return () => window.clearInterval(tick);
  }, [phase]);

  // Collision & power loss check
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const hit = enemies.find((e) => e.x === murdoc.x && e.y === murdoc.y);
    if (hit) {
      baffAudio.playBassFart();
      setCaughtBy(
        `${hit.id} found out Murdoc leased Kong Studios to Rod Wave!`
      );
      setPhase('GAME_OVER');
      return;
    }
    if (power <= 0) {
      baffAudio.playWetSplat();
      setCaughtBy('The unauthorized Arby’s deep fryers lost power!');
      setPhase('GAME_OVER');
    }
  }, [enemies, murdoc, power, phase]);

  useEffect(() => {
    if (phase === 'GAME_OVER') {
      onSaveScore(score);
    }
  }, [phase, score, onSaveScore]);

  return (
    <div className="bg-[#1C1816] border border-white/10 rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h3 className="font-display text-3xl font-bold text-[#F7F3EE]">
            Kong Studios Eviction Dodge (Gorillaz Edition)
          </h3>
          <p className="text-sm text-[#B8ACA2] mt-1">
            Play as Murdoc hauling Arby&apos;s fryer fuel while dodging 2-D, Russel, and Noodle in the hallways.
          </p>
        </div>
        <div className="flex items-center gap-6 font-mono text-sm tabular-nums">
          <div>
            <span className="text-[#877B72] block text-xs">Fryer Power</span>
            <span className={`font-bold text-lg ${power <= 30 ? 'text-[#D92323]' : 'text-[#F59E0B]'}`}>
              {power}%
            </span>
          </div>
          <div>
            <span className="text-[#877B72] block text-xs">Score</span>
            <span className="text-[#F7F3EE] font-bold text-lg">{score}</span>
          </div>
          <div>
            <span className="text-[#877B72] block text-xs">Best</span>
            <span className="text-[#F7F3EE] font-bold text-lg">{bestScore}</span>
          </div>
        </div>
      </div>

      {phase === 'TITLE_MENU' && (
        <div className="py-10 text-center max-w-xl mx-auto space-y-5">
          <p className="text-base text-[#D6CBC2] leading-relaxed">
            Use WASD, Arrow Keys, or tap adjacent hallway tiles to move Murdoc. Grab glowing Fryer Fuel cells (+150 pts &amp; +35% power) and never bump into 2-D, Russel, or Noodle.
          </p>
          <button
            type="button"
            onClick={startGame}
            className="px-6 py-3 rounded-md bg-[#D92323] hover:bg-[#b81c1c] text-white font-semibold text-sm cursor-pointer"
          >
            Start Game
          </button>
        </div>
      )}

      {phase === 'PLAYING' && (
        <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <div className="grid grid-cols-6 gap-2 bg-[#110F0E] p-3 rounded-lg border border-white/10">
              {Array.from({ length: ROWS * COLS }).map((_, index) => {
                const x = index % COLS;
                const y = Math.floor(index / COLS);
                const isMurdoc = murdoc.x === x && murdoc.y === y;
                const isFryer = fryer.x === x && fryer.y === y;
                const enemy = enemies.find((e) => e.x === x && e.y === y);
                const isAdjacent =
                  Math.abs(murdoc.x - x) + Math.abs(murdoc.y - y) === 1;

                return (
                  <button
                    key={`${x}-${y}`}
                    type="button"
                    onClick={() => {
                      if (isAdjacent) {
                        moveMurdoc(x - murdoc.x, y - murdoc.y);
                      }
                    }}
                    className={`aspect-square rounded-md border flex flex-col items-center justify-center text-xs font-mono transition-colors ${
                      isMurdoc
                        ? 'bg-[#15803D] border-[#4ADE80] text-white font-bold'
                        : enemy
                        ? 'bg-[#D92323] border-[#FCA5A5] text-white font-bold'
                        : isFryer
                        ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#F59E0B] font-bold'
                        : isAdjacent
                        ? 'bg-[#26201D] border-white/25 hover:border-[#F59E0B] cursor-pointer text-[#877B72]'
                        : 'bg-[#191513] border-white/10 text-[#5C534C]'
                    }`}
                  >
                    {isMurdoc ? (
                      <span>MURDOC</span>
                    ) : enemy ? (
                      <span>{enemy.id}</span>
                    ) : isFryer ? (
                      <span>FRYER</span>
                    ) : (
                      <span>·</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center gap-3 bg-[#110F0E] border border-white/10 rounded-lg p-5">
            <p className="text-xs text-[#B8ACA2]">Hallway Controls (or WASD)</p>
            <button
              type="button"
              onClick={() => moveMurdoc(0, -1)}
              aria-label="Move up"
              className="w-12 h-12 rounded-md bg-[#26201D] hover:bg-[#D92323] flex items-center justify-center text-white cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => moveMurdoc(-1, 0)}
                aria-label="Move left"
                className="w-12 h-12 rounded-md bg-[#26201D] hover:bg-[#D92323] flex items-center justify-center text-white cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => moveMurdoc(0, 1)}
                aria-label="Move down"
                className="w-12 h-12 rounded-md bg-[#26201D] hover:bg-[#D92323] flex items-center justify-center text-white cursor-pointer"
              >
                <ArrowDown className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => moveMurdoc(1, 0)}
                aria-label="Move right"
                className="w-12 h-12 rounded-md bg-[#26201D] hover:bg-[#D92323] flex items-center justify-center text-white cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'GAME_OVER' && (
        <div className="py-10 text-center max-w-xl mx-auto space-y-4">
          <p className="font-mono text-xs text-[#D92323]">UNAUTHORIZED LEASE EXPOSED</p>
          <p className="font-display text-4xl font-bold text-[#F7F3EE] tabular-nums">
            Final Score: {score}
          </p>
          <p className="text-sm text-[#B8ACA2]">{caughtBy}</p>
          <button
            type="button"
            onClick={startGame}
            className="mt-2 px-6 py-3 rounded-md bg-[#D92323] hover:bg-[#b81c1c] text-white font-semibold text-sm cursor-pointer"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};
