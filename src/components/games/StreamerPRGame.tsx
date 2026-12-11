import React, { useEffect, useState } from 'react';
import { baffAudio } from '../../utils/baffAudio';

interface GameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
}

export const StreamerPRGame: React.FC<GameProps> = ({ bestScore, onSaveScore }) => {
  const [phase, setPhase] = useState<'TITLE_MENU' | 'PLAYING' | 'GAME_OVER'>('TITLE_MENU');
  const [brandSafety, setBrandSafety] = useState(100);
  const [hasanRant, setHasanRant] = useState(20);
  const [asmonStench, setAsmonStench] = useState(15);
  const [plainrockSmash, setPlainrockSmash] = useState(10);
  const [timeLeft, setTimeLeft] = useState(35);
  const [score, setScore] = useState(0);
  const [logLine, setLogLine] = useState('Ludwig: "Guys please, the Red Bull rep is watching."');

  const startGame = () => {
    baffAudio.playArcadeHit(480);
    setBrandSafety(100);
    setHasanRant(20);
    setAsmonStench(15);
    setPlainrockSmash(10);
    setTimeLeft(35);
    setScore(0);
    setLogLine('Ludwig: "Stay calm, keep the stream advertiser-friendly!"');
    setPhase('PLAYING');
  };

  useEffect(() => {
    if (phase !== 'PLAYING') return;

    const tick = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(tick);
          baffAudio.playRoastBeefHorn();
          setPhase('GAME_OVER');
          return 0;
        }
        return t - 1;
      });

      const nextHasan = Math.min(100, hasanRant + 9 + Math.floor(Math.random() * 8));
      const nextAsmon = Math.min(100, asmonStench + 8 + Math.floor(Math.random() * 7));
      const nextPlainrock = Math.min(100, plainrockSmash + 10 + Math.floor(Math.random() * 8));

      setHasanRant(nextHasan);
      setAsmonStench(nextAsmon);
      setPlainrockSmash(nextPlainrock);

      let drain = 1;
      if (nextHasan >= 75) drain += 7;
      if (nextAsmon >= 75) drain += 6;
      if (nextPlainrock >= 75) drain += 8;

      setBrandSafety((bs) => {
        const updated = Math.max(0, bs - drain);
        if (updated <= 0) {
          baffAudio.playBassFart();
          setPhase('GAME_OVER');
        }
        return updated;
      });

      setScore((s) => s + 25);
    }, 1000);

    return () => window.clearInterval(tick);
  }, [phase, hasanRant, asmonStench, plainrockSmash]);

  useEffect(() => {
    if (phase === 'GAME_OVER') {
      onSaveScore(score);
    }
  }, [phase, score, onSaveScore]);

  const muteHasan = () => {
    if (phase !== 'PLAYING') return;
    baffAudio.playArcadeHit(520);
    setHasanRant(0);
    setBrandSafety((b) => Math.min(100, b + 5));
    setScore((s) => s + 60);
    setLogLine('Muted Hasan mid-sentence and played upbeat copyright-free jazz.');
  };

  const sprayFebreze = () => {
    if (phase !== 'PLAYING') return;
    baffAudio.playWetSplat();
    setAsmonStench(0);
    setBrandSafety((b) => Math.min(100, b + 5));
    setScore((s) => s + 60);
    setLogLine('Sprayed industrial Febreze at Asmongold’s storm drain.');
  };

  const swapConsole = () => {
    if (phase !== 'PLAYING') return;
    baffAudio.playArcadeHit(660);
    setPlainrockSmash(0);
    setBrandSafety((b) => Math.min(100, b + 6));
    setScore((s) => s + 75);
    setLogLine('Swapped Plainrock124’s sponsor MacBook with a cheap foam prop.');
  };

  return (
    <div className="bg-[#1C1816] border border-white/10 rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h3 className="font-display text-3xl font-bold text-[#F7F3EE]">
            PR Nightmare Control Room (Streamer Edition)
          </h3>
          <p className="text-sm text-[#B8ACA2] mt-1">
            Play as Ludwig stopping Hasan, Asmongold, and Plainrock124 from torching the sponsor deal.
          </p>
        </div>
        <div className="flex items-center gap-6 font-mono text-sm tabular-nums">
          <div>
            <span className="text-[#877B72] block text-xs">Brand Safety</span>
            <span className={`font-bold text-lg ${brandSafety <= 35 ? 'text-[#D92323]' : 'text-[#F59E0B]'}`}>
              {brandSafety}%
            </span>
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
        <div className="py-10 text-center max-w-xl mx-auto space-y-5">
          <p className="text-base text-[#D6CBC2] leading-relaxed">
            Keep Brand Safety above 0% for 35 seconds. Whenever Hasan’s rant meter, Asmongold’s sewer stench, or Plainrock124’s hammer meter hits 75%+, sponsors start pulling funds!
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
        <div className="pt-6 space-y-5">
          <div className="bg-[#110F0E] border border-white/10 rounded-lg p-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-[#F59E0B] font-medium">{logLine}</p>
            <span className="font-mono text-xs text-[#F7F3EE] tabular-nums">Score: {score}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Hasan */}
            <div className="bg-[#110F0E] border border-white/10 rounded-lg p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex justify-between items-baseline">
                  <h4 className="font-display text-2xl font-bold text-[#F7F3EE]">Hasan</h4>
                  <span className="font-mono text-sm text-[#F59E0B] tabular-nums">{hasanRant}%</span>
                </div>
                <p className="text-xs text-[#B8ACA2] mt-1">
                  Delivering a 40-minute geopolitical rant over an Arby’s ad read.
                </p>
                <div className="mt-3 h-2.5 bg-[#26201D] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${hasanRant >= 75 ? 'bg-[#D92323]' : 'bg-[#F59E0B]'}`}
                    style={{ width: `${hasanRant}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={muteHasan}
                className="w-full py-2.5 rounded-md bg-[#26201D] hover:bg-[#D92323] text-white text-xs font-semibold cursor-pointer"
              >
                Mute Mic &amp; Play Jazz
              </button>
            </div>

            {/* Asmongold */}
            <div className="bg-[#110F0E] border border-white/10 rounded-lg p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex justify-between items-baseline">
                  <h4 className="font-display text-2xl font-bold text-[#F7F3EE]">Asmongold</h4>
                  <span className="font-mono text-sm text-[#F59E0B] tabular-nums">{asmonStench}%</span>
                </div>
                <p className="text-xs text-[#B8ACA2] mt-1">
                  Roach swarm migrating directly onto the VIP roast beef buffet.
                </p>
                <div className="mt-3 h-2.5 bg-[#26201D] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${asmonStench >= 75 ? 'bg-[#D92323]' : 'bg-[#F59E0B]'}`}
                    style={{ width: `${asmonStench}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={sprayFebreze}
                className="w-full py-2.5 rounded-md bg-[#26201D] hover:bg-[#D92323] text-white text-xs font-semibold cursor-pointer"
              >
                Spray Industrial Febreze
              </button>
            </div>

            {/* Plainrock124 */}
            <div className="bg-[#110F0E] border border-white/10 rounded-lg p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex justify-between items-baseline">
                  <h4 className="font-display text-2xl font-bold text-[#F7F3EE]">Plainrock124</h4>
                  <span className="font-mono text-sm text-[#F59E0B] tabular-nums">{plainrockSmash}%</span>
                </div>
                <p className="text-xs text-[#B8ACA2] mt-1">
                  Sledgehammer raised above a brand-new sponsor OLED display.
                </p>
                <div className="mt-3 h-2.5 bg-[#26201D] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${plainrockSmash >= 75 ? 'bg-[#D92323]' : 'bg-[#F59E0B]'}`}
                    style={{ width: `${plainrockSmash}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={swapConsole}
                className="w-full py-2.5 rounded-md bg-[#26201D] hover:bg-[#D92323] text-white text-xs font-semibold cursor-pointer"
              >
                Swap in Foam Prop
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'GAME_OVER' && (
        <div className="py-10 text-center max-w-xl mx-auto space-y-4">
          <p className="font-mono text-xs text-[#F59E0B]">
            {brandSafety > 0 ? 'SPONSOR SAVED · PR MIRACLE' : 'DEMONETIZED · SPONSORS FLED KONG STUDIOS'}
          </p>
          <p className="font-display text-4xl font-bold text-[#F7F3EE] tabular-nums">
            Final Score: {score}
          </p>
          <p className="text-sm text-[#B8ACA2]">
            {brandSafety > 0
              ? `Ludwig survived the broadcast with ${brandSafety}% Brand Safety intact.`
              : 'Ludwig pulled the fire alarm as three brands wired cancellation notices.'}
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
