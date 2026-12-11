import React, { useEffect, useState } from 'react';
import { baffAudio } from '../../utils/baffAudio';

interface GameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
}

type IdolCrew = 'squid-sisters' | 'off-the-hook' | 'deep-cut';
type TileState = 'neutral' | 'player' | 'horsey';

const CREWS: {
  id: IdolCrew;
  name: string;
  members: string;
  colorClass: string;
  specialName: string;
}[] = [
  {
    id: 'squid-sisters',
    name: 'Squid Sisters',
    members: 'Callie & Marie',
    colorClass: 'bg-[#DB2777] border-[#F472B6]',
    specialName: 'Calamari Cross-Splat',
  },
  {
    id: 'off-the-hook',
    name: 'Off the Hook',
    members: 'Pearl & Marina',
    colorClass: 'bg-[#0D9488] border-[#2DD4BF]',
    specialName: 'Killer Wail Row Sweep',
  },
  {
    id: 'deep-cut',
    name: 'Deep Cut',
    members: 'Shiver, Frye & Big Man',
    colorClass: 'bg-[#4F46E5] border-[#818CF8]',
    specialName: 'Big Man Ink Bomb',
  },
];

const SIZE = 6;

export const SplatoonTurfGame: React.FC<GameProps> = ({ bestScore, onSaveScore }) => {
  const [phase, setPhase] = useState<'TITLE_MENU' | 'PLAYING' | 'GAME_OVER'>('TITLE_MENU');
  const [crew, setCrew] = useState<IdolCrew>('squid-sisters');
  const [grid, setGrid] = useState<TileState[]>(Array(SIZE * SIZE).fill('neutral'));
  const [timeLeft, setTimeLeft] = useState(25);
  const [specialCharge, setSpecialCharge] = useState(0);
  const [splatsCount, setSplatsCount] = useState(0);
  const [finalScore, setFinalScore] = useState(0);

  const selectedCrew = CREWS.find((c) => c.id === crew) || CREWS[0];

  const playerCount = grid.filter((t) => t === 'player').length;
  const horseyCount = grid.filter((t) => t === 'horsey').length;
  const playerPct = Math.round((playerCount / (SIZE * SIZE)) * 100);
  const horseyPct = Math.round((horseyCount / (SIZE * SIZE)) * 100);

  const startGame = () => {
    baffAudio.playArcadeHit(520);
    setGrid(Array(SIZE * SIZE).fill('neutral'));
    setTimeLeft(25);
    setSpecialCharge(0);
    setSplatsCount(0);
    setFinalScore(0);
    setPhase('PLAYING');
  };

  // Match countdown
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(timer);
          setPhase('GAME_OVER');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // AI Horsey Sauce bots painting tiles
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const ai = window.setInterval(() => {
      setGrid((prev) => {
        const next = [...prev];
        const center = Math.floor(Math.random() * (SIZE * SIZE));
        next[center] = 'horsey';
        const r = Math.floor(center / SIZE);
        const c = center % SIZE;
        const neighborOffsets = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ];
        const [dr, dc] = neighborOffsets[Math.floor(Math.random() * neighborOffsets.length)];
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) {
          next[nr * SIZE + nc] = 'horsey';
        }
        return next;
      });
    }, 520);
    return () => window.clearInterval(ai);
  }, [phase]);

  useEffect(() => {
    if (phase === 'GAME_OVER') {
      const won = playerPct >= horseyPct;
      const computed = playerPct * 25 + splatsCount * 10 + (won ? 400 : 0);
      setFinalScore(computed);
      onSaveScore(computed);
      if (won) {
        baffAudio.playRoastBeefHorn();
      } else {
        baffAudio.playBassFart();
      }
    }
  }, [phase, playerPct, horseyPct, splatsCount, onSaveScore]);

  const paintTile = (index: number) => {
    if (phase !== 'PLAYING') return;
    baffAudio.playWetSplat();
    setSplatsCount((c) => c + 1);
    setSpecialCharge((s) => Math.min(100, s + 15));
    setGrid((prev) => {
      const next = [...prev];
      next[index] = 'player';
      return next;
    });
  };

  const activateSpecial = () => {
    if (phase !== 'PLAYING' || specialCharge < 100) return;
    baffAudio.playRoastBeefHorn();
    setSpecialCharge(0);
    setSplatsCount((c) => c + 6);
    setGrid((prev) => {
      const next = [...prev];
      if (crew === 'squid-sisters') {
        // Plus cross across center
        for (let i = 0; i < SIZE; i++) {
          next[2 * SIZE + i] = 'player';
          next[i * SIZE + 2] = 'player';
        }
      } else if (crew === 'off-the-hook') {
        // Two full rows
        const rowA = Math.floor(Math.random() * SIZE);
        const rowB = (rowA + 2) % SIZE;
        for (let c = 0; c < SIZE; c++) {
          next[rowA * SIZE + c] = 'player';
          next[rowB * SIZE + c] = 'player';
        }
      } else {
        // 3x3 Big Man splash
        const sr = 1 + Math.floor(Math.random() * (SIZE - 2));
        const sc = 1 + Math.floor(Math.random() * (SIZE - 2));
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            next[(sr + dr) * SIZE + (sc + dc)] = 'player';
          }
        }
      }
      return next;
    });
  };

  return (
    <div className="bg-[#1C1816] border border-white/10 rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h3 className="font-display text-3xl font-bold text-[#F7F3EE]">
            Ink &amp; Horsey Sauce Turf Clash (Splatoon Edition)
          </h3>
          <p className="text-sm text-[#B8ACA2] mt-1">
            Claim more Kong Studios courtyard tiles than the rogue Horsey Sauce bots in 25 seconds.
          </p>
        </div>
        <div className="flex items-center gap-6 font-mono text-sm tabular-nums">
          <div>
            <span className="text-[#877B72] block text-xs">Your Turf</span>
            <span className="text-[#F59E0B] font-bold text-lg">{playerPct}%</span>
          </div>
          <div>
            <span className="text-[#877B72] block text-xs">Timer</span>
            <span className="text-[#F7F3EE] font-bold text-lg">{timeLeft}s</span>
          </div>
          <div>
            <span className="text-[#877B72] block text-xs">Best</span>
            <span className="text-[#F7F3EE] font-bold text-lg">{bestScore}</span>
          </div>
        </div>
      </div>

      {phase === 'TITLE_MENU' && (
        <div className="py-8 max-w-2xl mx-auto space-y-6 text-center">
          <p className="text-sm text-[#D6CBC2]">
            Choose your Splatoon crew before entering the courtyard:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            {CREWS.map((c) => {
              const active = crew === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCrew(c.id)}
                  className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#26201D] border-[#F59E0B]'
                      : 'bg-[#110F0E] border-white/10 hover:border-white/25'
                  }`}
                >
                  <p className="font-display text-xl font-bold text-[#F7F3EE]">{c.name}</p>
                  <p className="text-xs text-[#B8ACA2]">{c.members}</p>
                  <p className="mt-2 font-mono text-[11px] text-[#F59E0B]">
                    Special: {c.specialName}
                  </p>
                </button>
              );
            })}
          </div>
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
          <div className="lg:col-span-7">
            <div className="grid grid-cols-6 gap-2 bg-[#110F0E] p-3 rounded-lg border border-white/10">
              {grid.map((tile, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => paintTile(idx)}
                  aria-label={`Turf tile ${idx + 1}`}
                  className={`aspect-square rounded-md border transition-transform active:scale-95 cursor-pointer ${
                    tile === 'player'
                      ? selectedCrew.colorClass
                      : tile === 'horsey'
                      ? 'bg-[#F59E0B]/80 border-[#FDE68A]'
                      : 'bg-[#221D1A] border-white/10 hover:border-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 bg-[#110F0E] border border-white/10 rounded-lg p-5">
            <div>
              <div className="flex justify-between text-xs text-[#B8ACA2] mb-1.5 font-mono tabular-nums">
                <span>{selectedCrew.name}: {playerPct}%</span>
                <span>Horsey Sauce: {horseyPct}%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-[#26201D] overflow-hidden flex">
                <div
                  className="bg-[#DB2777] transition-all"
                  style={{ width: `${playerPct}%` }}
                />
                <div
                  className="bg-[#F59E0B] ml-auto transition-all"
                  style={{ width: `${horseyPct}%` }}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-white/10">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-[#D6CBC2]">{selectedCrew.specialName}</span>
                <span className="font-mono text-[#F59E0B] tabular-nums">{specialCharge}%</span>
              </div>
              <button
                type="button"
                disabled={specialCharge < 100}
                onClick={activateSpecial}
                className={`w-full py-3 rounded-md text-sm font-semibold transition-colors ${
                  specialCharge >= 100
                    ? 'bg-[#F59E0B] hover:bg-[#d97706] text-[#110F0E] cursor-pointer'
                    : 'bg-[#26201D] text-[#6B615A] cursor-not-allowed'
                }`}
              >
                {specialCharge >= 100 ? `Trigger ${selectedCrew.specialName}` : 'Splat More Tiles to Charge'}
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'GAME_OVER' && (
        <div className="py-10 text-center max-w-xl mx-auto space-y-4">
          <p className="font-mono text-xs text-[#F59E0B]">
            {playerPct >= horseyPct ? 'TURF VICTORY · ARBY’S SAUCE CLEANSED' : 'HORSEY SAUCE FLOODED THE STUDIO'}
          </p>
          <p className="font-display text-4xl font-bold text-[#F7F3EE] tabular-nums">
            Final Score: {finalScore}
          </p>
          <p className="text-sm text-[#B8ACA2]">
            {selectedCrew.name} painted {playerPct}% vs. Horsey Sauce {horseyPct}%.
          </p>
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
