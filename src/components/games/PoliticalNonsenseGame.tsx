import React, { useEffect, useState } from 'react';
import { baffAudio } from '../../utils/baffAudio';

interface GameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
}

type LeaderId = 'trump' | 'big-yahu' | 'stalin' | 'putin';

interface LeaderOption {
  id: LeaderId;
  name: string;
  tagline: string;
}

interface ToughPrompt {
  reporterQuestion: string;
  hardTruth: string;
  nonsenseAnswers: string[];
  factualTrap: string;
}

const LEADERS: LeaderOption[] = [
  { id: 'trump', name: 'Donald Trump', tagline: 'Grade-A Tangent Weaver' },
  { id: 'big-yahu', name: 'Big Yahu', tagline: 'Red Poster-Board Tactician' },
  { id: 'stalin', name: 'Joseph Stalin', tagline: 'Curly Fry Commissar' },
  { id: 'putin', name: 'Vladimir Putin', tagline: '11th-Century Lore Dropper' },
];

const QUESTIONS: ToughPrompt[] = [
  {
    reporterQuestion:
      'Explain the exact fiscal impact of leasing Kong Studios without 2-D’s signature.',
    hardTruth: 'AUDIT INCOMING',
    nonsenseAnswers: [
      'Nobody talks about the curly fries anymore—frankly, the horsey sauce is a total disaster and everyone agrees.',
      'Look at this giant red poster board of a Beef ’n Cheddar. That proves everything.',
    ],
    factualTrap: 'According to Section 4 of the lease, Murdoc forged the signature illegally.',
  },
  {
    reporterQuestion:
      'Can you reconcile your macroeconomic platform with $420,000 backstage roast beef passes?',
    hardTruth: 'CBO MATH CHECK',
    nonsenseAnswers: [
      'In the year 1066, Prince Yaroslav invented the Jamocha Shake, which makes this question irrelevant.',
      'We are redistributing the lukewarm Arby’s sauce packets equally among all comrades.',
    ],
    factualTrap: 'The pricing is completely unbacked and mathematically indefensible.',
  },
  {
    reporterQuestion:
      'How do you respond to health inspectors finding Asmongold inside the storm drain?',
    hardTruth: 'HEALTH CODE SUBPOENA',
    nonsenseAnswers: [
      'He’s doing tremendous work down there. Tremendous. Some say the best sewer rat they’ve ever seen.',
      'I drew a circle around the storm drain with a Sharpie. Problem permanently solved.',
    ],
    factualTrap: 'That violates twelve municipal sanitation ordinances immediately.',
  },
  {
    reporterQuestion:
      'Why did you book Sombr, Dax, and Tom MacDonald for $0.03 clearance slots?',
    hardTruth: 'BOOKING RECEIPT',
    nonsenseAnswers: [
      'Have you seen Rod Wave fry mozzarella sticks? Pure cinema. Next question, you are fake news.',
      'We have erased their names from the festival poster. Who are you even talking about?',
    ],
    factualTrap: 'Ticket demand was zero so they were bundled together for three pennies.',
  },
];

