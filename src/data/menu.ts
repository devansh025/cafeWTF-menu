export type ChapterId = 'drinks' | 'snacks'

export type DietaryType = 'veg' | 'non-veg'

export interface AddonOption {
  id: string
  label: string
  price: number
  mediumPrice?: number
  group?: string
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price?: number
  prices?: {
    small: number
    medium: number
  }
  dietary: DietaryType
  badge?: string
  isSpicy?: boolean
  isSignature?: boolean
  addons?: AddonOption[]
}

export interface MenuCategory {
  id: string
  chapter: ChapterId
  title: string
  subtitle?: string
  dietary?: DietaryType
  dualColumnSizes?: boolean
  note?: string
  addonBanner?: string
  items: MenuItem[]
  extraAddonsCard?: {
    title: string
    columns?: { small: string; medium: string }
    rows: {
      label: string
      detail?: string
      smallPrice: number
      mediumPrice?: number
    }[]
  }
}

const HOT_COFFEE_ADDONS: AddonOption[] = [
  { id: 'cookie-hot-coffee', label: 'A Cookie with Hot Coffee', price: 20 },
]

const HOT_CHOCOLATE_ADDONS: AddonOption[] = [
  { id: 'whipped-cream-hc', label: 'Whipped Cream on Hot Chocolate', price: 20 },
]

const COLD_COFFEE_ADDONS: AddonOption[] = [
  { id: 'whipped-cream-cc', label: 'Whipped Cream', price: 20 },
  { id: 'vanilla-ice-cream-cc', label: 'Vanilla Ice Cream', price: 20 },
]

const MILKSHAKE_ADDONS: AddonOption[] = [
  { id: 'whipped-cream-ms', label: 'Whipped Cream', price: 20 },
  { id: 'vanilla-ice-cream-ms', label: 'Vanilla Ice Cream', price: 20 },
]

const PIZZA_ADDONS: AddonOption[] = [
  { id: 'extra-cheese', label: 'Extra Cheese', price: 20, mediumPrice: 50, group: 'Cheese' },
  {
    id: 'veg-topping',
    label: 'Veg Topping (Onion / Capsicum / Tomato / Sweet Corn / Olives / Jalapeno / Red Paprika / Paneer / Mushroom)',
    price: 15,
    mediumPrice: 30,
    group: 'Vegetarian',
  },
  {
    id: 'nonveg-topping',
    label: 'Non-Veg Topping (Chicken / Chicken Tikka / Piri Piri Chicken)',
    price: 20,
    mediumPrice: 50,
    group: 'Non-Vegetarian',
  },
]

const PASTA_ADDONS: AddonOption[] = [
  { id: 'garlic-bread-2pcs', label: 'Garlic Bread (2 Pcs toasted)', price: 25 },
  { id: 'pasta-chicken', label: 'Add Chicken', price: 20 },
]

const BURGER_ADDONS: AddonOption[] = [
  { id: 'burger-cheese-slice', label: 'Cheese Slice on Burger', price: 15 },
]

