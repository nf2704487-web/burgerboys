import { useEffect, useRef } from 'react';
import { IngredientKind } from '../data/pizzas';

interface FloatingIngredientsProps {
  kinds: IngredientKind[];
  mouseOffset?: { x: number; y: number };
  className?: string;
}

const spriteCache = new Map<IngredientKind, string>();

function renderRealisticSprite(kind: IngredientKind): string {
  const cached = spriteCache.get(kind);
  if (cached) return cached;

  const size = 180;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const cx = size * 0.5;
  const cy = size * 0.5;

  if (kind === 'basil') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, -68);
    ctx.bezierCurveTo(44, -46, 56, 12, 34, 48);
    ctx.bezierCurveTo(18, 66, 6, 70, 0, 74);
    ctx.bezierCurveTo(-12, 68, -28, 56, -40, 34);
    ctx.bezierCurveTo(-54, -4, -36, -48, 0, -68);
    ctx.closePath();

    const grad = ctx.createLinearGradient(-40, -60, 45, 65);
    grad.addColorStop(0, '#72CF4E');
    grad.addColorStop(0.32, '#3C932C');
    grad.addColorStop(0.68, '#23661A');
    grad.addColorStop(1, '#10390D');
    ctx.fillStyle = grad;
    ctx.fill();

    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const y = -36 + i * 16;
      const g = ctx.createRadialGradient(side * 16, y, 1, side * 16, y, 20);
      g.addColorStop(0, 'rgba(148, 232, 108, 0.25)');
      g.addColorStop(1, 'rgba(12, 42, 10, 0)');
      ctx.fillStyle = g;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.moveTo(0, -62);
    ctx.quadraticCurveTo(-3, 8, 0, 72);
    ctx.strokeStyle = 'rgba(176, 240, 140, 0.52)';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    [-34, -14, 8, 30].forEach((vy) => {
      ctx.beginPath();
      ctx.moveTo(0, vy);
      ctx.quadraticCurveTo(18, vy - 8, 32, vy + 6);
      ctx.moveTo(0, vy + 4);
      ctx.quadraticCurveTo(-18, vy - 5, -30, vy + 9);
      ctx.strokeStyle = 'rgba(160, 228, 128, 0.34)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.ellipse(-15, -24, 9, 22, -0.32, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.fill();
    ctx.restore();
  } else if (kind === 'tomato') {
    ctx.save();
    ctx.translate(cx, cy);
    const rad = 54;
    const bodyGrad = ctx.createRadialGradient(-18, -20, 6, 0, 0, rad);
    bodyGrad.addColorStop(0, '#FF6D4E');
    bodyGrad.addColorStop(0.45, '#D42212');
    bodyGrad.addColorStop(0.85, '#8A0F08');
    bodyGrad.addColorStop(1, '#4A0603');
    ctx.beginPath();
    ctx.arc(0, 2, rad, 0, Math.PI * 2);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(-20, -20, 14, 7, -0.55, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 245, 240, 0.55)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-26, -12, 4, 2.5, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.fill();

    ctx.fillStyle = '#2B6E22';
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.translate(0, -34);
      ctx.rotate((i * Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(5, -10, 0, -20);
      ctx.quadraticCurveTo(-5, -10, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  } else if (kind === 'chili') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(-40, -48);
    ctx.bezierCurveTo(-12, -52, 34, -18, 52, 38);
    ctx.bezierCurveTo(56, 54, 42, 62, 30, 50);
    ctx.bezierCurveTo(10, 26, -14, -4, -44, -24);
    ctx.bezierCurveTo(-54, -32, -50, -46, -40, -48);
    ctx.closePath();

    const grad = ctx.createLinearGradient(-44, -44, 44, 54);
    grad.addColorStop(0, '#FF472E');
    grad.addColorStop(0.55, '#BF120A');
    grad.addColorStop(1, '#580503');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-30, -36);
    ctx.quadraticCurveTo(10, -8, 34, 34);
    ctx.strokeStyle = 'rgba(255, 220, 210, 0.42)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-42, -38);
    ctx.quadraticCurveTo(-56, -54, -66, -48);
    ctx.strokeStyle = '#337524';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  } else if (kind === 'pepperoni') {
    ctx.save();
    ctx.translate(cx, cy);
    const rad = 52;
    const cupGrad = ctx.createRadialGradient(-8, -8, 6, 0, 0, rad);
    cupGrad.addColorStop(0, '#C73828');
    cupGrad.addColorStop(0.68, '#8E1D13');
    cupGrad.addColorStop(0.9, '#4D0C07');
    cupGrad.addColorStop(1, '#260503');
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.fillStyle = cupGrad;
    ctx.fill();

    [
      [-16, -18, 5],
      [18, -14, 4],
      [-22, 10, 4.5],
      [12, 20, 5.5],
      [0, -4, 3.8],
      [-8, 26, 3.5],
      [26, 6, 4],
    ].forEach(([fx, fy, fr]) => {
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(246, 198, 174, 0.55)';
      ctx.fill();
    });

    ctx.beginPath();
    ctx.arc(0, 0, rad - 3, -2.4, -0.6);
    ctx.strokeStyle = 'rgba(255, 190, 160, 0.32)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  } else if (kind === 'cheese') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(-54, 16);
    ctx.lineTo(36, -44);
    ctx.lineTo(58, 12);
    ctx.lineTo(-30, 48);
    ctx.closePath();

    const grad = ctx.createLinearGradient(-40, -30, 50, 40);
    grad.addColorStop(0, '#FFF6DA');
    grad.addColorStop(0.55, '#ECCB82');
    grad.addColorStop(1, '#C99B48');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-54, 16);
    ctx.lineTo(-30, 48);
    ctx.lineTo(-30, 62);
    ctx.lineTo(-54, 30);
    ctx.closePath();
    ctx.fillStyle = '#B88735';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-30, 48);
    ctx.lineTo(58, 12);
    ctx.lineTo(58, 25);
    ctx.lineTo(-30, 62);
    ctx.closePath();
    ctx.fillStyle = '#9D6E26';
    ctx.fill();
    ctx.restore();
  } else if (kind === 'garlic') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(4, -56);
    ctx.bezierCurveTo(28, -32, 48, 8, 36, 40);
    ctx.bezierCurveTo(24, 62, -14, 64, -32, 46);
    ctx.bezierCurveTo(-48, 28, -36, -12, -16, -38);
    ctx.bezierCurveTo(-6, -48, 0, -54, 4, -56);
    ctx.closePath();

    const grad = ctx.createRadialGradient(-14, -14, 6, 0, 10, 62);
    grad.addColorStop(0, '#FFFDF7');
    grad.addColorStop(0.65, '#EADDC5');
    grad.addColorStop(1, '#B39F82');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  } else if (kind === 'olive') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.3);
    const grad = ctx.createRadialGradient(-10, -14, 4, 0, 0, 44);
    grad.addColorStop(0, '#6B485F');
    grad.addColorStop(0.55, '#341D2D');
    grad.addColorStop(1, '#150A12');
    ctx.beginPath();
    ctx.ellipse(0, 0, 32, 44, 0, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(-10, -18, 7, 14, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.fill();
    ctx.restore();
  } else if (kind === 'fries') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.18);
    // Bundle of 3 crispy golden finger chips with crisp highlights & salt flecks
    const chips = [
      { x: -16, y: -4, w: 15, h: 96, rot: -0.14, c1: '#FFE27A', c2: '#E39717', c3: '#B46909' },
      { x: 14, y: 2, w: 15, h: 92, rot: 0.16, c1: '#FFDB66', c2: '#DB8B12', c3: '#A55B06' },
      { x: -1, y: -12, w: 16, h: 104, rot: 0.02, c1: '#FFEC99', c2: '#ECA420', c3: '#BF740B' },
    ];
    chips.forEach((ch) => {
      ctx.save();
      ctx.translate(ch.x, ch.y);
      ctx.rotate(ch.rot);
      const grad = ctx.createLinearGradient(-ch.w * 0.5, -ch.h * 0.5, ch.w * 0.5, ch.h * 0.5);
      grad.addColorStop(0, ch.c1);
      grad.addColorStop(0.55, ch.c2);
      grad.addColorStop(1, ch.c3);
      ctx.beginPath();
      ctx.roundRect(-ch.w * 0.5, -ch.h * 0.5, ch.w, ch.h, 3.5);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 252, 232, 0.42)';
      ctx.fillRect(-ch.w * 0.35, -ch.h * 0.44, 3, ch.h * 0.84);
      ctx.fillStyle = 'rgba(120, 56, 6, 0.35)';
      ctx.fillRect(ch.w * 0.25, -ch.h * 0.44, 2.5, ch.h * 0.84);
      ctx.restore();
    });
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.strokeStyle = '#731D4E';
    ctx.lineWidth = 11;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 42, -0.4, 2.2);
    ctx.strokeStyle = '#E8AFCF';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  }

  const url = canvas.toDataURL('image/png');
  spriteCache.set(kind, url);
  return url;
}

