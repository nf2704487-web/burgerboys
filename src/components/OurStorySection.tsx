import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DOUGH_IMAGE, PIZZAS, SAUCE_PREP_IMAGE, STORY_STEPS } from '../data/pizzas';

gsap.registerPlugin(ScrollTrigger);

const FINISHED_PIZZA =
  PIZZAS.find((p) => p.image.includes('cutout_margherita')) ?? PIZZAS[0];

export function OurStorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const flourCanvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const idx = Math.min(3, Math.floor(p * 3.99));
          setStepIdx(idx);
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const canvas = flourCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 480;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: (Math.sin(i * 73.1) * 0.5 + 0.5) * size,
      y: (Math.cos(i * 41.7) * 0.5 + 0.5) * size,
      r: 1 + (i % 4) * 0.85,
      vx: Math.sin(i * 19.3) * 0.35,
      vy: -0.25 - (i % 3) * 0.22,
      alpha: 0.25 + (i % 5) * 0.12,
    }));

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const isOvenStage = stepIdx === 3;
      particles.forEach((pt) => {
        pt.x = (pt.x + pt.vx + size) % size;
        pt.y = (pt.y + pt.vy + size) % size;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = isOvenStage
          ? `rgba(255, 118, 42, ${pt.alpha})`
          : `rgba(255, 252, 245, ${pt.alpha * 0.8})`;
        ctx.fill();
      });
      rafId = requestAnimationFrame(render);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      rafId = requestAnimationFrame(render);
    }

    return () => cancelAnimationFrame(rafId);
  }, [stepIdx]);

  const jumpToStep = (idx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = top + scrollable * ((idx + 0.3) / 4);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeStep = STORY_STEPS[stepIdx];

  const sauceRevealPct = Math.max(0, Math.min(100, ((progress - 0.18) / 0.38) * 100));
  const prepOpacity = Math.max(0, Math.min(1, (progress - 0.18) / 0.12));
  const ovenPulse =
    progress >= 0.72 && progress < 0.88
      ? Math.sin(((progress - 0.72) / 0.16) * Math.PI)
      : 0;
  const bakedReveal = Math.max(0, Math.min(1, (progress - 0.78) / 0.15));

  return (
    <section
      id="story-section"
      ref={sectionRef}
      className="relative w-full h-[350vh] bg-[#F5F3EE] text-[#181311]"
      aria-label="Our Story — Craftsmanship"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center pt-14 md:pt-16 pb-4">
        <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-5 sm:gap-7 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7A7067] mb-1.5 md:mb-3">
              OUR STORY
            </p>
            <h2
              className="font-display font-extrabold uppercase leading-[0.88] tracking-tight mb-4 md:mb-10"
              style={{ fontSize: 'clamp(2.25rem, 5.4vw, 5.2rem)' }}
            >
              GOOD PIZZA TAKES{' '}
              <span className="text-[#C81D18]">GOOD THINGS.</span>
            </h2>

            <div className="min-h-[120px] md:min-h-[168px]">
              <p className="font-mono text-[11px] md:text-xs font-semibold tabular-nums tracking-[0.18em] text-[#8B7E74] mb-1">
                {activeStep.step}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-0.5 text-[#181311]">
                {activeStep.title}
              </h3>
              <p
                dir="rtl"
                lang="ur"
                className="font-urdu text-base sm:text-lg md:text-xl font-bold text-[#C81D18] text-right mb-1.5"
              >
                {activeStep.urduTitle}
              </p>
              <p className="text-xs sm:text-sm md:text-base text-[#524942] leading-relaxed max-w-md mb-1">
                {activeStep.description}
              </p>
              <p
                dir="rtl"
                lang="ur"
                className="font-urdu text-xs sm:text-sm text-[#524942] text-right max-w-md"
              >
                {activeStep.urduDescription}
              </p>
            </div>

            <div className="mt-4 md:mt-8 flex items-center gap-3">
              {STORY_STEPS.map((st, idx) => {
                const isActive = idx === stepIdx;
                const isDone = idx < stepIdx;
                return (
                  <button
                    key={st.step}
                    type="button"
                    aria-label={`Jump to ${st.title}`}
                    onClick={() => jumpToStep(idx)}
                    className="group py-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C81D18]"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-12 bg-[#C81D18]'
                          : isDone
                            ? 'w-7 bg-[#181311]/55'
                            : 'w-6 bg-[#181311]/20 group-hover:bg-[#181311]/45'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="relative w-[235px] h-[235px] sm:w-[330px] sm:h-[330px] lg:w-[490px] lg:h-[490px]">
              <div
                aria-hidden="true"
                className="absolute -inset-6 md:-inset-8 rounded-full transition-opacity duration-300 pointer-events-none"
                style={{
                  opacity: Math.max(ovenPulse, bakedReveal * 0.45),
                  background:
                    'radial-gradient(circle, rgba(220,58,20,0.42) 0%, rgba(18,12,10,0.85) 56%, transparent 74%)',
                }}
              />

              <div
                className="relative w-full h-full"
                style={{
                  transform: `rotate(${progress * 110}deg)`,
                }}
              >
                <img
                  src={DOUGH_IMAGE}
                  alt="Hand-stretched raw artisan pizza dough"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  style={{
                    transform: 'scale(1.16)',
                    opacity: 1 - bakedReveal,
                    filter: 'drop-shadow(0 24px 36px rgba(24,18,14,0.26))',
                  }}
                />

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    opacity: prepOpacity * (1 - bakedReveal),
                    WebkitMaskImage: `radial-gradient(circle, black ${
                      sauceRevealPct * 0.52
                    }%, transparent ${sauceRevealPct * 0.52 + 12}%)`,
                    maskImage: `radial-gradient(circle, black ${
                      sauceRevealPct * 0.52
                    }%, transparent ${sauceRevealPct * 0.52 + 12}%)`,
                  }}
                >
                  <img
                    src={SAUCE_PREP_IMAGE}
                    alt="Raw dough layered with San Marzano tomato sauce and torn mozzarella"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                    style={{
                      transform: 'scale(1.16)',
                      filter: 'drop-shadow(0 24px 36px rgba(24,18,14,0.28))',
                    }}
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full pointer-events-none transition-opacity duration-300"
                  style={{
                    opacity: ovenPulse * 0.72,
                    background:
                      'radial-gradient(circle, rgba(255,95,28,0.6) 0%, rgba(20,10,6,0.92) 72%, transparent 95%)',
                    mixBlendMode: 'multiply',
                  }}
                />

                <img
                  src={FINISHED_PIZZA.image}
                  alt="Finished blistered Pakistani pizza"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none transition-opacity duration-300"
                  style={{
                    transform: `scale(${FINISHED_PIZZA.cropScale})`,
                    opacity: bakedReveal,
                    filter: 'drop-shadow(0 28px 46px rgba(24,18,14,0.4))',
                  }}
                />
              </div>

              <canvas
                ref={flourCanvasRef}
                aria-hidden="true"
                className="absolute inset-0 w-full h-full rounded-full pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
