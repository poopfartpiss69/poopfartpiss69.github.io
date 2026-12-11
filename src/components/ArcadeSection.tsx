import React, { useEffect, useState } from 'react';
import { MatanBooksGame } from './games/MatanBooksGame';
import { KongStudiosGame } from './games/KongStudiosGame';
import { SplatoonTurfGame } from './games/SplatoonTurfGame';
import { StreamerPRGame } from './games/StreamerPRGame';
import { PoliticalNonsenseGame } from './games/PoliticalNonsenseGame';

type GameId = 'matan' | 'gorillaz' | 'splatoon' | 'streaming' | 'political';

const HIGH_SCORES_KEY = 'arbys_takeover_high_scores_v1';

const GAME_TABS: { id: GameId; label: string }[] = [
  { id: 'matan', label: '01. Name 10 Books' },
  { id: 'gorillaz', label: '02. Kong Eviction' },
  { id: 'splatoon', label: '03. Turf Clash' },
  { id: 'streaming', label: '04. PR Control Room' },
  { id: 'political', label: '05. Dodge Questions' },
];

export const ArcadeSection: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameId>('matan');
  const [highScores, setHighScores] = useState<Record<GameId, number>>({
    matan: 0,
    gorillaz: 0,
    splatoon: 0,
    streaming: 0,
    political: 0,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Record<GameId, number>>;
        setHighScores((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateBestScore = (gameId: GameId, score: number) => {
    setHighScores((prev) => {
      if (score <= prev[gameId]) return prev;
      const next = { ...prev, [gameId]: score };
      try {
        localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <section id="arcade" className="py-16 sm:py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-[#F59E0B]">
              05. Standalone Festival Arcade
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#F7F3EE]">
              Five Playable Festival Mini-Games
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B8ACA2] max-w-2xl">
              Switch between all five standalone games below. Personal high scores are saved locally in your browser.
            </p>
          </div>
        </div>

        {/* 5-Game Selector Bar */}
        <div
          role="tablist"
          aria-label="Select festival mini-game"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#1C1816] border border-white/10 rounded-lg mb-8 w-fit"
        >
          {GAME_TABS.map((tab) => {
            const active = activeGame === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGame(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#D92323] text-white'
                    : 'text-[#B8ACA2] hover:text-[#F7F3EE] hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Mini-Game Viewport */}
        {activeGame === 'matan' && (
          <MatanBooksGame
            bestScore={highScores.matan}
            onSaveScore={(s) => updateBestScore('matan', s)}
          />
        )}
        {activeGame === 'gorillaz' && (
          <KongStudiosGame
            bestScore={highScores.gorillaz}
            onSaveScore={(s) => updateBestScore('gorillaz', s)}
          />
        )}
        {activeGame === 'splatoon' && (
          <SplatoonTurfGame
            bestScore={highScores.splatoon}
            onSaveScore={(s) => updateBestScore('splatoon', s)}
          />
        )}
        {activeGame === 'streaming' && (
          <StreamerPRGame
            bestScore={highScores.streaming}
            onSaveScore={(s) => updateBestScore('streaming', s)}
          />
        )}
        {activeGame === 'political' && (
          <PoliticalNonsenseGame
            bestScore={highScores.political}
            onSaveScore={(s) => updateBestScore('political', s)}
          />
        )}
      </div>
    </section>
  );
};
