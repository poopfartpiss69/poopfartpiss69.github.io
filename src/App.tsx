/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LineupSection } from './components/LineupSection';
import { KongVenueSection } from './components/KongVenueSection';
import { CartEntry, StoreSection } from './components/StoreSection';
import { ArcadeSection } from './components/ArcadeSection';
import { CartDrawer } from './components/CartDrawer';
import { baffAudio } from './utils/baffAudio';

export default function App() {
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [muted, setMuted] = useState(false);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (entry: Omit<CartEntry, 'quantity'>) => {
    baffAudio.playWetSplat();
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === entry.key);
      if (existing) {
        return prev.map((item) =>
          item.key === entry.key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...entry, quantity: 1 }];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    baffAudio.setMuted(next);
  };

  return (
    <div className="min-h-screen bg-[#110F0E] text-[#F7F3EE]">
      <Navbar cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <HeroSection />
        <LineupSection />
        <KongVenueSection />
        <StoreSection onAddToCart={handleAddToCart} />
        <ArcadeSection />
      </main>

      <footer className="py-12 bg-[#0D0B0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-bold text-[#F7F3EE]">
              The Arby&apos;s Takeover
            </p>
            <p className="mt-1 text-xs text-[#877B72]">
              Hosted by Rod Wave at Kong Studios (without consent from 2-D, Russel, or Noodle) · Fictional satire festival
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#B8ACA2]">
            <a href="#lineup" className="hover:text-[#F7F3EE]">
              Lineup
            </a>
            <a href="#venue" className="hover:text-[#F7F3EE]">
              Kong Studios
            </a>
            <a href="#vip" className="hover:text-[#F7F3EE]">
              VIP Tiers
            </a>
            <a href="#merch" className="hover:text-[#F7F3EE]">
              Merch
            </a>
            <a href="#arcade" className="hover:text-[#F7F3EE]">
              Arcade
            </a>
            <button
              type="button"
              onClick={handleToggleMute}
              className="text-[#F59E0B] hover:underline cursor-pointer"
            >
              {muted ? 'Unmute Baff Audio' : 'Mute Baff Audio'}
            </button>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        muted={muted}
        onToggleMute={handleToggleMute}
      />
    </div>
  );
}
