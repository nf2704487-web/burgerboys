export type IngredientKind =
  | 'basil'
  | 'tomato'
  | 'chili'
  | 'pepperoni'
  | 'cheese'
  | 'garlic'
  | 'olive'
  | 'onion'
  | 'fries';

export type PizzaSize = 'Small' | 'Medium' | 'Large';

export const PIZZA_SIZE_PRICES: Record<PizzaSize, number> = {
  Small: 350,
  Medium: 700,
  Large: 900,
};

export interface PizzaItem {
  id: string;
  index: string;
  kicker: string;
  heroWord: string;
  name: string;
  urduName: string;
  urduKicker: string;
  urduDesc: string;
  description: string;
  ingredients: string[];
  cravingTag: string;
  cravingLabel: string;
  pairing: string;
  priceSmall: number;
  priceMedium: number;
  priceLarge: number;
  image: string;
  cropScale: number;
  bgHex: string;
  bgGlowHex: string;
  ringColor: string;
  textColor: string;
  mutedTextColor: string;
  isLightBg: boolean;
  panelBg: string;
  panelText: string;
  panelMuted: string;
  panelAccent: string;
  floatingIngredients: IngredientKind[];
}

export const PIZZAS: PizzaItem[] = [
  {
    id: 'fajita',
    index: '01/',
    kicker: 'PAKISTANI CLASSIC.',
    heroWord: 'FAJITA',
    name: 'CHICKEN FAJITA',
    urduName: 'چکن فجیتا پیزا',
    urduKicker: 'پاکستانی کلاسک ذائقہ',
    urduDesc: 'مصالحہ دار فجیتا چکن، ہری شملہ مرچ، پیاز، زیتون اور پگھلی ہوئی موزریلا چیز کا لاجواب ذائقہ۔',
    description:
      'Char-grilled fajita spiced chicken chunks, crisp green bell peppers, sweet red onions, black olives and molten mozzarella over our signature herb tomato base.',
    ingredients: ['Fajita Chicken', 'Green Capsicums', 'Red Onions', 'Mozzarella & Olives'],
    cravingTag: 'FAJITA',
    cravingLabel: 'Zesty · Smoky · Crowd Favorite',
    pairing: 'Small Finger Chips (Rs. 150) & Mint Dip',
    priceSmall: 350,
    priceMedium: 700,
    priceLarge: 900,
    image: '/src/assets/images/cutout_pesto.png',
    cropScale: 1.16,
    bgHex: '#C81D18',
    bgGlowHex: '#FF4936',
    ringColor: 'rgba(255, 160, 120, 0.35)',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.86)',
    isLightBg: false,
    panelBg: '#F4F0E8',
    panelText: '#181311',
    panelMuted: '#5C524C',
    panelAccent: '#C81D18',
    floatingIngredients: ['chili', 'onion', 'fries', 'basil'],
  },
  {
    id: 'tikka',
    index: '02/',
    kicker: 'DESI TANDOORI FIRE.',
    heroWord: 'TIKKA',
    name: 'CHICKEN TIKKA',
    urduName: 'چکن تکہ پیزا',
    urduKicker: 'دیسی تندوری مصالحہ',
    urduDesc: 'کوئلے کی خوشبو والا تندوری چکن تکہ، کٹی لال مرچ، پیاز اور سنہری موزریلا چیز کے ساتھ۔',
    description:
      'Authentic coal-kissed Pakistani chicken tikka marinated in roasted cumin, Kashmiri red chili and ginger-garlic, baked with red onion rings and stretchy mozzarella.',
    ingredients: ['Coal Chicken Tikka', 'Red Chili Flakes', 'Red Onion Rings', 'Golden Mozzarella'],
    cravingTag: 'TIKKA',
    cravingLabel: 'Fiery · Smokey · Desi Masala',
    pairing: 'Loaded Fries (Rs. 300) & Garlic Mayo',
    priceSmall: 350,
    priceMedium: 700,
    priceLarge: 900,
    image: '/src/assets/images/cutout_inferno.png',
    cropScale: 1.16,
    bgHex: '#7B0D12',
    bgGlowHex: '#E82929',
    ringColor: 'rgba(255, 92, 66, 0.36)',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.86)',
    isLightBg: false,
    panelBg: '#120F0E',
    panelText: '#FFFFFF',
    panelMuted: 'rgba(255, 255, 255, 0.72)',
    panelAccent: '#E12D24',
    floatingIngredients: ['chili', 'garlic', 'onion', 'chili'],
  },
  {
    id: 'malai-boti',
    index: '03/',
    kicker: 'SILKY & EXTRA CHEESY.',
    heroWord: 'MALAI BOTI',
    name: 'MALAI BOTI SPECIAL',
    urduName: 'ملائی بوٹی اسپیشل',
    urduKicker: 'کریمی اور چیز سے بھرپور',
    urduDesc: 'نرم ملائی بوٹی، وائٹ گارلک ساس، ڈبل چیز اور تازہ ہرے دھنیے کی خوشبو۔',
    description:
      'Tender cream-and-yogurt marinated chicken malai boti nestled in rich white garlic sauce, double mozzarella-cheddar blend, white pepper and fresh coriander.',
    ingredients: ['Creamy Malai Boti', 'White Garlic Sauce', 'Double Cheese Blend', 'Green Coriander'],
    cravingTag: 'MALAI BOTI',
    cravingLabel: 'Creamy · Mild Spice · Rich Cheese',
    pairing: 'Malai Boti Roll (Rs. 150) & Small Fries',
    priceSmall: 350,
    priceMedium: 700,
    priceLarge: 900,
    image: '/src/assets/images/cutout_cheesy.png',
    cropScale: 1.16,
    bgHex: '#E9CFA0',
    bgGlowHex: '#FFF1D4',
    ringColor: 'rgba(182, 128, 56, 0.34)',
    textColor: '#2B1F12',
    mutedTextColor: 'rgba(43, 31, 18, 0.78)',
    isLightBg: true,
    panelBg: '#EBD3A9',
    panelText: '#21180F',
    panelMuted: '#5C4A35',
    panelAccent: '#8F591B',
    floatingIngredients: ['cheese', 'garlic', 'fries', 'basil'],
  },
  {
    id: 'creamy-tikka',
    index: '04/',
    kicker: 'BEST OF BOTH WORLDS.',
    heroWord: 'CREAMY',
    name: 'CREAMY TIKKA',
    urduName: 'کریمی تکہ پیزا',
    urduKicker: 'ملائی اور تکہ کا حسین امتزاج',
    urduDesc: 'اسپائسی تکہ چکن کے اوپر ملائم کریم کی تہہ، شملہ مرچ اور پگھلتی چیز کا منفرد ذائقہ۔',
    description:
      'Smoky spiced chicken tikka balanced with ribbons of velvety malai cream, sweet corn, blistered cherry tomatoes and gooey edge-to-edge mozzarella.',
    ingredients: ['Tikka Chunks', 'Velvety Cream Swirl', 'Sweet Capsicum', 'Blistered Mozzarella'],
    cravingTag: 'CREAMY TIKKA',
    cravingLabel: 'Velvety · Spiced · Balanced',
    pairing: 'Zinger Fries (Rs. 400)',
    priceSmall: 350,
    priceMedium: 700,
    priceLarge: 900,
    image: '/src/assets/images/cutout_margherita.png',
    cropScale: 1.16,
    bgHex: '#153D27',
    bgGlowHex: '#2FA364',
    ringColor: 'rgba(130, 232, 165, 0.28)',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.86)',
    isLightBg: false,
    panelBg: '#163D27',
    panelText: '#F5F3EE',
    panelMuted: 'rgba(245, 243, 238, 0.78)',
    panelAccent: '#6FE3A1',
    floatingIngredients: ['basil', 'tomato', 'cheese', 'garlic'],
  },
  {
    id: 'perry-mayo',
    index: '05/',
    kicker: 'BOLD PERI-PERI KICK.',
    heroWord: 'PERRY MAYO',
    name: 'PERRY MAYO SPECIAL',
    urduName: 'پیری میو اسپیشل',
    urduKicker: 'تیز پیری پیری کا زبردست تڑکا',
    urduDesc: 'پیری پیری چکن، جالاپینو، پیاز اور اسپیشل اسموکی پیری میو ساس کے ساتھ گرما گرم پیزا۔',
    description:
      'Grilled peri-peri spiced chicken strips, tangy pickled jalapeños, caramelized onions and a signature smoky peri-mayo drizzle over charred artisan crust.',
    ingredients: ['Peri-Peri Chicken', 'Signature Perry Mayo', 'Jalapeños & Onions', 'Smoked Cheese'],
    cravingTag: 'PERRY MAYO',
    cravingLabel: 'Tangy · Spicy · Saucy',
    pairing: 'Pizza Fries (Rs. 400)',
    priceSmall: 350,
    priceMedium: 700,
    priceLarge: 900,
    image: '/src/assets/images/cutout_smoky.png',
    cropScale: 1.16,
    bgHex: '#821226',
    bgGlowHex: '#FF4B72',
    ringColor: 'rgba(255, 130, 160, 0.34)',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.86)',
    isLightBg: false,
    panelBg: '#4A0B17',
    panelText: '#FFFFFF',
    panelMuted: 'rgba(255, 255, 255, 0.78)',
    panelAccent: '#FF758F',
    floatingIngredients: ['onion', 'chili', 'fries', 'garlic'],
  },
];

