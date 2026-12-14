interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenCart: () => void;
}

export function Footer({ onNavigate, onOpenCart }: FooterProps) {
  return (
    <footer className="bg-[#120E0D] text-white border-t border-white/10 py-12 md:py-16 px-5 sm:px-8 md:px-14">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
        <div className="md:col-span-5 space-y-2.5">
          <div className="flex flex-wrap items-baseline gap-3">
            <p className="font-display text-4xl font-extrabold uppercase tracking-tight">
              BURGER BOYS
            </p>
            <p dir="rtl" lang="ur" className="font-urdu text-lg font-bold text-[#FACC15]">
              برگر بوائز
            </p>
          </div>
          <p className="text-sm text-white/65 max-w-sm leading-relaxed">
            Pakistani Fajita, Tikka & Malai Boti pizzas, Juicy Beef & Cheese Zingers, flaky Paratha Rolls, Club Sandwiches, and hot loaded Finger Chips served fresh nightly.
          </p>
          <p dir="rtl" lang="ur" className="font-urdu text-xs sm:text-sm text-white/75 max-w-sm">
            فجیتا، تکہ، ملائی بوٹی پیزا، کرسپی زنگر، پراٹھا رول اور گرما گرم فنگر چپس — روزانہ تازہ۔
          </p>
        </div>

        <div className="md:col-span-3 space-y-0.5 text-xs">
          <p className="font-mono uppercase tracking-[0.2em] text-white/45 mb-2">
            EXPLORE
          </p>
          {[
            { label: 'Pakistani Flavor Wheel', id: 'hero-section' },
            { label: 'Pizza Flavours', id: 'menu-section' },
            { label: 'Burgers, Rolls & Fries', id: 'street-menu-section' },
            { label: 'Cheese Pull Experience', id: 'experience-section' },
            { label: 'Pick Your Craving', id: 'craving-section' },
          ].map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="flex items-center min-h-[40px] md:min-h-[32px] text-white/75 hover:text-white transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="md:col-span-4 space-y-3 text-xs">
          <p className="font-mono uppercase tracking-[0.2em] text-white/45">
            GRILL & HOURS
          </p>
          <p className="text-white/75">Mon – Sun · 5:00 PM – 3:00 AM</p>
          <p className="text-white/55">100% Halal · Fresh To Order · Cash on Delivery</p>
          <button
            type="button"
            onClick={onOpenCart}
            className="mt-2 px-5 py-3 min-h-[44px] w-full sm:w-auto rounded-full bg-white text-[#181311] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#F5E6D3] transition-colors cursor-pointer"
          >
            Order Pizza & Grill
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-10 md:mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/45 text-center sm:text-left">
        <span>© {new Date().getFullYear()} Burger Boys. Fresh pizzas, zingers, rolls & finger chips.</span>
        <span>Small Rs.350 · Medium Rs.700 · Large Rs.900</span>
      </div>
    </footer>
  );
}
