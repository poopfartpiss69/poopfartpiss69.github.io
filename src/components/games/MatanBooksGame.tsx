import React, { useEffect, useRef, useState } from 'react';
import { baffAudio } from '../../utils/baffAudio';

interface GameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
}

const KNOWN_BOOKS = new Set([
  '1984',
  'the great gatsby',
  'to kill a mockingbird',
  'moby dick',
  'dune',
  'the hobbit',
  'the catcher in the rye',
  'pride and prejudice',
  'crime and punishment',
  'frankenstein',
  'dracula',
  'the odyssey',
  'the iliad',
  'brave new world',
  'fahrenheit 451',
  'animal farm',
  'hamlet',
  'macbeth',
  'the bible',
  'torah',
  'talmud',
  'the art of war',
  'art of the deal',
  'the communist manifesto',
  'das kapital',
  'lord of the rings',
  'harry potter',
  'the hunger games',
  'diary of a wimpy kid',
  'green eggs and ham',
  'the cat in the hat',
  'goodnight moon',
  'the giving tree',
  'charlotte\'s web',
  'of mice and men',
  'the grapes of wrath',
  'slaughterhouse-five',
  'catch-22',
  'the bell jar',
  'the stranger',
  'metamorphosis',
  'the trial',
  'war and peace',
  'anna karenina',
  'the brothers karamazov',
  'don quixote',
  'ulysses',
  'jane eyre',
  'wuthering heights',
  'great expectations',
  'oliver twist',
  'a tale of two cities',
  'the scarlet letter',
  'little women',
  'the outsiders',
  'holes',
  'hatchet',
  'the giver',
  'lord of the flies',
  'the alchemist',
  'sapiens',
  'atomic habits',
  'rich dad poor dad',
  'the shining',
  'it',
  'pet sematary',
  'jurassic park',
  'fight club',
  'american psycho',
  'blood meridian',
  'no country for old men',
  'the road',
  'watchmen',
  'percy jackson',
  'the lightning thief',
  'twilight',
  'ergon',
  'eragon',
  'mistborn',
  'the way of kings',
  'meditations',
  'the republic',
  'the prince',
  'leviathan',
  'wealth of nations',
  'infinite jest',
  'gravity\'s rainbow',
  'beloved',
  'invisible man',
  'native son',
  'things fall apart',
  'one hundred years of solitude',
  'lolita',
  'on the road',
  'fear and loathing in las vegas',
  'the stand',
  'steve jobs',
  'educated',
  'becoming',
  'spare',
]);

const MATAN_HECKLES = [
  'Matan: "Name 10 books. Right now. Stop stalling."',
  'Rabbi Bill Clinton: "I did not have textual relations with that hardcover."',
  'Matan: "Nobody reads anymore. Is that even a real book or an Arby’s receipt?"',
  'Rabbi Bill Clinton: "Blessings upon the curly fries, keep naming books."',
  'Matan: "Wait—did you actually read that or just watch a YouTube essay?"',
  'Matan: "That’s crazy, anyway, name another book right now."',
];

const QUICK_BOOK_BATCHES: string[][] = [
  ['1984', 'Dune', 'The Hobbit'],
  ['Animal Farm', 'Fahrenheit 451', 'Dracula'],
  ['The Great Gatsby', 'Moby Dick', 'Brave New World'],
  ['Crime and Punishment', 'The Odyssey', 'Frankenstein'],
  ['To Kill a Mockingbird', 'Lord of the Flies', 'Catch-22'],
  ['The Art of War', 'Meditations', 'The Alchemist'],
  ['Diary of a Wimpy Kid', 'Green Eggs and Ham', 'The Shining'],
];

