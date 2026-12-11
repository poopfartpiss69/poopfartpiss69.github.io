import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  MERCH_ITEMS,
  MerchItem,
  VIP_PACKAGES,
  VipPackage,
} from '../data/festivalData';

export interface CartEntry {
  key: string;
  id: string;
  name: string;
  variant: string;
  price: number;
  kind: 'VIP Pass' | 'Merch';
  quantity: number;
}

interface StoreSectionProps {
  onAddToCart: (entry: Omit<CartEntry, 'quantity'>) => void;
}

type MerchCategory = 'All' | MerchItem['category'];

const MERCH_CATEGORIES: MerchCategory[] = [
  'All',
  'Apparel',
  'Artifacts',
  'Clearance',
  'Real Estate',
];

function formatPrice(amount: number): string {
  if (amount < 1) {
    return `$${amount.toFixed(2)}`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

const MerchFallbackArtwork: React.FC<{ item: MerchItem }> = ({ item }) => {
  if (item.svgTheme === 'clearance') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#26201D] to-[#141110] flex flex-col items-center justify-center p-6 text-center">
        <svg
          viewBox="0 0 120 80"
          className="w-28 h-20 text-[#877B72]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="10"
            y="14"
            width="100"
            height="54"
            rx="4"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M32 32 L88 52 M88 32 L32 52"
            stroke="#D92323"
            strokeWidth="3"
          />
        </svg>
        <p className="mt-2 font-mono text-xs text-[#F59E0B]">
          99.99% OFF · PLEASE REMOVE FROM PREMISES
        </p>
      </div>
    );
  }

  if (item.svgTheme === 'books') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#2A1D1B] to-[#141110] flex flex-col items-center justify-center p-6 text-center">
        <svg
          viewBox="0 0 120 80"
          className="w-28 h-20"
          fill="none"
          aria-hidden="true"
        >
          <rect x="20" y="16" width="22" height="50" rx="2" fill="#D92323" />
          <rect x="46" y="12" width="24" height="54" rx="2" fill="#F59E0B" />
          <rect x="74" y="20" width="22" height="46" rx="2" fill="#F7F3EE" />
          <line x1="25" y1="26" x2="37" y2="26" stroke="#110F0E" strokeWidth="2" />
          <line x1="51" y1="24" x2="65" y2="24" stroke="#110F0E" strokeWidth="2" />
          <line x1="79" y1="30" x2="91" y2="30" stroke="#110F0E" strokeWidth="2" />
        </svg>
        <p className="mt-2 font-mono text-xs text-[#D6CBC2]">
          10 BLANK BOOKS · MATAN SURVIVAL KIT
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#241E1B] to-[#110F0E] flex flex-col items-center justify-center p-6 text-center">
      <svg
        viewBox="0 0 120 80"
        className="w-28 h-20 text-[#F59E0B]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="10"
          width="84"
          height="60"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line x1="30" y1="24" x2="90" y2="24" stroke="#F7F3EE" strokeWidth="2" />
        <line x1="30" y1="36" x2="78" y2="36" stroke="#B8ACA2" strokeWidth="2" />
        <circle cx="82" cy="54" r="9" stroke="#D92323" strokeWidth="2.5" />
      </svg>
      <p className="mt-2 font-mono text-xs text-[#D92323]">
        FORGED IN GREEN CRAYON BY MURDOC
      </p>
    </div>
  );
};

