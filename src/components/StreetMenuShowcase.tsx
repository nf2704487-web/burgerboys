import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUp, Plus } from 'lucide-react';
import {
  STREET_CHAPTERS,
  STREET_MENU_ITEMS,
  StreetMenuItem,
} from '../data/pizzas';
import { StreetFoodIllustration } from './StreetFoodIllustration';
import { FloatingIngredients } from './FloatingIngredients';

gsap.registerPlugin(ScrollTrigger);

interface StreetMenuShowcaseProps {
  onAddStreetItem: (item: StreetMenuItem) => void;
}

export function StreetMenuShowcase({ onAddStreetItem }: StreetMenuShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [chapterProgress, setChapterProgress] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const activeIndexRef = useRef(0);
  const velocityRef = useRef(0);

  const activeChapter = STREET_CHAPTERS[activeIndex];
  const chapterItems = STREET_MENU_ITEMS.filter(
    (item) => item.category === activeChapter.category
  );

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
          velocityRef.current = Math.min(Math.abs(self.getVelocity()) / 1800, 1.5);

          const scaled = p * STREET_CHAPTERS.length;
          const idx = Math.min(STREET_CHAPTERS.length - 1, Math.floor(scaled));
          const localP = Math.max(0, Math.min(1, scaled - idx));

          if (idx !== activeIndexRef.current) {
            activeIndexRef.current = idx;
            setActiveIndex(idx);
          }
          setChapterProgress(localP);
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // Animated organic aura rings behind the floating street-food hero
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
      const chapter = STREET_CHAPTERS[activeIndexRef.current];
      time += 0.016 + velocityRef.current * 0.024;
      velocityRef.current *= 0.92;

      ctx.clearRect(0, 0, w, h);

      const isMobile = w < 1024;
      const cx = isMobile ? w * 0.5 : w * 0.68;
      const cy = isMobile ? h * 0.34 : h * 0.52;
      const maxR = Math.max(w, h) * 0.55;

      const grad = ctx.createRadialGradient(cx, cy, maxR * 0.04, cx, cy, maxR);
      grad.addColorStop(0, chapter.glowHex + '4D');
      grad.addColorStop(0.48, chapter.glowHex + '1F');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        const baseR = Math.min(w, h) * (isMobile ? 0.19 + ring * 0.075 : 0.21 + ring * 0.09);
        const steps = 84;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const wave =
            Math.sin(a * 3 + time + ring * 1.3) * 9 +
            Math.cos(a * 6 - time * 1.2 + ring) * 5;
          const r = baseR + wave;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = chapter.ringColor;
        ctx.lineWidth = ring === 0 ? 1.8 : 1.1;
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

  const jumpToChapter = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(STREET_CHAPTERS.length - 1, idx));
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetProgress = (clamped + 0.35) / STREET_CHAPTERS.length;
    window.scrollTo({ top: top + scrollable * targetProgress, behavior: 'smooth' });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setMouseOffset({
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    });
  };

  // Gentle scroll-scrubbed scale + 3D-feel tilt for photorealistic showcase item
  const tiltDeg = (chapterProgress - 0.5) * 14;
  const floatScale = 0.94 + Math.sin(chapterProgress * Math.PI) * 0.11;
  const parallaxY = (0.5 - chapterProgress) * 26;

  return (
    <section
      id="street-menu-section"
      ref={containerRef}
      className="relative w-full h-[420vh]"
      aria-label="Burgers, Paratha Rolls, Club Sandwiches and Finger Chips"
    >
      <div
        onMouseMove={handleMouseMove}
        className="sticky top-0 h-screen w-full overflow-hidden transition-colors duration-700 ease-out flex items-center pt-14 md:pt-16 pb-4"
        style={{
          backgroundColor: activeChapter.bgHex,
          color: activeChapter.textColor,
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        <FloatingIngredients
          kinds={activeChapter.floatingIngredients}
          mouseOffset={mouseOffset}
          className="opacity-75"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 md:px-14 lg:pr-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-3 sm:gap-5 lg:gap-8">
          {/* Food Visual Stage (First on mobile, Right on desktop) */}
          <div className="lg:col-span-6 lg:order-2 flex items-center justify-center relative">
            <div className="relative w-[205px] h-[175px] sm:w-[275px] sm:h-[245px] lg:w-[460px] lg:h-[430px] flex items-center justify-center">
              {/* Secondary Cup of Finger Chips floating on Fries chapter */}
              {activeChapter.secondaryImage && (
                <div
                  className="absolute -left-4 sm:-left-6 lg:-left-10 bottom-1 sm:bottom-3 w-[105px] h-[105px] sm:w-[145px] sm:h-[145px] lg:w-[235px] lg:h-[235px] z-20 will-change-transform pointer-events-none"
                  style={{
                    transform: `translate3d(${mouseOffset.x * -12}px, ${-parallaxY * 0.8}px, 0) rotate(${-10 + tiltDeg * 0.6}deg)`,
                  }}
                >
                  <StreetFoodIllustration
                    src={activeChapter.secondaryImage}
                    alt="Crispy golden Finger Chips cup"
                    className="w-full h-full"
                    shadowIntensity="deep"
                  />
                </div>
              )}

              {/* Primary Hero Food Cutout */}
              {STREET_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={chap.id}
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out pointer-events-none ${
                      chap.secondaryImage ? 'pl-8 sm:pl-12 lg:pl-20' : ''
                    }`}
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive
                        ? `translate3d(${mouseOffset.x * 14}px, ${parallaxY}px, 0) rotate(${tiltDeg * 0.45}deg) scale(${floatScale})`
                        : 'translate3d(0, 32px, 0) scale(0.86)',
                      ...(chap.id === 'roll-chapter'
                        ? {
                            WebkitMaskImage:
                              'linear-gradient(to right, transparent 0%, black 11%, black 100%)',
                            maskImage:
                              'linear-gradient(to right, transparent 0%, black 11%, black 100%)',
                          }
                        : {}),
                    }}
                  >
                    <StreetFoodIllustration
                      src={chap.image}
                      alt={chap.heroTitle}
                      className="w-full h-full"
                      shadowIntensity="deep"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Copy + Interactive Menu Rows (Left on desktop, Second on mobile) */}
          <div className="lg:col-span-6 lg:order-1 flex flex-col justify-center">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <p
                className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.26em]"
                style={{ color: activeChapter.accentHex }}
              >
                {activeChapter.index} {activeChapter.kicker}
              </p>

              {/* Mobile Quick Step Buttons */}
              <div className="flex lg:hidden items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous street food category"
                  onClick={() =>
                    jumpToChapter(
                      (activeIndex - 1 + STREET_CHAPTERS.length) % STREET_CHAPTERS.length
                    )
                  }
                  className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer ${
                    activeChapter.isLightBg
                      ? 'border-black/25 text-[#24190E]'
                      : 'border-white/30 text-white'
                  }`}
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next street food category"
                  onClick={() => jumpToChapter((activeIndex + 1) % STREET_CHAPTERS.length)}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer ${
                    activeChapter.isLightBg
                      ? 'border-black/25 text-[#24190E]'
                      : 'border-white/30 text-white'
                  }`}
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 mb-1">
              <h2
                key={activeChapter.id}
                className="font-display font-extrabold uppercase leading-[0.86] tracking-tight"
                style={{ fontSize: 'clamp(2.15rem, 5.6vw, 5.2rem)' }}
              >
                {activeChapter.heroTitle}
              </h2>
              <p
                dir="rtl"
                lang="ur"
                className="font-urdu text-lg sm:text-2xl md:text-3xl font-bold"
                style={{ color: activeChapter.accentHex }}
              >
                {activeChapter.urduTitle}
              </p>
            </div>

            <p
              className="text-xs sm:text-sm leading-relaxed max-w-lg mb-1 line-clamp-2 md:line-clamp-none"
              style={{ color: activeChapter.mutedColor }}
            >
              {activeChapter.subtitle}
            </p>
            <p
              dir="rtl"
              lang="ur"
              className="font-urdu text-[11px] sm:text-xs md:text-sm text-right max-w-lg mb-2.5 md:mb-4 line-clamp-1 md:line-clamp-none"
              style={{ color: activeChapter.mutedColor }}
            >
              {activeChapter.urduSubtitle}
            </p>

            {/* Mobile Horizontal Category Photo Dock */}
            <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
              {STREET_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? activeChapter.isLightBg
                          ? 'bg-[#24190E] text-white'
                          : 'bg-white text-[#181311]'
                        : activeChapter.isLightBg
                          ? 'bg-black/10 text-[#24190E]'
                          : 'bg-white/12 text-white/85'
                    }`}
                  >
                    <StreetFoodIllustration
                      src={chap.secondaryImage ?? chap.image}
                      alt={chap.category}
                      className="w-6 h-6 shrink-0"
                      shadowIntensity="soft"
                    />
                    <span>{chap.category}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Menu Item Rows for Current Scroll Chapter */}
            <div className="space-y-1.5 sm:space-y-2 max-w-xl">
              {chapterItems.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center justify-between gap-3 px-3.5 py-1.5 sm:py-2 rounded-xl transition-all duration-200 border"
                  style={{
                    backgroundColor: activeChapter.isLightBg
                      ? 'rgba(36, 25, 14, 0.06)'
                      : 'rgba(0, 0, 0, 0.24)',
                    borderColor: activeChapter.isLightBg
                      ? 'rgba(36, 25, 14, 0.14)'
                      : 'rgba(255, 255, 255, 0.14)',
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <h3 className="font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-tight truncate">
                          {item.name}
                        </h3>
                        <span className="hidden md:inline text-[10px] font-mono uppercase tracking-[0.14em] opacity-70">
                          · {item.badge}
                        </span>
                      </div>
                      <span
                        dir="rtl"
                        lang="ur"
                        className="font-urdu text-xs sm:text-sm md:text-base font-semibold opacity-95"
                      >
                        {item.urduName}
                      </span>
                    </div>
                    <p
                      className="hidden sm:block text-xs truncate opacity-80"
                      style={{ color: activeChapter.mutedColor }}
                    >
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddStreetItem(item)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full text-xs font-semibold uppercase tracking-[0.1em] transition-transform duration-200 hover:scale-[1.03] cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                      activeChapter.isLightBg
                        ? 'bg-[#24190E] text-white hover:bg-[#C81D18]'
                        : 'bg-white text-[#181311] hover:bg-[#F5E6D3]'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Rs. {item.price}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Right-Edge Photorealistic Chapter Dock */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3.5">
          {STREET_CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={chap.id}
                type="button"
                aria-label={`Jump to ${chap.category}`}
                onClick={() => jumpToChapter(idx)}
                className={`group relative rounded-2xl p-1 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? 'w-14 h-14 scale-110 bg-white/18'
                    : 'w-11 h-11 opacity-65 hover:opacity-100 bg-black/20'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -inset-1 rounded-2xl transition-opacity duration-300 ${
                    isActive
                      ? activeChapter.isLightBg
                        ? 'border-2 border-[#24190E] opacity-100'
                        : 'border-2 border-white opacity-100'
                      : 'opacity-0'
                  }`}
                />
                <StreetFoodIllustration
                  src={chap.secondaryImage ?? chap.image}
                  alt={chap.category}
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