export type StreetCategory =
  | 'Fries'
  | 'Zinger Burger'
  | 'Beef Burger'
  | 'Roll'
  | 'Sandwich';

export interface StreetMenuItem {
  id: string;
  category: StreetCategory;
  name: string;
  urduName: string;
  price: number;
  description: string;
  badge: string;
  image: string;
}

export interface StreetChapter {
  id: string;
  index: string;
  category: StreetCategory;
  kicker: string;
  heroTitle: string;
  urduTitle: string;
  urduSubtitle: string;
  subtitle: string;
  image: string;
  secondaryImage?: string;
  bgHex: string;
  glowHex: string;
  accentHex: string;
  ringColor: string;
  isLightBg: boolean;
  textColor: string;
  mutedColor: string;
  floatingIngredients: IngredientKind[];
}

export const STREET_MENU_ITEMS: StreetMenuItem[] = [
  // Finger Chips & Fries
  {
    id: 'small-fries',
    category: 'Fries',
    name: 'Small Fries (Finger Chips)',
    urduName: 'فنگر چپس (سمال فرائز)',
    price: 150,
    description: 'Golden crisp hand-cut finger chips tossed in sea salt & chaat masala.',
    badge: 'Finger Chips',
    image: '/src/assets/images/cutout_finger_chips.png',
  },
  {
    id: 'loaded-fries',
    category: 'Fries',
    name: 'Loaded Fries',
    urduName: 'لوڈڈ فرائز',
    price: 300,
    description: 'Crispy finger chips drenched in garlic mayo, melted cheese & chili flakes.',
    badge: 'Cheesy Melt',
    image: '/src/assets/images/cutout_pizza_fries.png',
  },
  {
    id: 'zinger-fries',
    category: 'Fries',
    name: 'Zinger Fries',
    urduName: 'زنگر فرائز',
    price: 400,
    description: 'Golden fries crowned with crispy zinger bites and signature peri-mayo.',
    badge: 'Crispy Topped',
    image: '/src/assets/images/cutout_pizza_fries.png',
  },
  {
    id: 'pizza-fries',
    category: 'Fries',
    name: 'Pizza Fries',
    urduName: 'پیزا فرائز',
    price: 400,
    description: 'Oven-baked tray of finger chips smothered in pizza sauce, mozzarella & olives.',
    badge: 'Most Ordered',
    image: '/src/assets/images/cutout_pizza_fries.png',
  },

  // Zinger Burgers
  {
    id: 'zinger-burger',
    category: 'Zinger Burger',
    name: 'Zinger Burger',
    urduName: 'زنگر برگر',
    price: 350,
    description: 'Golden flaky fried chicken fillet, crisp iceberg lettuce & creamy pepper mayo.',
    badge: 'Crispy Crunch',
    image: '/src/assets/images/cutout_zinger_burger.png',
  },
  {
    id: 'cheese-zinger',
    category: 'Zinger Burger',
    name: 'Cheese Zinger',
    urduName: 'چیز زنگر برگر',
    price: 400,
    description: 'Crunchy spiced zinger fillet melted under golden cheddar cheese & special sauce.',
    badge: 'Melted Cheddar',
    image: '/src/assets/images/cutout_zinger_burger.png',
  },
  {
    id: 'juicy-zinger',
    category: 'Zinger Burger',
    name: 'Juicy Zinger',
    urduName: 'جوسی زنگر برگر',
    price: 400,
    description: 'Double-sauced crispy zinger drenched in signature chili-garlic mayo & cheese.',
    badge: 'Best Seller',
    image: '/src/assets/images/cutout_zinger_burger.png',
  },

  // Beef Burgers
  {
    id: 'beef-burger',
    category: 'Beef Burger',
    name: 'Beef Burger',
    urduName: 'بیف برگر',
    price: 300,
    description: 'Flame-seared seasoned beef patty, crisp iceberg, tomato, onion & house mayo.',
    badge: 'Classic Grill',
    image: '/src/assets/images/cutout_beef_burger.png',
  },
  {
    id: 'beef-cheese',
    category: 'Beef Burger',
    name: 'Beef Cheese',
    urduName: 'بیف چیز برگر',
    price: 350,
    description: 'Char-grilled beef patty topped with double molten cheddar slice & sesame bun.',
    badge: 'Extra Cheese',
    image: '/src/assets/images/cutout_beef_burger.png',
  },
  {
    id: 'juicy-beef',
    category: 'Beef Burger',
    name: 'Juicy Beef',
    urduName: 'جوسی بیف برگر',
    price: 350,
    description: 'Thick tender beef patty glazed in smoky pepper-garlic sauce for maximum juiciness.',
    badge: 'House Favorite',
    image: '/src/assets/images/cutout_beef_burger.png',
  },

  // Rolls
  {
    id: 'malai-boti-roll',
    category: 'Roll',
    name: 'Malai Boti Roll',
    urduName: 'ملائی بوٹی رول',
    price: 150,
    description: 'Charcoal-grilled creamy malai boti, green mint chutney & onions in flaky paratha.',
    badge: 'Value Pick',
    image: '/src/assets/images/cutout_paratha_roll.png',
  },
  {
    id: 'zinger-roll',
    category: 'Roll',
    name: 'Zinger Roll',
    urduName: 'زنگر رول',
    price: 250,
    description: 'Hot crispy fried zinger strips wrapped with garlic mayo and fresh cabbage slaw.',
    badge: 'Crispy Wrap',
    image: '/src/assets/images/cutout_paratha_roll.png',
  },
  {
    id: 'juicy-zinger-roll',
    category: 'Roll',
    name: 'Juicy Zinger Roll',
    urduName: 'جوسی زنگر رول',
    price: 300,
    description: 'Loaded crispy zinger strips tossed in extra smoky peri-garlic sauce inside paratha.',
    badge: 'Saucy',
    image: '/src/assets/images/cutout_paratha_roll.png',
  },
  {
    id: 'cheese-zinger-roll',
    category: 'Roll',
    name: 'Cheese Zinger Roll',
    urduName: 'چیز زنگر رول',
    price: 300,
    description: 'Crunchy zinger paratha roll packed with stretchy melted mozzarella & cheddar.',
    badge: 'Cheesy Wrap',
    image: '/src/assets/images/cutout_paratha_roll.png',
  },

  // Sandwiches
  {
    id: 'club-sandwich',
    category: 'Sandwich',
    name: 'Club Sandwich',
    urduName: 'کلب سینڈوچ',
    price: 300,
    description: 'Triple-decker toasted club with spiced chicken, omelette, cucumber & finger chips.',
    badge: 'Classic Club',
    image: '/src/assets/images/cutout_club_sandwich.png',
  },
  {
    id: 'cheese-sandwich',
    category: 'Sandwich',
    name: 'Cheese Club Sandwich',
    urduName: 'چیز کلب سینڈوچ',
    price: 350,
    description: 'Grilled chicken & toasted bread stacked with melted cheese slices and mayo dip.',
    badge: 'Toasted Melt',
    image: '/src/assets/images/cutout_club_sandwich.png',
  },
  {
    id: 'juicy-sandwich',
    category: 'Sandwich',
    name: 'Juicy Club Sandwich',
    urduName: 'جوسی کلب سینڈوچ',
    price: 450,
    description: 'Heavyweight special club overloaded with creamy tikka chicken, egg & cheese.',
    badge: 'Chef Special',
    image: '/src/assets/images/cutout_club_sandwich.png',
  },
];

