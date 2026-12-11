import React, { useState } from 'react';
import { Minus, Plus, Trash2, Volume2, VolumeX, X } from 'lucide-react';
import { CartEntry } from './StoreSection';
import { baffAudio } from '../utils/baffAudio';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

function formatMoney(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

const PAYMENT_OPTIONS = [
  "Arby's Gift Card ($0.14 remaining)",
  "Murdoc's Bounced Check",
  'Crypto Rugpull Coin',
  'Crumpled Cash in a Curly Fry Box',
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  muted,
  onToggleMute,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0]);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    buyer: string;
    total: number;
    payment: string;
    count: number;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subleaseFee = items.length > 0 ? 14.99 : 0;
  const sauceSurcharge = items.length > 0 ? 3.5 : 0;
  const grandTotal = subtotal + subleaseFee + sauceSurcharge;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!fullName.trim() || !email.includes('@')) {
      baffAudio.playBassFart();
      setErrorMsg('Enter your name and a valid email for the Kong Studios trespass waiver.');
      return;
    }

    setErrorMsg('');
    baffAudio.playBaffSymphony();
    const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

    setConfirmedOrder({
      orderNumber: `ARB-${Math.floor(100000 + Math.random() * 900000)}`,
      buyer: fullName.trim(),
      total: grandTotal,
      payment: paymentMethod,
      count: totalCount,
    });
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Festival shopping bag and checkout"
    >
      <div className="w-full max-w-md bg-[#161311] border-l border-white/10 h-full flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F7F3EE]">
              Festival Bag &amp; Baff Checkout
            </h2>
            <p className="text-xs text-[#B8ACA2]">
              Every action triggers synthesized baff audio
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute baff sound effects' : 'Mute baff sound effects'}
              className="p-2 rounded-md bg-[#26201D] hover:bg-[#322A26] text-[#F7F3EE] cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onClose();
              }}
              aria-label="Close bag"
              className="p-2 rounded-md bg-[#26201D] hover:bg-[#322A26] text-[#F7F3EE] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Soundboard Preview Bar */}
        <div className="px-6 py-2.5 bg-[#110F0E] border-b border-white/10 flex items-center justify-between gap-2 text-xs">
          <span className="text-[#877B72]">Test checkout audio:</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => baffAudio.playWetSplat()}
              className="px-2.5 py-1 rounded bg-[#26201D] hover:bg-[#322A26] text-[#F7F3EE] cursor-pointer"
            >
              Splat
            </button>
            <button
              type="button"
              onClick={() => baffAudio.playBassFart()}
              className="px-2.5 py-1 rounded bg-[#26201D] hover:bg-[#322A26] text-[#F7F3EE] cursor-pointer"
            >
              Bass Fart
            </button>
            <button
              type="button"
              onClick={() => baffAudio.playRoastBeefHorn()}
              className="px-2.5 py-1 rounded bg-[#26201D] hover:bg-[#D92323] text-[#F7F3EE] cursor-pointer"
            >
              Beef Horn
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {confirmedOrder ? (
            <div className="bg-[#1C1816] border border-[#F59E0B]/40 rounded-xl p-6 space-y-4">
              <p className="font-mono text-xs text-[#F59E0B]">
                ORDER CONFIRMED · {confirmedOrder.orderNumber}
              </p>
              <h3 className="font-display text-3xl font-bold text-[#F7F3EE]">
                See You Behind Kong Studios
              </h3>
              <p className="text-sm text-[#D6CBC2] leading-relaxed">
                Thank you, {confirmedOrder.buyer}. Your {confirmedOrder.count} festival item(s) totaling{' '}
                <span className="font-mono text-[#F59E0B] tabular-nums">
                  {formatMoney(confirmedOrder.total)}
                </span>{' '}
                were billed via {confirmedOrder.payment}. Pick up your wristband behind the broken storm drain before Noodle finds out.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full py-3 rounded-md bg-[#D92323] hover:bg-[#b81c1c] text-white text-sm font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-base font-medium text-[#F7F3EE]">Your bag is empty.</p>
              <p className="text-sm text-[#B8ACA2]">
                Add a $4.99 dumpster pass, a $0.03 clearance CD bundle, or a $1,000,000 forged deed to hear the checkout baff symphony.
              </p>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="bg-[#1C1816] border border-white/10 rounded-lg p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-mono text-[#F59E0B]">
                          {item.kind} · {item.variant}
                        </span>
                        <h3 className="text-sm font-semibold text-[#F7F3EE] mt-0.5">
                          {item.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          baffAudio.playBassFart();
                          onRemoveItem(item.key);
                        }}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#877B72] hover:text-[#D92323] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            baffAudio.playWetSplat();
                            onUpdateQty(item.key, -1);
                          }}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded bg-[#26201D] hover:bg-[#322A26] flex items-center justify-center text-white cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-xs w-6 text-center tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            baffAudio.playWetSplat();
                            onUpdateQty(item.key, 1);
                          }}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded bg-[#26201D] hover:bg-[#322A26] flex items-center justify-center text-white cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#F7F3EE] tabular-nums">
                        {formatMoney(item.price * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals */}
              <div className="bg-[#1C1816] border border-white/10 rounded-lg p-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#B8ACA2]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatMoney(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#B8ACA2]">
                  <span>Murdoc Unlawful Sublease Fee</span>
                  <span className="font-mono tabular-nums">{formatMoney(subleaseFee)}</span>
                </div>
                <div className="flex justify-between text-[#B8ACA2]">
                  <span>Horsey Sauce Cleanup Tax</span>
                  <span className="font-mono tabular-nums">{formatMoney(sauceSurcharge)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#F7F3EE] pt-2 border-t border-white/10">
                  <span>Total Due</span>
                  <span className="font-mono text-[#F59E0B] tabular-nums">
                    {formatMoney(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Fictional Checkout Form */}
              <form id="baff-checkout-form" onSubmit={handleCheckout} className="space-y-3">
                <div>
                  <label htmlFor="checkout-name" className="block text-xs text-[#B8ACA2] mb-1">
                    Full Name (for Trespass Waiver)
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Palm Beach Pete"
                    className="w-full px-3 py-2.5 rounded-md bg-[#110F0E] border border-white/15 text-sm text-[#F7F3EE] placeholder:text-[#6B615A] focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-email" className="block text-xs text-[#B8ACA2] mb-1">
                    Email for Will-Call Coordinates
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@arbys-is-ass.com"
                    className="w-full px-3 py-2.5 rounded-md bg-[#110F0E] border border-white/15 text-sm text-[#F7F3EE] placeholder:text-[#6B615A] focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-pay" className="block text-xs text-[#B8ACA2] mb-1">
                    Payment Method
                  </label>
                  <select
                    id="checkout-pay"
                    value={paymentMethod}
                    onChange={(e) => {
                      baffAudio.playArcadeHit(380);
                      setPaymentMethod(e.target.value);
                    }}
                    className="w-full px-3 py-2.5 rounded-md bg-[#110F0E] border border-white/15 text-sm text-[#F7F3EE] focus:outline-none focus:border-[#F59E0B]"
                  >
                    {PAYMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {errorMsg && (
                  <p className="text-xs text-[#D92323] font-medium">{errorMsg}</p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Footer CTA */}
        {!confirmedOrder && items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#110F0E]">
            <button
              type="submit"
              form="baff-checkout-form"
              className="w-full py-3.5 rounded-md bg-[#D92323] hover:bg-[#b81c1c] text-white font-semibold text-sm cursor-pointer transition-transform active:scale-[0.99]"
            >
              Complete Baff Checkout · {formatMoney(grandTotal)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