function SpriteImage({ kind }: { kind: IngredientKind }) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current) {
      imgRef.current.src = renderRealisticSprite(kind);
    }
  }, [kind]);

  return (
    <img
      ref={imgRef}
      alt=""
      draggable={false}
      className="w-full h-full object-contain pointer-events-none select-none"
      style={{
        filter: 'drop-shadow(0 18px 22px rgba(0, 0, 0, 0.45))',
      }}
    />
  );
}

const SLOTS = [
  { pos: 'top-[12%] left-[6%] md:top-[13%] md:left-[20%] w-11 h-11 md:w-20 md:h-20', factor: 1.4, rot: -18, anim: 'animate-float-slow', blur: 'blur-[0.3px]' },
  { pos: 'top-[14%] right-[6%] md:top-[17%] md:right-[16%] w-10 h-10 md:w-18 md:h-18', factor: -1.6, rot: 24, anim: 'animate-float-reverse', blur: 'blur-[0.8px]' },
  { pos: 'bottom-[34%] left-[5%] md:bottom-[19%] md:left-[24%] w-10 h-10 md:w-16 md:h-16', factor: 1.1, rot: 35, anim: 'animate-float-reverse', blur: 'blur-[1px]' },
  { pos: 'bottom-[34%] right-[5%] md:bottom-[14%] md:right-[21%] w-11 h-11 md:w-20 md:h-20', factor: -1.3, rot: -26, anim: 'animate-float-slow', blur: 'blur-[0.2px]' },
];

export function FloatingIngredients({
  kinds,
  mouseOffset = { x: 0, y: 0 },
  className = '',
}: FloatingIngredientsProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {kinds.slice(0, 4).map((kind, idx) => {
        const slot = SLOTS[idx % SLOTS.length];
        const tx = mouseOffset.x * 24 * slot.factor;
        const ty = mouseOffset.y * 20 * slot.factor;
        return (
          <div
            key={`${kind}-${idx}`}
            className={`absolute ${slot.pos} ${slot.blur} transition-transform duration-300 ease-out`}
            style={{
              transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${slot.rot}deg)`,
            }}
          >
            <div className={`w-full h-full ${slot.anim}`}>
              <SpriteImage kind={kind} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