export const STREET_CHAPTERS: StreetChapter[] = [
  {
    id: 'fries-chapter',
    index: '01/',
    category: 'Fries',
    kicker: 'HOT & CRISPY FINGER CHIPS.',
    heroTitle: 'PIZZA FRIES',
    urduTitle: 'پیزا فرائز اور فنگر چپس',
    urduSubtitle: 'تازہ کرسپی فنگر چپس صرف ۱۵۰ روپے سے، یا پگھلی ہوئی موزریلا چیز اور تکہ چکن کے ساتھ لوڈڈ ٹرے۔',
    subtitle: 'Hand-cut crispy finger chips starting at Rs. 150, or baked in molten mozzarella & tikka trays.',
    image: '/src/assets/images/cutout_pizza_fries.png',
    secondaryImage: '/src/assets/images/cutout_finger_chips.png',
    bgHex: '#9E1410',
    glowHex: '#FF6B2B',
    accentHex: '#FACC15',
    ringColor: 'rgba(255, 200, 90, 0.3)',
    isLightBg: false,
    textColor: '#FFFFFF',
    mutedColor: 'rgba(255, 255, 255, 0.82)',
    floatingIngredients: ['fries', 'chili', 'cheese', 'fries'],
  },
  {
    id: 'zinger-chapter',
    index: '02/',
    category: 'Zinger Burger',
    kicker: 'CRUNCHY GOLDEN FILLET.',
    heroTitle: 'ZINGER',
    urduTitle: 'کرسپی زنگر برگر',
    urduSubtitle: 'سنہری کرنچی فرائیڈ چکن فلٹ، پگھلا ہوا چیڈر چیز اور اسپیشل اسپائسی گارلک میو ساس۔',
    subtitle: 'Extra-flaky spiced zinger fillets topped with cheddar cheese and signature peri-garlic mayo.',
    image: '/src/assets/images/cutout_zinger_burger.png',
    bgHex: '#B8360D',
    glowHex: '#FF8A2B',
    accentHex: '#FFE082',
    ringColor: 'rgba(255, 195, 110, 0.34)',
    isLightBg: false,
    textColor: '#FFFFFF',
    mutedColor: 'rgba(255, 255, 255, 0.84)',
    floatingIngredients: ['chili', 'cheese', 'garlic', 'fries'],
  },
  {
    id: 'beef-chapter',
    index: '03/',
    category: 'Beef Burger',
    kicker: 'FLAME-SEARED ON THE GRILL.',
    heroTitle: 'JUICY BEEF',
    urduTitle: 'جوسی بیف برگر',
    urduSubtitle: 'کوئلوں پر سکی ہوئی تازہ بیف پیٹی، پگھلی ہوئی چیز اور نرم تلوں والے بن کے ساتھ۔',
    subtitle: 'Thick, smoky char-grilled beef patties layered with melted cheddar and toasted brioche.',
    image: '/src/assets/images/cutout_beef_burger.png',
    bgHex: '#1C1412',
    glowHex: '#D93B1E',
    accentHex: '#FF6B4A',
    ringColor: 'rgba(255, 110, 75, 0.28)',
    isLightBg: false,
    textColor: '#FFFFFF',
    mutedColor: 'rgba(255, 255, 255, 0.78)',
    floatingIngredients: ['onion', 'tomato', 'cheese', 'chili'],
  },
  {
    id: 'roll-chapter',
    index: '04/',
    category: 'Roll',
    kicker: 'FLAKY PARATHA WRAPS.',
    heroTitle: 'PARATHA ROLL',
    urduTitle: 'ملائی بوٹی اور زنگر رول',
    urduSubtitle: 'خستہ سنہری پراٹھے میں گرما گرم ملائی بوٹی (۱۵۰ روپے)، پودینے کی چٹنی اور چیزی زنگر۔',
    subtitle: 'Crisp golden parathas stuffed with charcoal Malai Boti (Rs. 150) or cheesy Zinger strips.',
    image: '/src/assets/images/cutout_paratha_roll.png',
    bgHex: '#143823',
    glowHex: '#2FA364',
    accentHex: '#6FE3A1',
    ringColor: 'rgba(130, 232, 165, 0.28)',
    isLightBg: false,
    textColor: '#FFFFFF',
    mutedColor: 'rgba(255, 255, 255, 0.84)',
    floatingIngredients: ['basil', 'onion', 'chili', 'garlic'],
  },
  {
    id: 'sandwich-chapter',
    index: '05/',
    category: 'Sandwich',
    kicker: 'TRIPLE-DECKER TOASTED STACK.',
    heroTitle: 'CLUB STACK',
    urduTitle: 'اسپیشل کلب سینڈوچ',
    urduSubtitle: 'تین تہوں والا ٹوسٹڈ کلب سینڈوچ—تکہ چکن، آملیٹ، چیز اور کرسپی فنگر چپس کے ساتھ۔',
    subtitle: 'Double-grilled spiced chicken, fluffy omelette, cheddar cheese and crisp greens.',
    image: '/src/assets/images/cutout_club_sandwich.png',
    bgHex: '#E8CDA0',
    glowHex: '#FFF3DA',
    accentHex: '#8F4E12',
    ringColor: 'rgba(160, 100, 35, 0.28)',
    isLightBg: true,
    textColor: '#24190E',
    mutedColor: 'rgba(36, 25, 14, 0.78)',
    floatingIngredients: ['tomato', 'cheese', 'fries', 'basil'],
  },
];

