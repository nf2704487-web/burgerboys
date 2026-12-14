import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PIZZAS, PIZZA_SIZE_PRICES, PizzaSize } from '../data/pizzas';
import { PizzaDisc } from './PizzaDisc';
import { FloatingIngredients } from './FloatingIngredients';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalMenuProps {
  onOrderPizza: (pizzaId: string, size?: PizzaSize) => void;
}

const SIZES: PizzaSize[] = ['Small', 'Medium', 'Large'];

export function HorizontalMenu({ onOrderPizza }: HorizontalMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [selectedSize, setSelectedSize] = useState<PizzaSize>('Medium');
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.7,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const totalPanels = PIZZAS.length;
  const panelWidthVw = isMobile ? 100 : 62;
  const maxTranslateVw = totalPanels * panelWidthVw - 100;
  const currentTranslateVw = progress * maxTranslateVw;

  return (
    <section
      id="menu-section"
      ref={containerRef}
      className="relative w-full h-[380vh] bg-[#120F0E]"
      aria-label="Pakistani Signature Pizzas"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div
          ref={trackRef}
          className="h-full flex will-change-transform"
          style={{
            width: `${totalPanels * panelWidthVw}vw`,
            transform: `translate3d(-${currentTranslateVw}vw, 0, 0)`,
          }}
        >
          {PIZZAS.map((pizza, idx) => {
            const discRotation = progress * 240 + idx * 32;
            const currentPrice = PIZZA_SIZE_PRICES[selectedSize];
            return (
              <article
                key={pizza.id}
                className="relative h-full shrink-0 flex flex-col justify-between px-5 sm:px-8 md:px-14 pt-18 md:pt-24 pb-16 md:pb-14 overflow-hidden border-r border-black/10"
                style={{
                  width: `${panelWidthVw}vw`,
                  backgroundColor: pizza.panelBg,
                  color: pizza.panelText,
                }}
              >
                <FloatingIngredients
                  kinds={pizza.floatingIngredients}
                  mouseOffset={{ x: (progress - 0.5) * 1.4, y: idx % 2 === 0 ? 0.5 : -0.5 }}
                  className="opacity-65"
                />

                {/* Top Metadata */}
                <div className="relative z-10 flex items-center justify-between text-xs font-mono tracking-[0.18em] uppercase opacity-75">
                  <span className="tabular-nums">{pizza.index} FLAVOUR</span>
                  <span className="tabular-nums font-semibold">
                    S Rs.350 · M Rs.700 · L Rs.900
                  </span>
                </div>

                {/* Mobile Centered Pizza */}
                <div className="md:hidden relative z-10 my-auto flex justify-center py-2">
                  <div
                    className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] pointer-events-none"
                    style={{ transform: `rotate(${discRotation}deg)` }}
                  >
                    <PizzaDisc
                      src={pizza.image}
                      alt={pizza.name}
                      cropScale={pizza.cropScale}
                      className="w-full h-full"
                      shadowIntensity="deep"
                    />
                  </div>
                </div>

                {/* Copy Block */}
                <div className="relative z-10 md:my-auto max-w-md md:pr-6">
                  <p
                    className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.24em] mb-1.5 md:mb-2"
                    style={{ color: pizza.panelAccent }}
                  >
                    {pizza.cravingLabel}
                  </p>
                  <h2
                    className="font-display font-extrabold uppercase leading-[0.88] tracking-tight mb-1 md:mb-2"
                    style={{ fontSize: 'clamp(2.25rem, 5.1vw, 4.9rem)' }}
                  >
                    {pizza.name}
                  </h2>
                  <p
                    dir="rtl"
                    lang="ur"
                    className="font-urdu text-lg sm:text-xl md:text-2xl font-bold text-right mb-2"
                    style={{ color: pizza.panelAccent }}
                  >
                    {pizza.urduName}
                  </p>
                  <p
                    className="text-xs sm:text-sm md:text-base leading-relaxed mb-1.5 md:mb-3 line-clamp-2 md:line-clamp-none"
                    style={{ color: pizza.panelMuted }}
                  >
                    {pizza.description}
                  </p>
                  <p
                    dir="rtl"
                    lang="ur"
                    className="font-urdu text-xs sm:text-sm text-right mb-3 md:mb-4 line-clamp-1 md:line-clamp-none"
                    style={{ color: pizza.panelMuted }}
                  >
                    {pizza.urduDesc}
                  </p>

                  <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] opacity-75 mb-3.5 md:mb-5 leading-relaxed">
                    {pizza.ingredients.join(' · ')}
                  </p>

                  {/* Interactive Size Selector */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {SIZES.map((sz) => {
                      const active = sz === selectedSize;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className="px-3 py-1.5 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0"
                          style={{
                            backgroundColor: active ? pizza.panelText : 'transparent',
                            color: active ? pizza.panelBg : pizza.panelText,
                            border: `1px solid ${active ? pizza.panelText : 'currentColor'}`,
                            opacity: active ? 1 : 0.65,
                          }}
                        >
                          {sz} · Rs. {PIZZA_SIZE_PRICES[sz]}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOrderPizza(pizza.id, selectedSize)}
                    className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-transform duration-200 hover:scale-[1.03] cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                    style={{
                      backgroundColor: pizza.panelText,
                      color: pizza.panelBg,
                    }}
                  >
                    <span>Order {selectedSize} · Rs. {currentPrice}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Desktop Straddling Right-Edge Pizza */}
                <div
                  className="hidden md:block absolute right-[-16%] top-1/2 -translate-y-1/2 w-[420px] h-[420px] lg:w-[520px] lg:h-[520px] pointer-events-none"
                  style={{
                    transform: `translate3d(0, -50%, 0) rotate(${discRotation}deg)`,
                  }}
                >
                  <PizzaDisc
                    src={pizza.image}
                    alt={pizza.name}
                    cropScale={pizza.cropScale}
                    className="w-full h-full"
                    shadowIntensity="deep"
                  />
                </div>

                <div className="hidden md:flex relative z-10 items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] opacity-60">
                  <span>100% HALAL DESI FLAVOURS</span>
                  <span aria-hidden="true">·</span>
                  <span>FRESH DAILY DOUGH</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="absolute bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/15">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/80">
            PIZZAS
          </span>
          <div className="w-24 sm:w-32 md:w-44 h-[2px] bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-75"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <span className="text-[10px] font-mono tabular-nums text-white/80">
            0{Math.min(5, Math.floor(progress * 4.99) + 1)} / 05
          </span>
        </div>
      </div>
    </section>
  );
}