export const MENU_CATEGORIES: MenuCategory[] = [
  // ================= CHAPTER I: DRINKS =================
  {
    id: 'hot-coffee',
    chapter: 'drinks',
    title: 'Hot Coffee',
    addonBanner: 'ADD ON: A Cookie with Hot Coffee @ ₹20',
    items: [
      {
        id: 'cappuccino',
        name: 'Cappuccino',
        price: 100,
        description: 'Rich, creamy espresso topped with velvety foam and a hint of magic.',
        dietary: 'veg',
        addons: HOT_COFFEE_ADDONS,
      },
      {
        id: 'creamy-crunchy-cappuccino',
        name: 'Creamy Crunchy Cappuccino',
        price: 169,
        description: 'A luxurious cappuccino topped with whipped cream & Oreo Dust for extra indulgence.',
        dietary: 'veg',
        isSignature: true,
        addons: HOT_COFFEE_ADDONS,
      },
      {
        id: 'hazelnut-cappuccino',
        name: 'Hazelnut Cappuccino',
        price: 139,
        description: 'A nutty hazelnut cappuccino, combining rich espresso & creamy foam.',
        dietary: 'veg',
        addons: HOT_COFFEE_ADDONS,
      },
      {
        id: 'espresso',
        name: 'Espresso',
        price: 89,
        description: 'Fresh brewed black coffee shot (50 ML).',
        dietary: 'veg',
        addons: HOT_COFFEE_ADDONS,
      },
      {
        id: 'mocha',
        name: 'Mocha',
        price: 119,
        description: 'A rich mocha blending espresso, steamed milk, & chocolate goodness.',
        dietary: 'veg',
        addons: HOT_COFFEE_ADDONS,
      },
      {
        id: 'americano',
        name: 'Americano',
        price: 89,
        description: 'A smooth Americano, brewed espresso diluted with hot water for balance.',
        dietary: 'veg',
        addons: HOT_COFFEE_ADDONS,
      },
      {
        id: 'kafe-latte',
        name: 'Kafe Latte',
        price: 109,
        description: 'Espresso with a generous amount of steamed milk & a thin layer of foam.',
        dietary: 'veg',
        addons: HOT_COFFEE_ADDONS,
      },
    ],
  },
  {
    id: 'not-a-coffee',
    chapter: 'drinks',
    title: 'Not a Coffee',
    addonBanner: 'ADD ON: Whipped Cream on Hot Chocolate @ ₹20',
    items: [
      {
        id: 'assam-tea',
        name: 'Assam Tea',
        price: 89,
        description: 'Bold, malty, and full-bodied black tea/milk tea.',
        dietary: 'veg',
      },
      {
        id: 'green-tea',
        name: 'Green Tea',
        price: 89,
        description: 'Smooth, refreshing, & antioxidant-rich with a light, earthy flavor.',
        dietary: 'veg',
      },
      {
        id: 'hot-chocolate',
        name: 'Hot Chocolate',
        price: 159,
        description: 'Chocolate in piping hot milk.',
        dietary: 'veg',
        addons: HOT_CHOCOLATE_ADDONS,
      },
      {
        id: 'hazelnut-hot-chocolate',
        name: 'Hazelnut Hot Chocolate',
        price: 159,
        description: 'Hot Chocolate in Hazelnut Flavor.',
        dietary: 'veg',
        addons: HOT_CHOCOLATE_ADDONS,
      },
    ],
  },
  {
    id: 'cold-coffee',
    chapter: 'drinks',
    title: 'Cold Coffee',
    addonBanner: 'ADD ON: Whipped Cream / Vanilla Ice Cream on Cold Coffee @ ₹20',
    items: [
      {
        id: 'choco-frappe',
        name: 'Choco Frappe',
        price: 179,
        description: 'A creamy frappe, rich chocolate flavor blended with espresso.',
        dietary: 'veg',
        addons: COLD_COFFEE_ADDONS,
      },
      {
        id: 'hazelnut-frappe',
        name: 'Hazelnut Frappe',
        price: 179,
        description: 'Smooth hazelnut flavor, creamy texture delight.',
        dietary: 'veg',
        addons: COLD_COFFEE_ADDONS,
      },
      {
        id: 'coffee-addiction',
        name: 'Coffee Addiction',
        price: 199,
        description:
          'Intensely caffeinated blend, rich flavor, creamy texture, bold coffee experience, perfect for caffeine addicts.',
        dietary: 'veg',
        isSignature: true,
        badge: 'House Favorite',
        addons: COLD_COFFEE_ADDONS,
      },
      {
        id: 'iced-latte',
        name: 'Iced Latte',
        price: 169,
        description: 'Chilled coffee blend, creamy texture, refreshing, perfect for hot days.',
        dietary: 'veg',
        addons: COLD_COFFEE_ADDONS,
      },
      {
        id: 'iced-americano',
        name: 'Iced Americano',
        price: 100,
        description: 'Bold espresso, chilled water, refreshing simplicity, perfect for coffee lovers.',
        dietary: 'veg',
        addons: COLD_COFFEE_ADDONS,
      },
    ],
  },
  {
    id: 'mojitos',
    chapter: 'drinks',
    title: 'Mojitos',
    subtitle: 'All refreshing house mocktails at ₹139',
    items: [
      {
        id: 'virgin-mojito',
        name: 'Virgin Mojito',
        price: 139,
        description: 'Minty, citrusy, fizzy, refreshing.',
        dietary: 'veg',
      },
      {
        id: 'kool-blue',
        name: 'Kool Blue',
        price: 139,
        description: 'Tropical, blue, citrusy, sweet, refreshing.',
        dietary: 'veg',
      },
      {
        id: 'lemonade',
        name: 'Lemonade',
        price: 139,
        description: 'Spicy, tangy, sweet, refreshing lemonade.',
        dietary: 'veg',
      },
      {
        id: 'green-mint-mojito',
        name: 'Green Mint Mojito',
        price: 139,
        description: 'A refreshing mocktail featuring vibrant green mint, offering a cool, aromatic taste.',
        dietary: 'veg',
      },
      {
        id: 'mango-melon',
        name: 'Mango Melon',
        price: 139,
        description:
          'A refreshing mocktail blending juicy watermelon with sweet mango for a tropical, hydrating experience.',
        dietary: 'veg',
      },
      {
        id: 'ocean-fresh',
        name: 'Ocean Fresh',
        price: 139,
        description: 'A refreshing mocktail with citrus and mint in vivid blue & green layers.',
        dietary: 'veg',
      },
      {
        id: 'fresh-red-rose',
        name: 'Fresh Red Rose',
        price: 139,
        description:
          'A fragrant mocktail infused with red rose essence, offering a delicate floral aroma and subtly sweet taste.',
        dietary: 'veg',
      },
      {
        id: 'chilli-mango',
        name: 'Chilli Mango',
        price: 139,
        badge: '@lazy_gayak Special',
        isSignature: true,
        isSpicy: true,
        description:
          'A bold and refreshing mocktail, combining sweet mango with smoky red paprika and a spicy jalapeño twist.',
        dietary: 'veg',
      },
    ],
  },
  {
    id: 'iced-teas',
    chapter: 'drinks',
    title: 'Iced Teas',
    subtitle: 'Chilled botanical infusions at ₹119',
    items: [
      {
        id: 'lemon-iced-tea',
        name: 'Lemon Iced Tea',
        price: 119,
        description:
          'A revitalizing iced tea with bright lemon, perfectly balancing tartness and sweetness for a refreshing sip.',
        dietary: 'veg',
      },
      {
        id: 'lemon-mint-iced-tea',
        name: 'Lemon Mint Iced Tea',
        price: 119,
        description: 'A refreshing iced tea infused with zesty lemon & cooling mint.',
        dietary: 'veg',
      },
      {
        id: 'watermelon-iced-tea',
        name: 'Watermelon Iced Tea',
        price: 119,
        description:
          'A refreshing iced tea featuring sweet watermelon, delivering a light & hydrating flavor perfect for warm days.',
        dietary: 'veg',
      },
    ],
  },
  {
    id: 'milk-shakes',
    chapter: 'drinks',
    title: 'Milk Shakes',
    addonBanner: 'ADD ON: Whipped Cream / Vanilla Ice Cream on Milk Shakes @ ₹20',
    items: [
      {
        id: 'choco-shake',
        name: 'Choco Shake',
        price: 179,
        description: 'A rich & creamy milkshake, blended to perfection with indulgent chocolate flavor.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'mango-shake',
        name: 'Mango Shake',
        price: 179,
        description: 'Creamy mango milkshake with a refreshing tropical taste.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'strawberry-shake',
        name: 'Strawberry Shake',
        price: 179,
        description: 'A creamy strawberry milkshake, bursting with fruity flavor.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'banana-shake',
        name: 'Banana Shake',
        price: 179,
        description: 'Creamy banana milkshake, rich in flavor and delightful.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'choco-berry-shake',
        name: 'Choco Berry Shake',
        price: 179,
        description: 'Silky Smooth chocolate-strawberry milkshake, creamy, sweet, and utterly indulgent delight.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'kitkat-shake',
        name: 'Kitkat Shake',
        price: 199,
        description: 'A milkshake made with KitKat, creamy with chocolatey crunchy treat.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'choco-brownie-shake',
        name: 'Choco Brownie Shake',
        price: 199,
        description: 'A shake featuring chunks of rich brownie.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'rose-shake',
        name: 'Rose Shake',
        price: 179,
        description: 'A fragrant rose syrup milkshake.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'butterscotch-shake',
        name: 'Butterscotch Shake',
        price: 169,
        description: 'A luscious butterscotch milkshake, perfectly indulgent.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'blackcurrant-shake',
        name: 'Blackcurrant Shake',
        price: 169,
        description: 'Creamy shake with rich blackcurrant berry flavor.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'oreo-shake',
        name: 'Oreo Shake',
        price: 199,
        description: 'A chocolatey, rich & indulgent treat, topped with Oreo.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'rasmalai-shake',
        name: 'Rasmalai Shake',
        price: 179,
        description: 'Infused with rasmalai flavor, for a refreshing experience.',
        dietary: 'veg',
        isSignature: true,
        badge: 'Desi Classic',
        addons: MILKSHAKE_ADDONS,
      },
      {
        id: 'vanilla-shake',
        name: 'Vanilla Shake',
        price: 169,
        description: 'A classic vanilla milkshake.',
        dietary: 'veg',
        addons: MILKSHAKE_ADDONS,
      },
    ],
  },

  // ================= CHAPTER II: SNACKS =================
  {
    id: 'veg-pizzas',
    chapter: 'snacks',
    title: 'Veg Pizzas',
    dietary: 'veg',
    dualColumnSizes: true,
    items: [
      {
        id: 'veggie-farm-fresh',
        name: 'Veggie Farm Fresh',
        prices: { small: 169, medium: 359 },
        description: 'Onion · Capsicum · Tomato · Corn',
        dietary: 'veg',
        addons: PIZZA_ADDONS,
      },
      {
        id: 'spicy-feast-pizza',
        name: 'Spicy Feast Pizza',
        prices: { small: 179, medium: 379 },
        description: 'Onion · Capsicum · Jalapeno · Red Paprika · Green Chilli',
        dietary: 'veg',
        isSpicy: true,
        addons: PIZZA_ADDONS,
      },
      {
        id: 'exotic-farm-fresh',
        name: 'Exotic Farm Fresh',
        prices: { small: 179, medium: 379 },
        description: 'Onion · Capsicum · Tomato · Corn/Mushroom · Red paprika · Jalapeno · Black Olives',
        dietary: 'veg',
        isSignature: true,
        addons: PIZZA_ADDONS,
      },
      {
        id: 'paneer-tikka-pizza',
        name: 'Paneer Tikka Pizza',
        prices: { small: 199, medium: 399 },
        description: 'Onion · Capsicum · Tomato · Paneer Tikka',
        dietary: 'veg',
        addons: PIZZA_ADDONS,
      },
      {
        id: 'margherita-pizza',
        name: 'Margherita Pizza',
        prices: { small: 149, medium: 309 },
        description: 'Mozzarella Cheese topped on tomato sauce',
        dietary: 'veg',
        addons: PIZZA_ADDONS,
      },
      {
        id: 'double-cheese-pizza',
        name: 'Double Cheese Pizza',
        prices: { small: 169, medium: 359 },
        description: 'Extra Loaded Mozzarella Cheese topped on tomato sauce',
        dietary: 'veg',
        addons: PIZZA_ADDONS,
      },
    ],
  },
  {
    id: 'non-veg-pizzas',
    chapter: 'snacks',
    title: 'Non-Veg Pizzas',
    dietary: 'non-veg',
    dualColumnSizes: true,
    items: [
      {
        id: 'chicken-tikka-pizza',
        name: 'Chicken Tikka Pizza',
        prices: { small: 199, medium: 399 },
        description: 'Onion · Capsicum · Tomato · Chicken Tikka',
        dietary: 'non-veg',
        addons: PIZZA_ADDONS,
      },
      {
        id: 'exotic-chicken-pizza',
        name: 'Exotic Chicken Pizza',
        prices: { small: 209, medium: 409 },
        description: 'Onion · Capsicum · Tomato · Jalapeno · Olives · Chicken',
        dietary: 'non-veg',
        addons: PIZZA_ADDONS,
      },
      {
        id: 'schezwan-chicken-pizza',
        name: 'Schezwan Chicken Pizza',
        badge: 'Spicy',
        isSpicy: true,
        prices: { small: 199, medium: 399 },
        description: 'Onion · Capsicum · Jalapeno · Schezwan Chicken · Green Chilli',
        dietary: 'non-veg',
        addons: PIZZA_ADDONS,
      },
      {
        id: 'piri-piri-chicken-pizza',
        name: 'Piri Piri Chicken Pizza',
        badge: 'Spicy',
        isSpicy: true,
        prices: { small: 209, medium: 409 },
        description: 'Onion · Capsicum · Piri Piri Chicken · Jalapeno · Green Chilli · Red Paprika',
        dietary: 'non-veg',
        addons: PIZZA_ADDONS,
      },
    ],
    extraAddonsCard: {
      title: 'Pizza Add-Ons',
      columns: { small: 'Small', medium: 'Medium' },
      rows: [
        { label: 'Extra Cheese', smallPrice: 20, mediumPrice: 50 },
        {
          label: 'Vegetarian',
          detail: 'Onion / Capsicum / Fresh Tomato / Sweet Corn / Olives / Jalapeno / Red Paprika / Paneer / Mushroom',
          smallPrice: 15,
          mediumPrice: 30,
        },
        {
          label: 'Non-Vegetarian',
          detail: 'Chicken / Chicken Tikka / Piri Piri Chicken',
          smallPrice: 20,
          mediumPrice: 50,
        },
      ],
    },
  },
  {
    id: 'veg-wraps',
    chapter: 'snacks',
    title: 'Veg Wraps',
    dietary: 'veg',
    items: [
      {
        id: 'veggie-treat-wrap',
        name: 'Veggie Treat Wrap',
        price: 189,
        description: 'Fresh veggies, wrapped in a soft tortilla, bursting with flavors!',
        dietary: 'veg',
      },
      {
        id: 'paneer-tikka-wrap',
        name: 'Paneer Tikka Wrap',
        price: 209,
        description: 'Paneer, spiced perfectly, wrapped in soft tortilla with fresh veggies.',
        dietary: 'veg',
      },
    ],
  },
  {
    id: 'non-veg-wraps',
    chapter: 'snacks',
    title: 'Non-Veg Wraps',
    dietary: 'non-veg',
    items: [
      {
        id: 'chicken-tikka-wrap',
        name: 'Chicken Tikka Wrap',
        price: 209,
        description: 'Juicy chicken tikka, wrapped with fresh veggies, bursting with flavors.',
        dietary: 'non-veg',
      },
      {
        id: 'piri-piri-chicken-wrap',
        name: 'Piri Piri Chicken Wrap',
        price: 219,
        description: 'Spicy Piri Piri chicken, wrapped with fresh veggies, zesty and delightful.',
        dietary: 'non-veg',
        isSpicy: true,
      },
    ],
  },
  {
    id: 'veg-sandwiches',
    chapter: 'snacks',
    title: 'Veg Sandwiches',
    dietary: 'veg',
    items: [
      {
        id: 'spinach-corn-n-cheese',
        name: 'Spinach Corn N Cheese',
        price: 199,
        description: 'Creamy spinach, corn, melty cheese, nestled in golden toasted bread.',
        dietary: 'veg',
      },
      {
        id: 'cheese-corn-sandwich',
        name: 'Cheese Corn Sandwich',
        price: 159,
        description: 'A warm cheese corn sandwich, creamy, savory, with sweet corn kernels inside.',
        dietary: 'veg',
      },
      {
        id: 'paneer-tikka-sandwich',
        name: 'Paneer Tikka Sandwich',
        price: 199,
        description: 'A grilled paneer tikka sandwich, smoky, spicy, creamy, and flavor-packed delight.',
        dietary: 'veg',
      },
      {
        id: 'fresh-veggies-sandwich',
        name: 'Fresh Veggies Sandwich',
        price: 159,
        description: 'Crunchy veggies, fresh and vibrant, between two toasted bread slices.',
        dietary: 'veg',
      },
      {
        id: 'cheese-burst-sandwich',
        name: 'Cheese Burst Sandwich',
        price: 219,
        description: 'A classic cheesy sandwich, rich, melty, indulgent, and incredibly satisfying.',
        dietary: 'veg',
        isSignature: true,
      },
    ],
  },
  {
    id: 'non-veg-sandwiches',
    chapter: 'snacks',
    title: 'Non-Veg Sandwiches',
    dietary: 'non-veg',
    items: [
      {
        id: 'chicken-tikka-sandwich',
        name: 'Chicken Tikka Sandwich',
        price: 199,
        description: 'Juicy chicken tikka, wrapped with fresh veggies, bursting with flavors.',
        dietary: 'non-veg',
      },
      {
        id: 'piri-piri-chicken-sandwich',
        name: 'Piri Piri Chicken Sandwich',
        price: 219,
        description: 'Spicy Piri Piri chicken, wrapped with fresh veggies, zesty and delightful.',
        dietary: 'non-veg',
        isSpicy: true,
      },
      {
        id: 'chicken-herbs-sandwich',
        name: 'Chicken & Herbs Sandwich',
        price: 219,
        description: 'Juicy chicken, sauteed with aromatic herbs.',
        dietary: 'non-veg',
      },
    ],
  },
  {
    id: 'pastas',
    chapter: 'snacks',
    title: 'Pastas',
    note: 'Our PASTAS are made using Penne Pasta (Tube shaped)',
    items: [
      {
        id: 'arrabbiata-pasta',
        name: 'Arrabbiata Pasta',
        price: 179,
        description: 'Spicy, robust, tomato-based pasta sauce; garlic, red chili, simple perfection.',
        dietary: 'veg',
        isSpicy: true,
        addons: PASTA_ADDONS,
      },
      {
        id: 'alfredo-pasta',
        name: 'Alfredo Pasta',
        price: 189,
        description: 'Rich, creamy pasta sauce; butter, cheese, indulgent, velvety, utterly delicious.',
        dietary: 'veg',
        addons: PASTA_ADDONS,
      },
      {
        id: 'mix-sauce-pasta',
        name: 'Mix Sauce Pasta',
        price: 199,
        description: 'Creamy, tangy blend; tomato, Alfredo fusion; satisfying, flavorful, harmonious delight.',
        dietary: 'veg',
        addons: PASTA_ADDONS,
      },
    ],
    extraAddonsCard: {
      title: 'Pasta Add-Ons',
      rows: [
        { label: 'Garlic Bread (2 Pcs toasted)', smallPrice: 25 },
        { label: 'Chicken', smallPrice: 20 },
      ],
    },
  },
  {
    id: 'munchy-bites',
    chapter: 'snacks',
    title: 'Munchy Bites',
    addonBanner: 'ADD ON: Cheese Slice on Burgers @ Rs.15 ONLY',
    items: [
      {
        id: 'french-fries',
        name: 'French Fries',
        price: 129,
        description: 'Classic golden crispy salted potato fries.',
        dietary: 'veg',
      },
      {
        id: 'piri-piri-fries',
        name: 'Piri Piri Fries',
        price: 139,
        description: 'Crispy fries dusted in zesty piri piri spice blend.',
        dietary: 'veg',
        isSpicy: true,
      },
      {
        id: 'cheesy-fries',
        name: 'Cheesy Fries',
        price: 149,
        description: 'Golden, crispy fries; smothered in cheese.',
        dietary: 'veg',
      },
      {
        id: 'veggie-maggi',
        name: 'Veggie Maggi',
        price: 129,
        description: 'Instant noodles, enhanced with fresh veggies.',
        dietary: 'veg',
      },
      {
        id: 'bruschetta',
        name: 'Bruschetta',
        price: 189,
        description: 'Golden, crispy bread topped with veggies.',
        dietary: 'veg',
      },
      {
        id: 'garlic-bread-cheese',
        name: 'Garlic Bread Cheese',
        price: 189,
        description: 'Golden, crispy topped with melty, flavorful cheese.',
        dietary: 'veg',
      },
      {
        id: 'veg-crisp-burger',
        name: 'Veg Crisp Burger',
        price: 129,
        description: 'With French fries on the side.',
        dietary: 'veg',
        addons: BURGER_ADDONS,
      },
      {
        id: 'chicken-crisp-burger',
        name: 'Chicken Crisp Burger',
        price: 149,
        description: 'With French fries on the side.',
        dietary: 'non-veg',
        addons: BURGER_ADDONS,
      },
    ],
  },
]

export const SIGNATURE_ITEMS = MENU_CATEGORIES.flatMap((cat) =>
  cat.items
    .filter((item) => item.isSignature)
    .map((item) => ({ ...item, categoryTitle: cat.title, chapter: cat.chapter }))
)
