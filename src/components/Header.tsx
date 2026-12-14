import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
  elevated?: boolean;
}

export function Header({ cartCount, onOpenCart, onNavigate, elevated = false }: HeaderProps) {
  const navLinks = [
    { label: 'Pizzas', target: 'menu-section' },
    { label: 'Street Menu', target: 'street-menu-section' },
    { label: 'Experience', target: 'experience-section' },
    { label: 'Our Story', target: 'story-section' },
    { label: 'Cravings', target: 'craving-section' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md border-b ${
        elevated
          ? 'bg-[#161210]/90 border-white/12 text-white shadow-lg'
          : 'bg-black/30 border-white/12 text-white'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <a
          href="#hero-section"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero-section');
          }}
          className="font-display text-xl sm:text-2xl md:text-[26px] font-extrabold tracking-tight uppercase whitespace-nowrap shrink-0 text-white"
        >
          BURGER BOYS
        </a>

        <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          {navLinks.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.target);
              }}
              className="whitespace-nowrap shrink-0 opacity-85 hover:opacity-100 hover:underline underline-offset-4 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center gap-2 px-4 py-2 md:px-5 rounded-full text-[11px] md:text-xs font-semibold uppercase tracking-[0.12em] bg-[#C81D18] text-white hover:bg-[#DF2620] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{cartCount > 0 ? `Order Now (${cartCount})` : 'Order Now'}</span>
        </button>
      </div>
    </header>
  );
}
