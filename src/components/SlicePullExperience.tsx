import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PIZZAS } from '../data/pizzas';
import { FloatingIngredients } from './FloatingIngredients';

gsap.registerPlugin(ScrollTrigger);

const SLICE_PIZZA =
  PIZZAS.find((p) => p.image.includes('cutout_margherita')) ?? PIZZAS[0];

const BISECTOR_RAD = (-48 * Math.PI) / 180;
const EDGE1_RAD = (-72 * Math.PI) / 180;
const EDGE2_RAD = (-24 * Math.PI) / 180;

interface CheeseWeb {
  edge: 1 | 2;
  tA: number;
  tB: number;
  baseWidth: number;
  waistRatio: number;
  sag: number;
  snapAt: number;
  kind: 'web' | 'filament';
}

const CHEESE_WEBS: CheeseWeb[] = [
  { edge: 1, tA: 0.065, tB: 0.085, baseWidth: 16, waistRatio: 0.24, sag: 8, snapAt: 0.96, kind: 'web' },
  { edge: 1, tA: 0.095, tB: 0.11, baseWidth: 11, waistRatio: 0.18, sag: 11, snapAt: 0.92, kind: 'web' },
  { edge: 2, tA: 0.075, tB: 0.068, baseWidth: 15, waistRatio: 0.22, sag: 10, snapAt: 0.95, kind: 'web' },
  { edge: 2, tA: 0.115, tB: 0.135, baseWidth: 10, waistRatio: 0.16, sag: 13, snapAt: 0.89, kind: 'web' },

  { edge: 2, tA: 0.215, tB: 0.235, baseWidth: 18, waistRatio: 0.2, sag: 16, snapAt: 0.94, kind: 'web' },
  { edge: 2, tA: 0.255, tB: 0.245, baseWidth: 9, waistRatio: 0.14, sag: 14, snapAt: 0.85, kind: 'web' },
  { edge: 1, tA: 0.23, tB: 0.21, baseWidth: 12, waistRatio: 0.16, sag: 15, snapAt: 0.88, kind: 'web' },
  { edge: 2, tA: 0.305, tB: 0.295, baseWidth: 11, waistRatio: 0.15, sag: 12, snapAt: 0.82, kind: 'web' },

  { edge: 1, tA: 0.055, tB: 0.072, baseWidth: 2.6, waistRatio: 0.35, sag: 14, snapAt: 0.86, kind: 'filament' },
  { edge: 1, tA: 0.082, tB: 0.062, baseWidth: 2.2, waistRatio: 0.35, sag: 9, snapAt: 0.78, kind: 'filament' },
  { edge: 1, tA: 0.125, tB: 0.145, baseWidth: 2.4, waistRatio: 0.32, sag: 16, snapAt: 0.81, kind: 'filament' },
  { edge: 1, tA: 0.175, tB: 0.195, baseWidth: 2.0, waistRatio: 0.3, sag: 13, snapAt: 0.74, kind: 'filament' },
  { edge: 1, tA: 0.25, tB: 0.275, baseWidth: 2.8, waistRatio: 0.32, sag: 18, snapAt: 0.84, kind: 'filament' },
  { edge: 1, tA: 0.285, tB: 0.265, baseWidth: 1.9, waistRatio: 0.3, sag: 12, snapAt: 0.72, kind: 'filament' },

  { edge: 2, tA: 0.09, tB: 0.105, baseWidth: 2.6, waistRatio: 0.34, sag: 11, snapAt: 0.87, kind: 'filament' },
  { edge: 2, tA: 0.145, tB: 0.128, baseWidth: 2.1, waistRatio: 0.32, sag: 15, snapAt: 0.76, kind: 'filament' },
  { edge: 2, tA: 0.185, tB: 0.21, baseWidth: 2.7, waistRatio: 0.3, sag: 17, snapAt: 0.83, kind: 'filament' },
  { edge: 2, tA: 0.238, tB: 0.262, baseWidth: 2.3, waistRatio: 0.32, sag: 19, snapAt: 0.79, kind: 'filament' },
  { edge: 2, tA: 0.275, tB: 0.258, baseWidth: 2.0, waistRatio: 0.3, sag: 14, snapAt: 0.73, kind: 'filament' },
  { edge: 2, tA: 0.315, tB: 0.325, baseWidth: 2.4, waistRatio: 0.3, sag: 11, snapAt: 0.75, kind: 'filament' },
];