export const MatanBooksGame: React.FC<GameProps> = ({ bestScore, onSaveScore }) => {
  const [phase, setPhase] = useState<'TITLE_MENU' | 'PLAYING' | 'GAME_OVER'>('TITLE_MENU');
  const [books, setBooks] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(45);
  const [score, setScore] = useState(0);
  const [heckle, setHeckle] = useState(MATAN_HECKLES[0]);
  const [feedback, setFeedback] = useState('');
  const [shelfIndex, setShelfIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          baffAudio.playBassFart();
          setPhase('GAME_OVER');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'GAME_OVER') {
      onSaveScore(score);
    }
  }, [phase, score, onSaveScore]);

  const startGame = () => {
    baffAudio.playArcadeHit(440);
    setBooks([]);
    setInput('');
    setTimeLeft(45);
    setScore(0);
    setHeckle(MATAN_HECKLES[0]);
    setFeedback('');
    setShelfIndex(0);
    setPhase('PLAYING');
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const submitBook = (rawTitle: string) => {
    if (phase !== 'PLAYING') return;
    const cleaned = rawTitle.trim();
    const normalized = cleaned.toLowerCase();

    if (cleaned.length < 2) {
      setFeedback('Matan: "Say an actual title, not a syllable."');
      baffAudio.playWetSplat();
      return;
    }

    if (books.some((b) => b.toLowerCase() === normalized)) {
      setFeedback('Matan: "You already named that book! Try again."');
      baffAudio.playWetSplat();
      return;
    }

    const isKnown = KNOWN_BOOKS.has(normalized);
    // Allow well-formed multi-letter real titles (not pure gibberish/numbers)
    const looksLikeBookTitle =
      isKnown || (/^[a-z0-9'’\-:,\s.]{3,45}$/i.test(cleaned) && /[aeiouy]/i.test(cleaned) && cleaned.split(/\s+/).length <= 8);

    if (!looksLikeBookTitle) {
      setFeedback('Rabbi Bill Clinton: "Even I know that is not a book."');
      baffAudio.playWetSplat();
      return;
    }

    baffAudio.playArcadeHit(560 + books.length * 35);
    const nextBooks = [...books, cleaned];
    const earned = isKnown ? 150 : 100;
    const newScore = score + earned;
    setBooks(nextBooks);
    setInput('');
    setFeedback(
      isKnown
        ? `Accepted (+${earned} pts). Matan is furious you actually read.`
        : `Accepted (+${earned} pts).`
    );
    setHeckle(MATAN_HECKLES[(nextBooks.length + 1) % MATAN_HECKLES.length]);
    setShelfIndex((prev) => (prev + 1) % QUICK_BOOK_BATCHES.length);

    if (nextBooks.length >= 10) {
      const timeBonus = timeLeft * 25;
      const finalScore = newScore + timeBonus;
      setScore(finalScore);
      baffAudio.playRoastBeefHorn();
      setPhase('GAME_OVER');
    } else {
      setScore(newScore);
    }
  };

  return (
    <div className="bg-[#1C1816] border border-white/10 rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h3 className="font-display text-3xl font-bold text-[#F7F3EE]">
            Name 10 Books with Matan &amp; Rabbi Bill Clinton
          </h3>
          <p className="text-sm text-[#B8ACA2] mt-1">
            Type any 10 unique books (or grab from the panic shelf) before Matan’s clock runs out.
          </p>
        </div>
        <div className="flex items-center gap-6 font-mono text-sm tabular-nums">
          <div>
            <span className="text-[#877B72] block text-xs">Books</span>
            <span className="text-[#F59E0B] font-bold text-lg">{books.length} / 10</span>
          </div>
          <div>
            <span className="text-[#877B72] block text-xs">Timer</span>
            <span className={`font-bold text-lg ${timeLeft <= 10 ? 'text-[#D92323]' : 'text-[#F7F3EE]'}`}>
              {timeLeft}s
            </span>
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
            Matan Evan just shoved a microphone in your face outside the Grease Pit fryer while Orthodox Reformed Rabbi Bill Clinton watches closely. Name 10 different books in 45 seconds.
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
        <div className="pt-6 space-y-6">
          <div className="bg-[#110F0E] border border-white/10 rounded-lg p-4">
            <p className="text-sm font-medium text-[#F59E0B]">{heckle}</p>
            {feedback && <p className="mt-1 text-xs text-[#B8ACA2]">{feedback}</p>}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitBook(input);
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a book title (e.g., 1984, Dune, The Hobbit)..."
              aria-label="Book title"
              className="flex-1 px-4 py-3 rounded-md bg-[#110F0E] border border-white/15 text-sm text-[#F7F3EE] placeholder:text-[#877B72] focus:outline-none focus:border-[#F59E0B]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-md bg-[#D92323] hover:bg-[#b81c1c] text-white font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              Submit Book
            </button>
          </form>

          <div>
            <p className="text-xs text-[#877B72] mb-2">
              Panic Shelf (click to shout a title):
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_BOOK_BATCHES[shelfIndex].map((title) => {
                const used = books.some((b) => b.toLowerCase() === title.toLowerCase());
                return (
                  <button
                    key={title}
                    type="button"
                    disabled={used}
                    onClick={() => submitBook(title)}
                    className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      used
                        ? 'border-white/5 bg-[#110F0E] text-[#5C534C] cursor-not-allowed'
                        : 'border-white/15 bg-[#26201D] hover:border-[#F59E0B] text-[#F7F3EE]'
                    }`}
                  >
                    {title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
            {Array.from({ length: 10 }).map((_, idx) => {
              const title = books[idx];
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-md border text-xs ${
                    title
                      ? 'bg-[#26201D] border-[#F59E0B]/50 text-[#F7F3EE]'
                      : 'bg-[#110F0E] border-white/10 text-[#5C534C]'
                  }`}
                >
                  <span className="font-mono text-[11px] block text-[#877B72]">
                    Book {idx + 1}
                  </span>
                  <span className="font-medium truncate block mt-0.5">
                    {title || 'Empty'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {phase === 'GAME_OVER' && (
        <div className="py-10 text-center max-w-xl mx-auto space-y-4">
          <p className="font-mono text-xs text-[#F59E0B]">
            {books.length >= 10 ? '10 BOOKS NAMED · MATAN SILENCED' : 'TIME EXPIRED · MATAN WINS'}
          </p>
          <p className="font-display text-4xl font-bold text-[#F7F3EE] tabular-nums">
            Final Score: {score}
          </p>
          <p className="text-sm text-[#B8ACA2]">
            {books.length >= 10
              ? `Rabbi Bill Clinton nodded solemnly as you named all 10 books with ${timeLeft}s to spare.`
              : `You named ${books.length} of 10 books before Matan started chanting "he can't read!"`}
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
