import React from 'react';
import { FESTIVAL_IMAGES } from '../data/festivalData';

const VENUE_ZONES = [
  {
    name: '01. Grease Pit Main Courtyard',
    capacity: '14,000 Standing (Unpermitted)',
    detail:
      'Constructed directly over the Kong Studios cemetery hill. Rod Wave performs between four industrial deep fryers powered by spliced studio extension cords.',
  },
  {
    name: "02. 2-D's Locked Bedroom",
    capacity: '45 Squished Inside',
    detail:
      '2-D refuses to open the door, so Squid Sisters, Off the Hook, Hasan, and Ludwig perform in the hallway outside while slipping notes under the frame.',
  },
  {
    name: '03. The Meat Locker & Winnebago Tunnel',
    capacity: '300 Uncomfortable Guests',
    detail:
      'Soundproof subterranean studio bay hosting Donald Trump, Big Yahu, Putin, and Stalin under flickering fluorescent meat-hook lighting.',
  },
  {
    name: '04. Storm Drain / Sewer Pipe Stage',
    capacity: '1 Stinky Sewer Rat + Janitors',
    detail:
      'Home to Asmongold, Plainrock124, Diddy’s grease trap, and the afternoon Clearance Slot featuring Sombr, Tom MacDonald, and Dax.',
  },
];

export const KongVenueSection: React.FC = () => {
  return (
    <section id="venue" className="py-16 sm:py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Kong Studios Exterior Visual */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#1C1816] border border-white/10 rounded-xl overflow-hidden">
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={FESTIVAL_IMAGES.kongVenue}
                alt="Kong Studios wrapped in yellow caution tape and crimson Arby's Takeover banners"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1816] via-transparent to-transparent" />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-xs font-medium text-[#F59E0B]">
                02. Unauthorized Venue &amp; Trespassing Logistics
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F3EE]">
                Kong Studios (Zero Consent Obtained)
              </h2>
              <p className="text-sm sm:text-base text-[#B8ACA2] leading-relaxed">
                Located somewhere on an ominous fog-choked hill in Essex, UK. Murdoc Niccals rented out the entire studio complex while 2-D was locked upstairs, Russel was asleep in the kitchen, and Noodle was still in Tokyo.
              </p>
              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[#877B72]">Parking Rate</p>
                  <p className="mt-1 font-mono text-sm text-[#F7F3EE] tabular-nums">
                    $140 / hr (Towed at Dusk)
                  </p>
                </div>
                <div>
                  <p className="text-[#877B72]">Health Inspection</p>
                  <p className="mt-1 font-mono text-sm text-[#D92323] tabular-nums">
                    Grade: F- (Roast Beef Fog)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 4-Zone Breakdown */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {VENUE_ZONES.map((zone) => (
              <div
                key={zone.name}
                className="bg-[#1C1816] border border-white/10 rounded-xl p-5 sm:p-6 flex-1 flex flex-col justify-center"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-[#F7F3EE]">
                    {zone.name}
                  </h3>
                  <span className="font-mono text-xs text-[#F59E0B] tabular-nums">
                    {zone.capacity}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#B8ACA2] leading-relaxed">
                  {zone.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