export const StoreSection: React.FC<StoreSectionProps> = ({ onAddToCart }) => {
  const [merchCategory, setMerchCategory] = useState<MerchCategory>('All');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  const visibleMerch =
    merchCategory === 'All'
      ? MERCH_ITEMS
      : MERCH_ITEMS.filter((item) => item.category === merchCategory);

  const triggerAddedFeedback = (key: string) => {
    setJustAddedKey(key);
    setTimeout(() => {
      setJustAddedKey((curr) => (curr === key ? null : curr));
    }, 900);
  };

  const handleAddVip = (vip: VipPackage) => {
    const key = `vip-${vip.id}`;
    onAddToCart({
      key,
      id: vip.id,
      name: vip.name,
      variant: vip.tierLabel,
      price: vip.price,
      kind: 'VIP Pass',
    });
    triggerAddedFeedback(key);
  };

  const handleAddMerch = (item: MerchItem) => {
    const variant = selectedVariants[item.id] || item.variants[0];
    const key = `merch-${item.id}-${variant}`;
    onAddToCart({
      key,
      id: item.id,
      name: item.name,
      variant,
      price: item.price,
      kind: 'Merch',
    });
    triggerAddedFeedback(key);
  };

  return (
    <>
      {/* VIP PACKAGES SECTION */}
      <section id="vip" className="py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#F59E0B]">
              03. Ridiculous VIP Tiers &amp; Pricing
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#F7F3EE]">
              Festival Passes &amp; Unethical Upgrades
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B8ACA2]">
              Pricing scales steeply from puddle-adjacent fencing up to an exclusive roast beef sanctuary guarded by Rabbi Bill Clinton.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VIP_PACKAGES.map((vip) => {
              const key = `vip-${vip.id}`;
              const added = justAddedKey === key;
              return (
                <article
                  key={vip.id}
                  className="bg-[#1C1816] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  {vip.imageUrl && (
                    <div className="aspect-[16/7] w-full overflow-hidden border-b border-white/10">
                      <img
                        src={vip.imageUrl}
                        alt={vip.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-xs font-medium text-[#F59E0B]">
                          {vip.tierLabel}
                        </span>
                        <span className="font-mono text-2xl sm:text-3xl font-bold text-[#F7F3EE] tabular-nums">
                          {formatPrice(vip.price)}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-3xl font-bold text-[#F7F3EE]">
                        {vip.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#B8ACA2]">{vip.tagline}</p>

                      <ul className="mt-5 space-y-2.5 text-sm text-[#D6CBC2] border-t border-white/10 pt-4">
                        {vip.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => handleAddVip(vip)}
                        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          added
                            ? 'bg-[#F59E0B] text-[#110F0E]'
                            : 'bg-[#D92323] hover:bg-[#b81c1c] text-white'
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="w-4 h-4" aria-hidden="true" />
                            <span>Added Pass to Bag</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" aria-hidden="true" />
                            <span>Add Pass · {formatPrice(vip.price)}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MERCH STORE SECTION */}
      <section id="merch" className="py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-[#F59E0B]">
                04. Official Bootleg Merch Store
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#F7F3EE]">
                Absurd Merchandise &amp; Clearance Regrets
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#B8ACA2] max-w-2xl">
                Pick up $0.03 clearance bundles for artists nobody likes or drop seven figures on Murdoc&apos;s forged studio deed.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter merch category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#1C1816] border border-white/10 rounded-lg w-fit"
            >
              {MERCH_CATEGORIES.map((cat) => {
                const active = merchCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMerchCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#D92323] text-white'
                        : 'text-[#B8ACA2] hover:text-[#F7F3EE]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleMerch.map((item) => {
              const currentVariant = selectedVariants[item.id] || item.variants[0];
              const key = `merch-${item.id}-${currentVariant}`;
              const added = justAddedKey === key;

              return (
                <article
                  key={item.id}
                  className="bg-[#1C1816] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-0.5"
                >
                  <div>
                    <div className="aspect-[4/3] w-full bg-[#151211] border-b border-white/10 overflow-hidden">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <MerchFallbackArtwork item={item} />
                      )}
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#B8ACA2]">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.tierNote}</span>
                      </div>

                      <div className="mt-2 flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-semibold text-[#F7F3EE] leading-snug">
                          {item.name}
                        </h3>
                        <span className="font-mono text-lg font-bold text-[#F59E0B] tabular-nums shrink-0">
                          {formatPrice(item.price)}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-[#B8ACA2] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-white/10 space-y-3">
                    <div>
                      <label
                        htmlFor={`variant-${item.id}`}
                        className="block text-xs text-[#877B72] mb-1.5"
                      >
                        Option
                      </label>
                      <select
                        id={`variant-${item.id}`}
                        value={currentVariant}
                        onChange={(e) =>
                          setSelectedVariants((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 rounded-md bg-[#110F0E] border border-white/15 text-xs text-[#F7F3EE] focus:outline-none focus:border-[#F59E0B]"
                      >
                        {item.variants.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddMerch(item)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        added
                          ? 'bg-[#F59E0B] text-[#110F0E]'
                          : 'bg-[#26201D] hover:bg-[#D92323] text-[#F7F3EE]'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