export const PoliticalNonsenseGame: React.FC<GameProps> = ({ bestScore, onSaveScore }) => {
  const [phase, setPhase] = useState<'TITLE_MENU' | 'DODGE' | 'ANSWER' | 'GAME_OVER'>('TITLE_MENU');
  const [leader, setLeader] = useState<LeaderId>('trump');
  const [qIndex, setQIndex] = useState(0);
  const [lane, setLane] = useState(1); // 0, 1, 2
  const [projectileRow, setProjectileRow] = useState(0);
  const [dangerLanes, setDangerLanes] = useState<number[]>([0, 2]);
  const [dodgeTicksLeft, setDodgeTicksLeft] = useState(6);
  const [delusion, setDelusion] = useState(100);
  const [score, setScore] = useState(0);
  const [statusNote, setStatusNote] = useState('');

  const currentQ = QUESTIONS[qIndex];
  const selectedLeader = LEADERS.find((l) => l.id === leader) || LEADERS[0];

  const startGame = () => {
    baffAudio.playArcadeHit(450);
    setQIndex(0);
    setLane(1);
    setProjectileRow(0);
    setDangerLanes([0, 2]);
    setDodgeTicksLeft(6);
    setDelusion(100);
    setScore(0);
    setStatusNote('Dodge the incoming factual question to reach the microphone!');
    setPhase('DODGE');
  };

  // Dodge phase loop
  useEffect(() => {
    if (phase !== 'DODGE') return;
    const timer = window.setInterval(() => {
      setProjectileRow((row) => {
        if (row >= 3) {
          // Check collision on bottom row
          if (dangerLanes.includes(lane)) {
            baffAudio.playWetSplat();
            setDelusion((d) => Math.max(0, d - 22));
            setStatusNote('Ouch! A hard fact grazed your podium (-22% Delusion).');
          } else {
            baffAudio.playArcadeHit(600);
            setScore((s) => s + 100);
            setStatusNote('Dodged the truth cleanly! (+100 pts)');
          }

          setDodgeTicksLeft((left) => {
            if (left <= 1) {
              setPhase('ANSWER');
              return 0;
            }
            return left - 1;
          });

          // Pick 2 random danger lanes for next wave
          const safeLane = Math.floor(Math.random() * 3);
          setDangerLanes([0, 1, 2].filter((l) => l !== safeLane));
          return 0;
        }
        return row + 1;
      });
    }, 320);

    return () => window.clearInterval(timer);
  }, [phase, dangerLanes, lane]);

  useEffect(() => {
    if (phase === 'DODGE' && delusion <= 0) {
      baffAudio.playBassFart();
      setPhase('GAME_OVER');
    }
  }, [phase, delusion]);

  useEffect(() => {
    if (phase === 'GAME_OVER') {
      onSaveScore(score);
    }
  }, [phase, score, onSaveScore]);

  const pickAnswer = (isNonsense: boolean) => {
    if (phase !== 'ANSWER') return;
    if (isNonsense) {
      baffAudio.playRoastBeefHorn();
      setScore((s) => s + 250);
      setDelusion((d) => Math.min(100, d + 10));
      setStatusNote('Pure nonsense! The crowd cheered and the reporter gave up (+250 pts).');
    } else {
      baffAudio.playBassFart();
      setDelusion((d) => Math.max(0, d - 40));
      setStatusNote('You accidentally answered honestly! Crowd booing (-40% Delusion).');
    }

    if (qIndex + 1 >= QUESTIONS.length || (!isNonsense && delusion - 40 <= 0)) {
      setPhase('GAME_OVER');
    } else {
      setQIndex((idx) => idx + 1);
      setProjectileRow(0);
      setDodgeTicksLeft(5);
      setPhase('DODGE');
    }
  };

  return (
    <div className="bg-[#1C1816] border border-white/10 rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h3 className="font-display text-3xl font-bold text-[#F7F3EE]">
            Dodge the Tough Question (Political Nonsense Simulator)
          </h3>
          <p className="text-sm text-[#B8ACA2] mt-1">
            Dodge factual bullets at the podium, then deliver completely unhinged Arby&apos;s nonsense.
          </p>
        </div>
        <div className="flex items-center gap-6 font-mono text-sm tabular-nums">
          <div>
            <span className="text-[#877B72] block text-xs">Delusion</span>
            <span className={`font-bold text-lg ${delusion <= 35 ? 'text-[#D92323]' : 'text-[#F59E0B]'}`}>
              {delusion}%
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
        <div className="py-8 max-w-2xl mx-auto space-y-6 text-center">
          <p className="text-sm text-[#D6CBC2]">Select your speaker for The Meat Locker press conference:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {LEADERS.map((l) => {
              const active = leader === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLeader(l.id)}
                  className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#26201D] border-[#F59E0B]'
                      : 'bg-[#110F0E] border-white/10 hover:border-white/25'
                  }`}
                >
                  <p className="font-display text-2xl font-bold text-[#F7F3EE]">{l.name}</p>
                  <p className="text-xs text-[#B8ACA2]">{l.tagline}</p>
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

      {phase === 'DODGE' && (
        <div className="pt-6 space-y-5">
          <div className="bg-[#110F0E] border border-white/10 rounded-lg p-4 flex flex-wrap justify-between gap-2">
            <p className="text-sm text-[#F59E0B]">{statusNote}</p>
            <span className="font-mono text-xs text-[#B8ACA2] tabular-nums">
              Round {qIndex + 1}/{QUESTIONS.length} · Waves left: {dodgeTicksLeft}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-[#110F0E] p-4 rounded-lg border border-white/10">
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2].map((col) => {
                const isPlayer = row === 3 && lane === col;
                const isBullet = row === projectileRow && dangerLanes.includes(col);
                return (
                  <div
                    key={`${row}-${col}`}
                    className={`h-14 rounded-md border flex items-center justify-center text-xs font-mono text-center px-2 ${
                      isPlayer && isBullet
                        ? 'bg-[#D92323] border-white text-white font-bold'
                        : isPlayer
                        ? 'bg-[#F59E0B] border-[#FDE68A] text-[#110F0E] font-bold'
                        : isBullet
                        ? 'bg-[#D92323]/30 border-[#D92323] text-[#FCA5A5]'
                        : 'bg-[#191513] border-white/10 text-[#5C534C]'
                    }`}
                  >
                    {isPlayer
                      ? selectedLeader.name
                      : isBullet
                      ? currentQ.hardTruth
                      : '·'}
                  </div>
                );
              })
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {['Left Lane', 'Center Lane', 'Right Lane'].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setLane(idx)}
                className={`py-3 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                  lane === idx
                    ? 'bg-[#F59E0B] text-[#110F0E]'
                    : 'bg-[#26201D] hover:bg-[#322A26] text-[#F7F3EE]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'ANSWER' && (
        <div className="pt-6 space-y-5 max-w-2xl mx-auto">
          <div className="bg-[#110F0E] border border-white/10 rounded-lg p-5">
            <p className="font-mono text-xs text-[#F59E0B]">
              JOURNALIST QUESTION ({qIndex + 1} / {QUESTIONS.length})
            </p>
            <p className="mt-2 text-lg font-semibold text-[#F7F3EE]">
              &ldquo;{currentQ.reporterQuestion}&rdquo;
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs text-[#B8ACA2]">
              Pick your {selectedLeader.name} response (avoid answering with actual facts!):
            </p>
            <button
              type="button"
              onClick={() => pickAnswer(true)}
              className="w-full text-left p-4 rounded-lg bg-[#26201D] hover:border-[#F59E0B] border border-white/15 text-sm text-[#F7F3EE] cursor-pointer transition-colors"
            >
              {currentQ.nonsenseAnswers[0]}
            </button>
            <button
              type="button"
              onClick={() => pickAnswer(false)}
              className="w-full text-left p-4 rounded-lg bg-[#26201D] hover:border-[#F59E0B] border border-white/15 text-sm text-[#F7F3EE] cursor-pointer transition-colors"
            >
              {currentQ.factualTrap}
            </button>
            <button
              type="button"
              onClick={() => pickAnswer(true)}
              className="w-full text-left p-4 rounded-lg bg-[#26201D] hover:border-[#F59E0B] border border-white/15 text-sm text-[#F7F3EE] cursor-pointer transition-colors"
            >
              {currentQ.nonsenseAnswers[1]}
            </button>
          </div>
        </div>
      )}

      {phase === 'GAME_OVER' && (
        <div className="py-10 text-center max-w-xl mx-auto space-y-4">
          <p className="font-mono text-xs text-[#F59E0B]">
            {delusion > 0 ? 'PRESS CONFERENCE SURVIVED · ZERO ANSWERS GIVEN' : 'TRAPPED BY BASIC FACTS'}
          </p>
          <p className="font-display text-4xl font-bold text-[#F7F3EE] tabular-nums">
            Final Score: {score}
          </p>
          <p className="text-sm text-[#B8ACA2]">
            {selectedLeader.name} left the Kong Studios Meat Locker with {delusion}% Crowd Delusion intact.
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
