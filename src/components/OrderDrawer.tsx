import { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  PIZZAS,
  PIZZA_SIZE_PRICES,
  PizzaSize,
  STREET_MENU_ITEMS,
  StreetMenuItem,
} from '../data/pizzas';
import { PizzaDisc } from './PizzaDisc';
import { StreetFoodIllustration } from './StreetFoodIllustration';

export interface CartItem {
  key: string;
  kind: 'pizza' | 'street';
  title: string;
  urduTitle?: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image: string;
  cropScale?: number;
}

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onAddPizza: (pizzaId: string, size?: PizzaSize) => void;
  onAddStreetItem: (item: StreetMenuItem) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const FEATURED_STREET = STREET_MENU_ITEMS.filter((item) =>
  ['pizza-fries', 'cheese-zinger', 'malai-boti-roll', 'juicy-beef'].includes(item.id)
);

export function OrderDrawer({
  open,
  onClose,
  items,
  onAddPizza,
  onAddStreetItem,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = subtotal >= 1000 || subtotal === 0 ? 0 : 100;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your name, phone number, and delivery address.');
      return;
    }
    setFormError('');
    const orderNum = `BB-${Math.floor(4000 + Math.random() * 5999)}`;
    setConfirmedOrderId(orderNum);
    onClearCart();
  };

  const resetAndClose = () => {
    setConfirmedOrderId(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Your Burger Boys Order"
    >
      <div className="w-full sm:max-w-md bg-[#161210] text-white h-full flex flex-col border-l border-white/12 shadow-2xl">
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F59E0B]">
              BURGER BOYS KITCHEN
            </p>
            <div className="flex items-baseline gap-3">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
                YOUR ORDER
              </h2>
              <span dir="rtl" lang="ur" className="font-urdu text-sm sm:text-base font-bold text-white/80">
                آپ کا آرڈر
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close order drawer"
            className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 sm:py-6 space-y-5">
          {confirmedOrderId ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#6FE3A1] mx-auto" />
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/70">
                ORDER #{confirmedOrderId} CONFIRMED
              </p>
              <h3 className="font-display text-4xl font-extrabold uppercase">
                FRESH ON THE GRILL
              </h3>
              <p dir="rtl" lang="ur" className="font-urdu text-base text-[#6FE3A1]">
                آپ کا آرڈر تازہ تیار ہو رہا ہے
              </p>
              <p className="text-sm text-white/75 leading-relaxed max-w-xs mx-auto">
                Your order is being prepared hot for {customerName}. Estimated delivery in 25–35 minutes.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-4 px-6 py-3 min-h-[44px] rounded-full bg-white text-[#181311] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#F5E6D3] transition-colors cursor-pointer"
              >
                Back to Menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="space-y-6">
              <p className="text-sm text-white/70">
                Your box is empty. Add a Pakistani pizza or street bestseller below:
              </p>

              <div className="space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                  PAKISTANI PIZZAS (MEDIUM · RS. {PIZZA_SIZE_PRICES.Medium})
                </p>
                {PIZZAS.map((pizza) => (
                  <div
                    key={pizza.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <PizzaDisc
                        src={pizza.image}
                        alt={pizza.name}
                        cropScale={pizza.cropScale}
                        className="w-12 h-12 shrink-0"
                        shadowIntensity="soft"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-lg font-bold uppercase truncate">
                          {pizza.name}
                        </p>
                        <p dir="rtl" lang="ur" className="font-urdu text-xs text-white/75 text-right truncate">
                          {pizza.urduName}
                        </p>
                        <p className="font-mono text-xs tabular-nums text-white/65">
                          Medium · Rs. {pizza.priceMedium}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddPizza(pizza.id, 'Medium')}
                      className="px-4 py-2 min-h-[40px] rounded-full bg-white text-[#181311] text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-[#F5E6D3] transition-colors cursor-pointer shrink-0"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                  ZINGERS, ROLLS & FINGER CHIPS
                </p>
                {FEATURED_STREET.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <StreetFoodIllustration
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 shrink-0"
                        shadowIntensity="soft"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-lg font-bold uppercase truncate">
                          {item.name}
                        </p>
                        <p dir="rtl" lang="ur" className="font-urdu text-xs text-white/75 text-right truncate">
                          {item.urduName}
                        </p>
                        <p className="font-mono text-xs tabular-nums text-white/65">
                          Rs. {item.price}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddStreetItem(item)}
                      className="px-4 py-2 min-h-[40px] rounded-full bg-white text-[#181311] text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-[#F5E6D3] transition-colors cursor-pointer shrink-0"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.kind === 'pizza' ? (
                        <PizzaDisc
                          src={item.image}
                          alt={item.title}
                          cropScale={item.cropScale ?? 1.16}
                          className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
                          shadowIntensity="soft"
                        />
                      ) : (
                        <StreetFoodIllustration
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
                          shadowIntensity="soft"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="font-display text-base sm:text-lg font-bold uppercase truncate">
                          {item.title}
                        </p>
                        {item.urduTitle && (
                          <p dir="rtl" lang="ur" className="font-urdu text-xs text-white/80 text-right truncate">
                            {item.urduTitle}
                          </p>
                        )}
                        <p className="text-[11px] text-white/60 truncate">{item.subtitle}</p>
                        <p className="font-mono text-xs tabular-nums text-[#FACC15] mt-0.5">
                          Rs. {item.unitPrice * item.quantity}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() => onUpdateQty(item.key, -1)}
                        className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-mono text-xs tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.title}`}
                        onClick={() => onUpdateQty(item.key, 1)}
                        className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${item.title}`}
                        onClick={() => onRemoveItem(item.key)}
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white/45 hover:text-[#FF6B57] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
                    DELIVERY DETAILS
                  </p>
                  <p dir="rtl" lang="ur" className="font-urdu text-xs text-white/75">
                    ترسیل کی تفصیلات
                  </p>
                </div>
                <input
                  type="text"
                  placeholder="Full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
                />
                <input
                  type="tel"
                  placeholder="Mobile number (03XX-XXXXXXX)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
                />
                <input
                  type="text"
                  placeholder="House / Street / Block address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
                />
                {formError && <p className="text-xs text-[#FF6B57]">{formError}</p>}
              </form>
            </>
          )}
        </div>

        {!confirmedOrderId && items.length > 0 && (
          <div className="px-5 sm:px-6 py-4 sm:py-5 pb-6 border-t border-white/10 bg-[#120E0D] space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-white/65">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">Rs. {subtotal}</span>
              </div>
              <div className="flex justify-between text-white/65">
                <span>Rider Delivery (Free over Rs. 1,000)</span>
                <span className="font-mono tabular-nums">
                  {deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold pt-1.5 border-t border-white/10">
                <span>Total (Cash on Delivery)</span>
                <span className="font-mono tabular-nums text-[#FACC15]">Rs. {total}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 min-h-[44px] rounded-full bg-[#C81D18] hover:bg-[#DF241F] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer tabular-nums"
            >
              Confirm Order · Rs. {total}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