export function SlicePullExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bridgeCanvasRef = useRef<HTMLCanvasElement>(null);
  const seamCanvasRef = useRef<HTMLCanvasElement>(null);
  const [pull, setPull] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const [boxSize, setBoxSize] = useState(490);

  const effectivePull = manualOverride !== null ? manualOverride : pull;

  // Keep stage dimensions reactive for mobile/desktop resizing
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateSize = () => {
      if (stage.clientWidth > 0) setBoxSize(stage.clientWidth);
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          const raw = Math.max(0, Math.min(1, (self.progress - 0.08) / 0.82));
          setManualOverride(null);
          setPull(raw);
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const maxPullPx = boxSize * 0.225;
  const dx = Math.cos(BISECTOR_RAD) * effectivePull * maxPullPx;
  const dy = Math.sin(BISECTOR_RAD) * effectivePull * maxPullPx;
  const sliceRotDeg = effectivePull * 3.2;
  const sliceScale = 1 + effectivePull * 0.055;
  const sizeRatio = boxSize / 490;

  useEffect(() => {
    const bridgeCanvas = bridgeCanvasRef.current;
    const seamCanvas = seamCanvasRef.current;
    if (!bridgeCanvas || !seamCanvas || boxSize <= 0) return;

    const bCtx = bridgeCanvas.getContext('2d');
    const sCtx = seamCanvas.getContext('2d');
    if (!bCtx || !sCtx) return;

    const pad = Math.round(boxSize * 0.16);
    const canvasSize = boxSize + pad * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    for (const c of [bridgeCanvas, seamCanvas]) {
      c.width = canvasSize * dpr;
      c.height = canvasSize * dpr;
    }
    bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bCtx.clearRect(0, 0, canvasSize, canvasSize);
    sCtx.clearRect(0, 0, canvasSize, canvasSize);

    if (effectivePull <= 0.015) return;

    const cx = canvasSize * 0.5;
    const cy = canvasSize * 0.5;
    const rotRad = (sliceRotDeg * Math.PI) / 180;
    const cosR = Math.cos(rotRad);
    const sinR = Math.sin(rotRad);

    const transformSlicePoint = (px: number, py: number) => {
      const rx = (px - cx) * sliceScale;
      const ry = (py - cy) * sliceScale;
      return {
        x: cx + dx + (rx * cosR - ry * sinR),
        y: cy + dy + (rx * sinR + ry * cosR),
      };
    };

    const drawSeamPuddle = (x: number, y: number, radius: number, alpha: number) => {
      if (alpha <= 0.02) return;
      const g = sCtx.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, `rgba(255, 250, 232, ${0.92 * alpha})`);
      g.addColorStop(0.5, `rgba(250, 230, 174, ${0.65 * alpha})`);
      g.addColorStop(1, 'rgba(240, 195, 108, 0)');
      sCtx.fillStyle = g;
      sCtx.beginPath();
      sCtx.arc(x, y, radius, 0, Math.PI * 2);
      sCtx.fill();
    };

    CHEESE_WEBS.forEach((item) => {
      const angle = item.edge === 1 ? EDGE1_RAD : EDGE2_RAD;
      const rA = boxSize * item.tA;
      const rB = boxSize * item.tB;

      const ax = cx + Math.cos(angle) * rA;
      const ay = cy + Math.sin(angle) * rA;

      const bPt = transformSlicePoint(
        cx + Math.cos(angle) * rB,
        cy + Math.sin(angle) * rB
      );
      const bx = bPt.x;
      const by = bPt.y;

      const span = Math.hypot(bx - ax, by - ay);
      if (span < 2) return;

      const scaledBaseW = item.baseWidth * Math.max(0.58, sizeRatio);

      if (effectivePull >= item.snapAt) {
        const recoil = Math.min(1, (effectivePull - item.snapAt) / 0.1);
        const fade = Math.max(0, 1 - recoil * 0.75);
        if (item.kind === 'web') {
          drawSeamPuddle(ax, ay, scaledBaseW * 0.48, fade * 0.75);
          drawSeamPuddle(bx, by, scaledBaseW * 0.45, fade * 0.75);
          bCtx.save();
          bCtx.beginPath();
          bCtx.moveTo(bx, by);
          bCtx.quadraticCurveTo(
            bx - (bx - ax) * 0.06,
            by + 10 * sizeRatio * (1 - recoil * 0.5),
            bx - (bx - ax) * 0.03,
            by + 16 * sizeRatio * (1 - recoil * 0.6)
          );
          bCtx.strokeStyle = `rgba(255, 245, 212, ${0.72 * fade})`;
          bCtx.lineWidth = Math.max(1.4, 2.4 * sizeRatio);
          bCtx.lineCap = 'round';
          bCtx.stroke();
          bCtx.restore();
        }
        return;
      }

      const stretchT = effectivePull / item.snapAt;
      const sagAmount = item.sag * sizeRatio * (0.25 + stretchT * 0.95);
      const midX = (ax + bx) * 0.5;
      const midY = (ay + by) * 0.5 + sagAmount;

      const vx = bx - ax;
      const vy = by - ay;
      const ux = -vy / span;
      const uy = vx / span;

      if (item.kind === 'filament') {
        const wLine = Math.max(0.55, scaledBaseW * (1 - stretchT * 0.65));
        const alpha = Math.max(0.28, 0.86 - stretchT * 0.45);
        bCtx.save();
        bCtx.beginPath();
        bCtx.moveTo(ax, ay);
        bCtx.quadraticCurveTo(midX, midY, bx, by);
        bCtx.strokeStyle = `rgba(255, 249, 228, ${alpha})`;
        bCtx.lineWidth = wLine;
        bCtx.lineCap = 'round';
        bCtx.stroke();
        bCtx.restore();
        return;
      }

      const endHalfW = scaledBaseW * 0.5 * (1 - stretchT * 0.36);
      const waistHalfW = Math.max(
        0.8,
        scaledBaseW * 0.5 * item.waistRatio * (1 - stretchT * 0.62)
      );

      const c1x = ax + vx * 0.24;
      const c1y = ay + vy * 0.24 + sagAmount * 0.42;
      const c2x = ax + vx * 0.76;
      const c2y = ay + vy * 0.76 + sagAmount * 0.42;

      const grad = bCtx.createLinearGradient(ax, ay, bx, by);
      grad.addColorStop(0, 'rgba(255, 248, 224, 0.96)');
      grad.addColorStop(0.25, 'rgba(255, 242, 200, 0.9)');
      grad.addColorStop(0.5, 'rgba(244, 206, 124, 0.84)');
      grad.addColorStop(0.75, 'rgba(255, 242, 202, 0.9)');
      grad.addColorStop(1, 'rgba(255, 248, 224, 0.96)');

      bCtx.save();
      bCtx.shadowColor = 'rgba(0, 0, 0, 0.42)';
      bCtx.shadowBlur = 7;
      bCtx.shadowOffsetY = 3;

      bCtx.beginPath();
      bCtx.moveTo(ax + ux * endHalfW, ay + uy * endHalfW);
      bCtx.bezierCurveTo(
        c1x + ux * (waistHalfW * 1.15),
        c1y + uy * (waistHalfW * 1.15),
        midX + ux * waistHalfW,
        midY + uy * waistHalfW,
        midX + ux * waistHalfW,
        midY + uy * waistHalfW
      );
      bCtx.bezierCurveTo(
        midX + ux * waistHalfW,
        midY + uy * waistHalfW,
        c2x + ux * (waistHalfW * 1.15),
        c2y + uy * (waistHalfW * 1.15),
        bx + ux * endHalfW * 0.95,
        by + uy * endHalfW * 0.95
      );
      bCtx.lineTo(bx - ux * endHalfW * 0.95, by - uy * endHalfW * 0.95);
      bCtx.bezierCurveTo(
        c2x - ux * (waistHalfW * 1.15),
        c2y - uy * (waistHalfW * 1.15),
        midX - ux * waistHalfW,
        midY - uy * waistHalfW,
        midX - ux * waistHalfW,
        midY - uy * waistHalfW
      );
      bCtx.bezierCurveTo(
        midX - ux * waistHalfW,
        midY - uy * waistHalfW,
        c1x - ux * (waistHalfW * 1.15),
        c1y - uy * (waistHalfW * 1.15),
        ax - ux * endHalfW,
        ay - uy * endHalfW
      );
      bCtx.closePath();
      bCtx.fillStyle = grad;
      bCtx.fill();

      bCtx.shadowColor = 'transparent';
      bCtx.beginPath();
      bCtx.moveTo(ax + ux * endHalfW * 0.35, ay + uy * endHalfW * 0.35);
      bCtx.quadraticCurveTo(
        midX + ux * waistHalfW * 0.35,
        midY + uy * waistHalfW * 0.35,
        bx + ux * endHalfW * 0.35,
        by + uy * endHalfW * 0.35
      );
      bCtx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      bCtx.lineWidth = Math.max(0.7, waistHalfW * 0.45);
      bCtx.lineCap = 'round';
      bCtx.stroke();
      bCtx.restore();

      const capFade = Math.min(1, effectivePull * 4) * (1 - stretchT * 0.25);
      drawSeamPuddle(ax, ay, endHalfW * 1.25, capFade);
      drawSeamPuddle(bx, by, endHalfW * 1.2, capFade);
    });
  }, [effectivePull, dx, dy, sliceRotDeg, sliceScale, boxSize, sizeRatio]);

  const stretchPercent = Math.round(effectivePull * 100);
  const statusText =
    effectivePull < 0.15
      ? 'Ready to pull · تیار ہے'
      : effectivePull < 0.78
        ? 'Stretching mozzarella · چیز کھنچ رہی ہے'
        : 'Clean release · مکمل سلائس';

  return (
    <section
      id="experience-section"
      ref={sectionRef}
      className="relative w-full h-[270vh] bg-[#181210] text-white"
      aria-label="The Experience — Cheese Stretch"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center pt-14 md:pt-16 pb-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 72% 52%, rgba(200, 29, 24, 0.16) 0%, rgba(24, 18, 16, 0.96) 64%)',
          }}
        />

        <FloatingIngredients
          kinds={['chili', 'basil', 'chili', 'garlic']}
          mouseOffset={{ x: effectivePull - 0.5, y: -effectivePull * 0.8 }}
          className="opacity-75"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FF5744] mb-1.5 md:mb-3">
              THE EXPERIENCE
            </p>
            <h2
              className="font-display font-extrabold uppercase leading-[0.88] tracking-tight mb-2 md:mb-4"
              style={{ fontSize: 'clamp(2.2rem, 5.8vw, 5.8rem)' }}
            >
              THIS IS WHAT CRAVINGS LOOK LIKE.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-white/75 leading-relaxed max-w-md mb-1.5">
              Keep scrolling and pull the first slice. Golden mozzarella stretches, thins and finally lets go.
            </p>
            <p
              dir="rtl"
              lang="ur"
              className="font-urdu text-xs sm:text-sm text-white/85 text-right max-w-md mb-4 md:mb-7"
            >
              اسکرول کرتے جائیں اور پہلا سلائس کھینچیں — گرما گرم پگھلتی ہوئی موزریلا چیز کا اصل مزہ۔
            </p>

            <div className="max-w-xs space-y-2.5 md:space-y-3">
              <div className="flex items-center justify-between text-[10px] md:text-[11px] font-mono uppercase tracking-[0.14em]">
                <span className="text-[#FF6B57]">STRETCH</span>
                <span className="tabular-nums text-white/80">
                  {stretchPercent}% · {statusText}
                </span>
              </div>
              <div className="w-full h-[3px] bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#FF4D38] to-[#FFD27D] transition-all duration-75"
                  style={{ width: `${Math.max(4, stretchPercent)}%` }}
                />
              </div>

              <div className="pt-1 flex items-center gap-3">
                <label
                  htmlFor="slice-pull-range"
                  className="text-[11px] font-medium text-white/55 whitespace-nowrap"
                >
                  Drag pull:
                </label>
                <input
                  id="slice-pull-range"
                  type="range"
                  min={0}
                  max={100}
                  value={stretchPercent}
                  onChange={(e) => setManualOverride(Number(e.target.value) / 100)}
                  className="w-full accent-[#FF5744] cursor-pointer h-6"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex items-center justify-center pt-1 lg:pt-0">
            <div
              ref={stageRef}
              className="relative w-[240px] h-[240px] sm:w-[340px] sm:h-[340px] lg:w-[490px] lg:h-[490px]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  clipPath: 'polygon(50% 50%, 66.2% 0%, 100% 0%, 100% 27.7%)',
                  opacity: Math.min(0.85, effectivePull * 3),
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(110, 26, 14, 0.38) 0%, rgba(36, 18, 14, 0.45) 30%, transparent 43%)',
                }}
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  clipPath: 'polygon(50% 50%, 100% 27.7%, 100% 100%, 0% 100%, 0% 0%, 66.2% 0%)',
                  filter: 'drop-shadow(0 28px 46px rgba(0,0,0,0.68))',
                }}
              >
                <img
                  src={SLICE_PIZZA.image}
                  alt="Pakistani Creamy Tikka pizza base"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                  style={{ transform: `scale(${SLICE_PIZZA.cropScale})` }}
                />
              </div>

              <canvas
                ref={bridgeCanvasRef}
                aria-hidden="true"
                className="absolute -inset-[16%] w-[132%] h-[132%] pointer-events-none z-10"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 z-15 will-change-transform pointer-events-none"
                style={{
                  transform: `translate3d(${dx - 2}px, ${dy + 5}px, 0) rotate(${sliceRotDeg}deg) scale(${sliceScale})`,
                  opacity: Math.min(1, effectivePull * 3),
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    clipPath: 'polygon(50% 50%, 66.2% 0%, 100% 0%, 100% 27.7%)',
                  }}
                >
                  <img
                    src={SLICE_PIZZA.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                    style={{
                      transform: `scale(${SLICE_PIZZA.cropScale})`,
                      filter: 'brightness(0.45) saturate(1.2)',
                    }}
                  />
                </div>
              </div>

              <div
                className="absolute inset-0 z-20 will-change-transform pointer-events-none"
                style={{
                  transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${sliceRotDeg}deg) scale(${sliceScale})`,
                  filter: `drop-shadow(${dx * 0.14}px ${18 + effectivePull * 20}px ${
                    26 + effectivePull * 20
                  }px rgba(0,0,0,0.72))`,
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    clipPath: 'polygon(50% 50%, 66.2% 0%, 100% 0%, 100% 27.7%)',
                  }}
                >
                  <img
                    src={SLICE_PIZZA.image}
                    alt="Pulled pizza slice with melted cheese"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                    style={{ transform: `scale(${SLICE_PIZZA.cropScale})` }}
                  />
                </div>
              </div>

              <canvas
                ref={seamCanvasRef}
                aria-hidden="true"
                className="absolute -inset-[16%] w-[132%] h-[132%] pointer-events-none z-30"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
