import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { CRAVING_OPTIONS, CravingOption } from '../data/pizzas';
import { PizzaDisc } from './PizzaDisc';
import { FloatingIngredients } from './FloatingIngredients';

interface CravingSelectorProps {
  onSelectCraving: (option: CravingOption) => void;
}

export function CravingSelector({ onSelectCraving }: CravingSelectorProps) {
  const [selectedId, setSelectedId] = useState(CRAVING_OPTIONS[0].id);
  const [rotationOffset, setRotationOffset] = useState(0);

  const active = CRAVING_OPTIONS.find((c) => c.id === selectedId) ?? CRAVING_OPTIONS[0];

  const handleSelect = (id: string) => {
    if (id === selectedId) return;
    setSelectedId(id);
    setRotationOffset((prev) => prev + 48);
  };

  return (
    <section
      id="craving-section"
      className="relative w-full min-h-screen bg-[#C81D18] text-white overflow-hidden py-20 md:py-28 flex items-center"
      aria-label="Pick Your Pakistani Craving"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 82% 52%, rgba(255, 110, 74, 0.28) 0%, rgba(164, 21, 17, 0.35) 55%, rgba(112, 12, 10, 0.65) 100%)',
        }}
      />

      <FloatingIngredients
        kinds={active.floatingIngredients}
        mouseOffset={{ x: 0.4, y: -0.35 }}
        className="opacity-80"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.26em] text-white/75 mb-2 md:mb-3">
            PICK YOUR CRAVING
          </p>
          <h2
            className="font-display font-extrabold uppercase leading-[0.86] tracking-tight mb-6 md:mb-9"
            style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.9rem)' }}
          >
            WHAT ARE YOU CRAVING TODAY?
          </h2>

          <div
            role="tablist"
            aria-label="Pakistani pizza and street food moods"
            className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col items-start gap-x-4 gap-y-2 lg:gap-1"
          >
            {CRAVING_OPTIONS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(item.id)}
                  className={`font-display uppercase tracking-tight leading-[0.95] text-left transition-all duration-200 cursor-pointer flex items-center gap-2 lg:gap-3 py-1.5 min-h-[44px] ${
                    isSelected
                      ? 'text-white lg:translate-x-2 underline lg:no-underline underline-offset-4'
                      : 'text-white/40 hover:text-white/80'
                  }`}
                  style={{ fontSize: 'clamp(1.35rem, 3.2vw, 3rem)', fontWeight: 800 }}
                >
                  <span>{item.label}</span>
                  <span
                    dir="rtl"
                    lang="ur"
                    className="font-urdu text-xs sm:text-sm md:text-base font-normal opacity-80"
                  >
                    {item.urduLabel}
                  </span>
                  {isSelected && <ArrowRight className="hidden lg:inline w-6 h-6 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-8">
          <div className="md:col-span-6 flex items-center justify-center md:order-2">
            <div
              className="relative w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] lg:w-[440px] lg:h-[440px] transition-transform duration-700 ease-out"
              style={{ transform: `rotate(${rotationOffset}deg)` }}
            >
              <PizzaDisc
                src={active.image}
                alt={active.customTitle}
                cropScale={active.cropScale}
                className="w-full h-full"
                shadowIntensity="deep"
              />
            </div>
          </div>

          <div className="md:col-span-6 space-y-3 md:space-y-4 md:order-1">
            <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-white/75">
              {active.badgeNote}
            </p>
            <div>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase leading-[0.9]">
                {active.customTitle}
              </h3>
              <p
                dir="rtl"
                lang="ur"
                className="font-urdu text-lg sm:text-xl md:text-2xl font-bold text-[#FDE68A] text-right mt-1"
              >
                {active.urduTitle}
              </p>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-white/85 leading-relaxed">
              {active.customDesc}
            </p>
            <p
              dir="rtl"
              lang="ur"
              className="font-urdu text-xs sm:text-sm text-white/90 text-right"
            >
              {active.urduDesc}
            </p>

            <div className="pt-2 border-t border-white/20 space-y-1.5">
              <p className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.16em] text-white/70">
                INGREDIENTS
              </p>
              <p className="text-xs md:text-sm font-medium text-white/95">
                {active.customIngredients.join(' · ')}
              </p>
            </div>

            <div className="pt-2 border-t border-white/20 flex items-center justify-between text-xs gap-4">
              <span className="text-white/75">
                Pairs with <strong className="text-white font-semibold">{active.pairing}</strong>
              </span>
              <span className="font-mono text-base font-semibold tabular-nums shrink-0">
                Rs. {active.price}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onSelectCraving(active)}
              className="mt-2 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] w-full sm:w-auto rounded-full bg-white text-[#181311] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#F5E6D3] transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              <Plus className="w-4 h-4" />
              <span>Order Now · Rs. {active.price}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
