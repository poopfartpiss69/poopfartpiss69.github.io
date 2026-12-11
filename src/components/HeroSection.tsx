import React from 'react';
import { FESTIVAL_IMAGES } from '../data/festivalData';

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Bold Arena Poster Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#1C1816] border border-white/10 rounded-xl p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#F59E0B] tracking-wide">
                <span>Hosted by Rod Wave</span>
                <span aria-hidden="true">·</span>
                <span>Oct 31 – Nov 2, 2026</span>
                <span aria-hidden="true">·</span>
                <span>Kong Studios</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl font-bold leading-[0.95] tracking-tight text-[#F7F3EE]">
                The Arby&apos;s Takeover
              </h1>

              <p className="text-base sm:text-lg text-[#D6CBC2] leading-relaxed">
                Three nights of unauthorized deep-fried heartbreak, geopolitical nonsense, and stolen studio equipment because Arby&apos;s is objectively ASS.
              </p>

              <p className="text-sm text-[#B8ACA2] leading-relaxed">
                Leased secretly by Murdoc Niccals without the knowledge or consent of 2-D, Russel Hobbs, or Noodle. Please enter through the broken basement window and bring exact change for Horsey Sauce.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
              <a
                href="#vip"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#D92323] hover:bg-[#b81c1c] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                Claim VIP Passes
              </a>
              <a
                href="#arcade"
                className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-white/15 hover:border-[#F59E0B] text-[#F7F3EE] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                Play Five Mini-Games
              </a>
            </div>
          </div>

          {/* Right: Generated Hero Poster Visual */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-white/10 bg-[#1C1816] min-h-[280px] lg:min-h-full">
            <img
              src={FESTIVAL_IMAGES.heroPoster}
              alt="The Arby's Takeover unauthorized main stage outside Kong Studios at night"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#110F0E] via-[#110F0E]/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#F59E0B]">
                  KONG STUDIOS COURTYARD · TRESPASSING ENCOURAGED
                </p>
                <p className="mt-1 text-lg sm:text-xl font-semibold text-[#F7F3EE]">
                  Featuring 22 artists, world leaders, squids, and a sewer rat
                </p>
              </div>
              <span className="font-mono text-sm text-[#F7F3EE] tabular-nums shrink-0">
                GA from $4.99
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#1C1816] border border-white/10 rounded-lg p-4">
            <p className="text-xs text-[#B8ACA2]">Confirmed Acts</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#F7F3EE] tabular-nums">
              22 Performers
            </p>
          </div>
          <div className="bg-[#1C1816] border border-white/10 rounded-lg p-4">
            <p className="text-xs text-[#B8ACA2]">Booking Consent</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#D92323] tabular-nums">
              0 / 3 Bandmates
            </p>
          </div>
          <div className="bg-[#1C1816] border border-white/10 rounded-lg p-4">
            <p className="text-xs text-[#B8ACA2]">Ticket &amp; Merch Range</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#F59E0B] tabular-nums">
              $0.03 – $1M
            </p>
          </div>
          <div className="bg-[#1C1816] border border-white/10 rounded-lg p-4">
            <p className="text-xs text-[#B8ACA2]">Festival Arcade</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#F7F3EE] tabular-nums">
              5 Live Games
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
