import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CravingOption,
  PIZZAS,
  PIZZA_SIZE_PRICES,
  PizzaSize,
  STREET_MENU_ITEMS,
  StreetMenuItem,
} from './data/pizzas';
import { Header } from './components/Header';
import { HeroFlavorWheel } from './components/HeroFlavorWheel';
import { HorizontalMenu } from './components/HorizontalMenu';
import { StreetMenuShowcase } from './components/StreetMenuShowcase';
import { SlicePullExperience } from './components/SlicePullExperience';
import { OurStorySection } from './components/OurStorySection';
import { CravingSelector } from './components/CravingSelector';
import { Footer } from './components/Footer';
import { CartItem, OrderDrawer } from './components/OrderDrawer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [headerElevated, setHeaderElevated] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setHeaderElevated(window.scrollY > 120);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const addCartItem = (newItem: Omit<CartItem, 'quantity'>) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.key === newItem.key);
      if (existing) {
        return prev.map((item) =>
          item.key === newItem.key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    setDrawerOpen(true);
  };

  const handleAddPizza = (
    pizzaId: string,
    size: PizzaSize = 'Medium',
    customTitle?: string,
    customPrice?: number,
    customUrduTitle?: string
  ) => {
    const pizza = PIZZAS.find((p) => p.id === pizzaId) ?? PIZZAS[0];
    const title = customTitle ?? pizza.name;
    const urduTitle = customUrduTitle ?? pizza.urduName;
    const unitPrice = customPrice ?? PIZZA_SIZE_PRICES[size];
    const subtitle = `${size} Pizza`;
    const key = `pizza-${title}-${size}`;

    addCartItem({
      key,
      kind: 'pizza',
      title,
      urduTitle,
      subtitle,
      unitPrice,
      image: pizza.image,
      cropScale: pizza.cropScale,
    });
  };

  const handleAddStreetItem = (item: StreetMenuItem) => {
    addCartItem({
      key: `street-${item.id}`,
      kind: 'street',
      title: item.name,
      urduTitle: item.urduName,
      subtitle: item.category,
      unitPrice: item.price,
      image: item.image,
    });
  };

  const handleSelectCraving = (option: CravingOption) => {
    if (option.itemType === 'street' && option.streetItemId) {
      const found = STREET_MENU_ITEMS.find((s) => s.id === option.streetItemId);
      if (found) {
        handleAddStreetItem(found);
        return;
      }
    }
    const size: PizzaSize = option.id === 'perry-mayo' ? 'Large' : 'Medium';
    handleAddPizza(option.pizzaId, size, option.customTitle, option.price, option.urduTitle);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen w-full bg-[#120E0D] text-white">
      <Header
        cartCount={totalCount}
        onOpenCart={() => setDrawerOpen(true)}
        onNavigate={handleNavigate}
        elevated={headerElevated}
      />

      <main>
        <HeroFlavorWheel
          onSelectPizzaForOrder={(id, size) => handleAddPizza(id, size)}
        />
        <HorizontalMenu
          onOrderPizza={(id, size) => handleAddPizza(id, size)}
        />
        <StreetMenuShowcase onAddStreetItem={handleAddStreetItem} />
        <SlicePullExperience />
        <OurStorySection />
        <CravingSelector onSelectCraving={handleSelectCraving} />
      </main>

      <Footer onNavigate={handleNavigate} onOpenCart={() => setDrawerOpen(true)} />

      <OrderDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={cart}
        onAddPizza={(id, size) => handleAddPizza(id, size)}
        onAddStreetItem={handleAddStreetItem}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
