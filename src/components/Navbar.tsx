import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#110F0E]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#F7F3EE] whitespace-nowrap shrink-0 hover:text-[#F59E0B] transition-colors"
        >
          The Arby&apos;s Takeover
        </a>

        {/* Zone 2: 5 single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8ACA2]"
        >
          <a
            href="#lineup"
            className="hover:text-[#F7F3EE] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Lineup
          </a>
          <a
            href="#venue"
            className="hover:text-[#F7F3EE] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Venue
          </a>
          <a
            href="#vip"
            className="hover:text-[#F7F3EE] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            VIP
          </a>
          <a
            href="#merch"
            className="hover:text-[#F7F3EE] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Merch
          </a>
          <a
            href="#arcade"
            className="hover:text-[#F7F3EE] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Arcade
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#D92323] hover:bg-[#b81c1c] text-white text-sm font-semibold transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