export interface CravingOption {
  id: string;
  label: string;
  urduLabel: string;
  itemType: 'pizza' | 'street';
  pizzaId: string;
  streetItemId?: string;
  sizeLabel: string;
  customTitle: string;
  urduTitle: string;
  customDesc: string;
  urduDesc: string;
  customIngredients: string[];
  pairing: string;
  price: number;
  image: string;
  cropScale: number;
  floatingIngredients: IngredientKind[];
  badgeNote: string;
}

export const CRAVING_OPTIONS: CravingOption[] = [
  {
    id: 'fajita',
    label: 'FAJITA',
    urduLabel: 'فجیتا',
    itemType: 'pizza',
    pizzaId: 'fajita',
    sizeLabel: 'Medium 10" · Small Rs. 350 / Large Rs. 900',
    customTitle: 'CHICKEN FAJITA PIZZA',
    urduTitle: 'چکن فجیتا پیزا',
    customDesc:
      'Marinated fajita chicken chunks, crunchy capsicum, red onions, black olives and bubbling golden mozzarella.',
    urduDesc:
      'مصالحہ دار فجیتا چکن، ہری شملہ مرچ، پیاز، زیتون اور پگھلی ہوئی سنہری موزریلا چیز۔',
    customIngredients: ['Fajita Chicken', 'Capsicum', 'Red Onions', 'Molten Mozzarella'],
    pairing: 'Small Finger Chips (Rs. 150)',
    price: 700,
    image: PIZZAS[0].image,
    cropScale: PIZZAS[0].cropScale,
    floatingIngredients: ['chili', 'onion', 'fries', 'basil'],
    badgeNote: 'SMALL RS. 350 · MEDIUM RS. 700 · LARGE RS. 900',
  },
  {
    id: 'tikka',
    label: 'TIKKA',
    urduLabel: 'تکہ',
    itemType: 'pizza',
    pizzaId: 'tikka',
    sizeLabel: 'Medium 10" · Small Rs. 350 / Large Rs. 900',
    customTitle: 'PAKISTANI CHICKEN TIKKA',
    urduTitle: 'پاکستانی چکن تکہ پیزا',
    customDesc:
      'Smoky tandoori tikka chunks, crushed red chilies, sliced onions and spiced masala over stretchy mozzarella.',
    urduDesc:
      'تندوری کوئلہ تکہ، کٹی ہوئی لال مرچ، پیاز اور دیسی مصالحہ پگھلتی چیز کے ساتھ۔',
    customIngredients: ['Tandoori Tikka', 'Red Onions', 'Crushed Chilies', 'Mozzarella'],
    pairing: 'Loaded Fries (Rs. 300)',
    price: 700,
    image: PIZZAS[1].image,
    cropScale: PIZZAS[1].cropScale,
    floatingIngredients: ['chili', 'garlic', 'onion', 'chili'],
    badgeNote: 'DESI TANDOORI SPICE · 100% HALAL',
  },
  {
    id: 'malai-boti',
    label: 'MALAI BOTI',
    urduLabel: 'ملائی بوٹی',
    itemType: 'pizza',
    pizzaId: 'malai-boti',
    sizeLabel: 'Medium 10" · Small Rs. 350 / Large Rs. 900',
    customTitle: 'MALAI BOTI PIZZA',
    urduTitle: 'ملائی بوٹی پیزا',
    customDesc:
      'Silky cream-marinated chicken boti, rich garlic white sauce, double cheese blend and fresh green herbs.',
    urduDesc:
      'ملائم کریم میں میرینیٹ چکن بوٹی، وائٹ گارلک ساس اور ڈبل چیز کا بھرپور ذائقہ۔',
    customIngredients: ['Creamy Malai Boti', 'Garlic White Sauce', 'Cheddar & Mozzarella', 'Coriander'],
    pairing: 'Malai Boti Roll (Rs. 150)',
    price: 700,
    image: PIZZAS[2].image,
    cropScale: PIZZAS[2].cropScale,
    floatingIngredients: ['cheese', 'garlic', 'fries', 'basil'],
    badgeNote: 'CREAMY WHITE BASE · EXTRA CHEESY',
  },
  {
    id: 'creamy-tikka',
    label: 'CREAMY TIKKA',
    urduLabel: 'کریمی تکہ',
    itemType: 'pizza',
    pizzaId: 'creamy-tikka',
    sizeLabel: 'Medium 10" · Small Rs. 350 / Large Rs. 900',
    customTitle: 'CREAMY TIKKA SPECIAL',
    urduTitle: 'کریمی تکہ اسپیشل',
    customDesc:
      'Bold spicy chicken tikka swirled with velvety malai cream and blistered mozzarella for the ultimate balance.',
    urduDesc:
      'چٹپٹے چکن تکہ کے ساتھ مخملی کریم اور سنہری چیز کا بہترین توازن۔',
    customIngredients: ['Spiced Tikka', 'Velvety Cream', 'Bell Peppers', 'Bubbling Mozzarella'],
    pairing: 'Zinger Fries (Rs. 400)',
    price: 700,
    image: PIZZAS[3].image,
    cropScale: PIZZAS[3].cropScale,
    floatingIngredients: ['basil', 'tomato', 'cheese', 'garlic'],
    badgeNote: 'SMOOTH SPICE · CHEF FAVORITE',
  },
  {
    id: 'perry-mayo',
    label: 'PERRY MAYO',
    urduLabel: 'پیری میو',
    itemType: 'pizza',
    pizzaId: 'perry-mayo',
    sizeLabel: 'Large 12" Special',
    customTitle: 'PERRY MAYO LARGE PIZZA',
    urduTitle: 'پیری میو لارج پیزا',
    customDesc:
      'Grilled peri-peri chicken, jalapeños, caramelized onions and a signature zesty peri-mayo swirl on a Large 12" pie.',
    urduDesc:
      'گرلڈ پیری پیری چکن، جالاپینو، پیاز اور اسپیشل پیری میو ساس سے سجا لارج پیزا۔',
    customIngredients: ['Peri-Peri Chicken', 'Signature Perry Mayo', 'Jalapeños', 'Smoked Mozzarella'],
    pairing: 'Pizza Fries (Rs. 400)',
    price: 900,
    image: PIZZAS[4].image,
    cropScale: PIZZAS[4].cropScale,
    floatingIngredients: ['onion', 'chili', 'fries', 'garlic'],
    badgeNote: 'LARGE 12" · TANGY PERI-MAYO DRIZZLE',
  },
  {
    id: 'pizza-fries',
    label: 'FINGER CHIPS',
    urduLabel: 'فنگر چپس',
    itemType: 'street',
    pizzaId: 'tikka',
    streetItemId: 'pizza-fries',
    sizeLabel: 'Full Loaded Tray',
    customTitle: 'PIZZA FRIES & ZINGER FRIES',
    urduTitle: 'پیزا فرائز اور فنگر چپس',
    customDesc:
      'Crispy golden finger chips loaded in an oven tray with spiced pizza sauce, molten cheese, chicken chunks & olives.',
    urduDesc:
      'کرسپی سنہری فنگر چپس، اسپیشل پیزا ساس، پگھلی ہوئی چیز، چکن تکہ بوٹی اور زیتون کے ساتھ۔',
    customIngredients: ['Crispy Finger Chips', 'Melted Mozzarella', 'Spiced Chicken', 'Jalapeños & Olives'],
    pairing: 'Juicy Zinger Burger (Rs. 400)',
    price: 400,
    image: '/src/assets/images/cutout_pizza_fries.png',
    cropScale: 1.0,
    floatingIngredients: ['fries', 'cheese', 'chili', 'garlic'],
    badgeNote: 'STREET FAVORITE · FINGER CHIPS RS. 150 – 400',
  },
];

