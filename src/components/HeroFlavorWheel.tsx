import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { PIZZAS, PIZZA_SIZE_PRICES, PizzaSize } from '../data/pizzas';
import { PizzaDisc } from './PizzaDisc';
import { FloatingIngredients } from './FloatingIngredients';

gsap.registerPlugin(ScrollTrigger);

interface HeroFlavorWheelProps {
  onSelectPizzaForOrder: (pizzaId: string, size?: PizzaSize) => void;
}

const SIZES: PizzaSize[] = ['Small', 'Medium', 'Large'];

export function HeroFlavorWheel({ onSelectPizzaForOrder }: HeroFlavorWheelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<PizzaSize>('Medium');
  const [scrollRotation, setScrollRotation] = useState(0);
  const [zoomScale, setZoomScale] = useState(1);
  const [uiFade, setUiFade] = useState(1);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const activeIndexRef = useRef(0);
  const velocityRef = useRef(0);

  const activePizza = PIZZAS[activeIndex];
  const activePrice = PIZZA_SIZE_PRICES[selectedSize];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.65,
        onUpdate: (self) => {
          const p = self.progress;
          const wheelEnd = 0.84;
          const v = Math.min(Math.abs(self.getVelocity()) / 1800, 1.5);
          velocityRef.current = v;

          if (p <= wheelEnd) {
            const wheelProgress = p / wheelEnd;
            const rawIdx = Math.min(
              PIZZAS.length - 1,
              Math.floor(wheelProgress * PIZZAS.length)
            );
            if (rawIdx !== activeIndexRef.current) {
              activeIndexRef.current = rawIdx;
              setActiveIndex(rawIdx);
            }
            setScrollRotation(wheelProgress * 320);
            setZoomScale(1);
            setUiFade(1);
          } else {
            const zoomT = (p - wheelEnd) / (1 - wheelEnd);
            const eased = zoomT * zoomT * (3 - 2 * zoomT);
            setZoomScale(1 + eased * 2.5);
            setScrollRotation(320 + eased * 35);
            setUiFade(Math.max(0, 1 - eased * 1.9));
          }
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const pizza = PIZZAS[activeIndexRef.current];
      time += 0.018 + velocityRef.current * 0.025;
      velocityRef.current *= 0.92;

      ctx.clearRect(0, 0, w, h);

      const isMobile = w < 768;
      const cx = w * 0.5;
      const cy = isMobile ? h * 0.44 : h * 0.68;
      const maxR = Math.max(w, h) * 0.65;

      const grad = ctx.createRadialGradient(cx, cy, maxR * 0.05, cx, cy, maxR);
      grad.addColorStop(0, pizza.bgGlowHex + '55');
      grad.addColorStop(0.45, pizza.bgGlowHex + '22');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        const baseR = Math.min(w, h) * (isMobile ? 0.23 + ring * 0.09 : 0.28 + ring * 0.11);
        const steps = 96;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const wave =
            Math.sin(a * 4 + time + ring * 1.4) * 10 +
            Math.cos(a * 7 - time * 1.3 + ring) * 6;
          const r = baseR + wave;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = pizza.ringColor;
        ctx.lineWidth = ring === 0 ? 2 : 1.25;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollToPizzaIndex = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(PIZZAS.length - 1, idx));
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetProgress = ((clamped + 0.35) / PIZZAS.length) * 0.84;
    const targetY = top + scrollable * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouseOffset({ x: nx, y: ny });
  };

  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative w-full h-[520vh]"
      aria-label="Signature Pizza Flavor Wheel"
    >
      <div
        onMouseMove={handleMouseMove}
        className="sticky top-0 h-screen w-full overflow-hidden transition-colors duration-700 ease-out"
        style={{
          backgroundColor: activePizza.bgHex,
          color: activePizza.textColor,
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-700"
          style={{
            background: `radial-gradient(circle at 50% 54%, ${activePizza.bgGlowHex}44 0%, transparent 58%)`,
          }}
        />

        {/* Mobile bottom legibility scrim */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-[44%] pointer-events-none z-10"
          style={{
            background: activePizza.isLightBg
              ? 'linear-gradient(to top, rgba(233,207,160,0.96) 55%, rgba(233,207,160,0) 100%)'
              : 'linear-gradient(to top, rgba(0,0,0,0.52) 55%, rgba(0,0,0,0) 100%)',
          }}
        />

        <div style={{ opacity: uiFade }} className="transition-opacity duration-200">
          <FloatingIngredients
            kinds={activePizza.floatingIngredients}
            mouseOffset={mouseOffset}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-4 sm:px-6 md:px-10 pt-16 md:pt-20 pb-5 md:pb-8 flex flex-col justify-between">
          {/* Top Display Header */}
          <div
            className="text-center mt-1 md:mt-4 pointer-events-none select-none transition-opacity duration-200"
            style={{ opacity: uiFade }}
          >
            <p
              className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.26em] mb-1"
              style={{ color: activePizza.mutedTextColor }}
            >
              {activePizza.kicker}
            </p>
            <h1
              key={activePizza.id}
              className="font-display font-extrabold uppercase tracking-tight leading-[0.84] mx-auto"
              style={{
                fontSize: 'clamp(3.25rem, 12.2vw, 11.5rem)',
                color: activePizza.textColor,
              }}
            >
              {activePizza.heroWord}
            </h1>
          </div>

          {/* Center-Bottom Giant Rotating Photorealistic Pizza (centered cleanly on mobile, bottom-bleed on desktop) */}
          <div
            className="absolute left-1/2 top-[27%] sm:top-[28%] md:top-auto md:bottom-[-22%] -translate-x-1/2 pointer-events-none will-change-transform"
            style={{
              transform: `translate3d(-50%, 0, 0) scale(${zoomScale})`,
            }}
          >
            <div
              className="relative w-[min(68vw,275px)] h-[min(68vw,275px)] sm:w-[min(56vw,340px)] sm:h-[min(56vw,340px)] md:w-[min(48vw,620px)] md:h-[min(48vw,620px)] transition-transform duration-150 ease-out"
              style={{
                transform: `rotate(${scrollRotation}deg)`,
              }}
            >
              {PIZZAS.map((pizza, idx) => (
                <div
                  key={pizza.id}
                  className="absolute inset-0 transition-all duration-500 ease-out"
                  style={{
                    opacity: idx === activeIndex ? 1 : 0,
                    transform: idx === activeIndex ? 'scale(1)' : 'scale(0.92)',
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
              ))}
            </div>
          </div>

          {/* Bottom Content Block */}
          <div
            className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 transition-opacity duration-200"
            style={{ opacity: uiFade }}
          >
            {/* Mobile Horizontal 5-Pizza Thumbnail Selector */}
            <div className="flex md:hidden items-center justify-center gap-2.5 pb-1">
              {PIZZAS.map((pizza, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pizza.id}
                    type="button"
                    aria-label={`Select ${pizza.name}`}
                    onClick={() => scrollToPizzaIndex(idx)}
                    className={`relative rounded-full transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-10 h-10 scale-110' : 'w-7 h-7 opacity-60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -inset-1 rounded-full transition-opacity duration-300 ${
                        isActive
                          ? activePizza.isLightBg
                            ? 'border-2 border-[#2B1F12] opacity-100'
                            : 'border-2 border-white opacity-100'
                          : 'opacity-0'
                      }`}
                    />
                    <PizzaDisc
                      src={pizza.image}
                      alt={pizza.name}
                      cropScale={pizza.cropScale}
                      className="w-full h-full"
                      shadowIntensity="soft"
                    />
                  </button>
                );
              })}
            </div>

            <div className="max-w-full md:max-w-md">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-1">
                <span className="font-mono text-xs md:text-sm font-semibold tabular-nums opacity-80">
                  {activePizza.index}
                </span>
                <span className="font-display text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-wide">
                  {activePizza.name}
                </span>
                <span
                  dir="rtl"
                  lang="ur"
                  className="font-urdu text-sm sm:text-base md:text-lg font-semibold opacity-95"
                >
                  {activePizza.urduName}
                </span>
              </div>
              <p
                className="text-xs md:text-sm leading-relaxed mb-1 line-clamp-2 md:line-clamp-none"
                style={{ color: activePizza.mutedTextColor }}
              >
                {activePizza.description}
              </p>
              <p
                dir="rtl"
                lang="ur"
                className="font-urdu text-[11px] sm:text-xs md:text-sm mb-2.5 md:mb-4 line-clamp-1 md:line-clamp-none text-right"
                style={{ color: activePizza.mutedTextColor }}
              >
                {activePizza.urduDesc}
              </p>

              <div className="flex flex-wrap items-center gap-2 md:gap-2.5 mb-3">
                {SIZES.map((sz) => {
                  const isSz = sz === selectedSize;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isSz
                          ? activePizza.isLightBg
                            ? 'bg-[#2B1F12] text-white'
                            : 'bg-white text-[#181311]'
                          : activePizza.isLightBg
                            ? 'bg-black/10 text-[#2B1F12] hover:bg-black/20'
                            : 'bg-white/12 text-white/85 hover:bg-white/22'
                      }`}
                    >
                      {sz} · Rs. {PIZZA_SIZE_PRICES[sz]}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5 md:gap-3">
                <button
                  type="button"
                  aria-label="Previous pizza flavor"
                  onClick={() =>
                    scrollToPizzaIndex((activeIndex - 1 + PIZZAS.length) % PIZZAS.length)
                  }
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    activePizza.isLightBg
                      ? 'border-black/25 hover:bg-black/10 text-[#2B1F12]'
                      : 'border-white/35 hover:bg-white/15 text-white'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next pizza flavor"
                  onClick={() => scrollToPizzaIndex((activeIndex + 1) % PIZZAS.length)}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    activePizza.isLightBg
                      ? 'border-black/25 hover:bg-black/10 text-[#2B1F12]'
                      : 'border-white/35 hover:bg-white/15 text-white'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPizzaForOrder(activePizza.id, selectedSize)}
                  className={`ml-1 px-4 py-2.5 min-h-[40px] rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                    activePizza.isLightBg
                      ? 'bg-[#2B1F12] text-white hover:bg-[#C81D18]'
                      : 'bg-white text-[#181311] hover:bg-[#F5E6D3]'
                  }`}
                >
                  Order {selectedSize} · Rs. {activePrice}
                </button>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-80">
              <span>Scroll to explore</span>
              <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
            </div>
          </div>
        </div>

        {/* Desktop Right-Edge 5-Pizza Thumbnail Selector Dock */}
        <div
          style={{ opacity: uiFade }}
          className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 transition-opacity duration-200"
        >
          {PIZZAS.map((pizza, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pizza.id}
                type="button"
                aria-label={`Select ${pizza.name}`}
                onClick={() => scrollToPizzaIndex(idx)}
                className={`group relative rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive ? 'w-12 h-12 scale-110' : 'w-9 h-9 opacity-65 hover:opacity-100'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -inset-1 rounded-full transition-opacity duration-300 ${
                    isActive
                      ? activePizza.isLightBg
                        ? 'border-2 border-[#2B1F12] opacity-100'
                        : 'border-2 border-white opacity-100'
                      : 'opacity-0'
                  }`}
                />
                <PizzaDisc
                  src={pizza.image}
                  alt={pizza.name}
                  cropScale={pizza.cropScale}
                  className="w-full h-full"
                  shadowIntensity="soft"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