export interface StoryStep {
  step: string;
  title: string;
  urduTitle: string;
  description: string;
  urduDescription: string;
}

export const STORY_STEPS: StoryStep[] = [
  {
    step: '01 / 04',
    title: 'FRESH HAND-TOSSED DOUGH',
    urduTitle: 'تازہ گوندھا ہوا نرم آٹا',
    description:
      'Every pizza starts with soft, slow-proofed dough stretched fresh by hand—crispy golden edge outside, airy soft crumb inside.',
    urduDescription:
      'ہر پیزا تازہ اور نرم خمیر شدہ آٹے سے ہاتھ سے تیار کیا جاتا ہے—کنارے کرسپی اور اندر سے بالکل ملائم۔',
  },
  {
    step: '02 / 04',
    title: 'MASALA TOMATO & GARLIC BASE',
    urduTitle: 'مصالحہ دار ٹماٹر اور لہسن ساس',
    description:
      'Crushed spiced tomato sauce simmered with roasted garlic, oregano and crushed red pepper—layered generously across the dough.',
    urduDescription:
      'بھنے ہوئے لہسن، اوریگانو اور مصالحوں سے تیار خاص ٹماٹر ساس کی بھرپور تہہ لگائی جاتی ہے۔',
  },
  {
    step: '03 / 04',
    title: 'FAJITA, TIKKA & MALAI BOTI',
    urduTitle: 'فجیتا، تکہ اور ملائی بوٹی ٹاپنگ',
    description:
      '100% Halal char-grilled Chicken Tikka, Fajita or creamy Malai Boti topped with capsicum, onions and thick mozzarella cheese.',
    urduDescription:
      '۱۰۰ فیصد حلال چکن تکہ، فجیتا یا کریمی ملائی بوٹی کے ساتھ شملہ مرچ اور ڈھیر ساری موزریلا چیز۔',
  },
  {
    step: '04 / 04',
    title: 'BAKED HOT AT BURGER BOYS',
    urduTitle: 'برگر بوائز پر گرما گرم بیکنگ',
    description:
      'Blistered at high heat until the cheese bubbles golden, paired hot with crispy Finger Chips, Zingers and flaky Paratha Rolls.',
    urduDescription:
      'تیز آنچ پر سنہری بیک کیا ہوا پیزا—کرسپی فنگر چپس، زنگر برگر اور پراٹھا رول کے ساتھ گرما گرم پیش کیا جاتا ہے۔',
  },
];

export const DOUGH_IMAGE = '/src/assets/images/cutout_dough_only.png';
export const SAUCE_PREP_IMAGE = '/src/assets/images/cutout_prep.png';
