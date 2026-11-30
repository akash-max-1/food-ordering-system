export const CATEGORIES = [
  'All',
  'Pizza',
  'Burgers',
  'Indian',
  'Snacks',
  'Desserts',
];

export const MENU_ITEMS = [
  {
    id: 'pizza-margherita',
    name: 'Wood-Fired Burrata Margherita',
    category: 'Pizza',
    price: 449,
    rating: 4.9,
    reviews: 312,
    prepTime: '22 min',
    isVeg: true,
    isBestseller: true,
    description:
      'San Marzano tomato base, creamy fresh burrata, hand-torn sweet basil, and extra-virgin olive oil on 48-hour sourdough crust.',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pizza-pepperoni',
    name: 'Smoked Pepperoni & Hot Honey',
    category: 'Pizza',
    price: 549,
    rating: 4.8,
    reviews: 248,
    prepTime: '24 min',
    isVeg: false,
    isBestseller: true,
    description:
      'Crisp cupped pepperoni, aged mozzarella, charred oregano, and a drizzle of wildflower chilli honey.',
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pizza-tandoori-paneer',
    name: 'Charred Tandoori Paneer Pizza',
    category: 'Pizza',
    price: 489,
    rating: 4.7,
    reviews: 194,
    prepTime: '25 min',
    isVeg: true,
    isBestseller: false,
    description:
      'Smoky marinated malai paneer, roasted red onions, bell peppers, and mint-coriander crema over crisp crust.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'burger-smash-classic',
    name: 'Double Smash Cheddar Burger',
    category: 'Burgers',
    price: 349,
    rating: 4.9,
    reviews: 410,
    prepTime: '18 min',
    isVeg: false,
    isBestseller: true,
    description:
      'Two lacy-edged seared patties, double sharp cheddar, caramelized shallots, house pickles, and smoky ember sauce in brioche.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'burger-crispy-paneer',
    name: 'Spiced Crispy Paneer Burger',
    category: 'Burgers',
    price: 299,
    rating: 4.7,
    reviews: 265,
    prepTime: '16 min',
    isVeg: true,
    isBestseller: false,
    description:
      'Golden panko-crusted paneer slab tossed in peri-peri glaze with crunchy slaw and garlic aioli.',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'burger-nashville-chicken',
    name: 'Nashville Hot Crunch Burger',
    category: 'Burgers',
    price: 369,
    rating: 4.8,
    reviews: 289,
    prepTime: '20 min',
    isVeg: false,
    isBestseller: false,
    description:
      'Buttermilk-brined crispy chicken thigh glazed in cayenne butter, dill pickles, and cooling ranch.',
    image:
      'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'indian-butter-chicken',
    name: 'Old Delhi Butter Chicken Bowl',
    category: 'Indian',
    price: 429,
    rating: 4.9,
    reviews: 530,
    prepTime: '25 min',
    isVeg: false,
    isBestseller: true,
    description:
      'Char-grilled chicken tikka simmered in velvety tomato-fenugreek makhani gravy, served with butter garlic naan.',
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'indian-hyderabadi-biryani',
    name: 'Royal Saffron Dum Biryani',
    category: 'Indian',
    price: 399,
    rating: 4.9,
    reviews: 478,
    prepTime: '28 min',
    isVeg: false,
    isBestseller: true,
    description:
      'Long-grain aged basmati steamed on dum with saffron milk, caramelized onions, mint, and burhani raita.',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'indian-paneer-tikka-masala',
    name: 'Smoked Paneer Lababdar & Naan',
    category: 'Indian',
    price: 369,
    rating: 4.8,
    reviews: 342,
    prepTime: '22 min',
    isVeg: true,
    isBestseller: false,
    description:
      'Soft malai paneer cubes folded into rich cashew-tomato masala, finished with kasuri methi and flaky tandoori roti.',
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'indian-masala-dosa',
    name: 'Ghee Roast Masala Dosa',
    category: 'Indian',
    price: 219,
    rating: 4.7,
    reviews: 295,
    prepTime: '15 min',
    isVeg: true,
    isBestseller: false,
    description:
      'Lacy golden fermented rice crepe brushed with pure cow ghee, spiced potato bhaji, coconut chutney, and sambar.',
    image:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'snack-punjabi-samosa',
    name: 'Artisanal Punjabi Samosa Trio',
    category: 'Snacks',
    price: 149,
    rating: 4.8,
    reviews: 380,
    prepTime: '12 min',
    isVeg: true,
    isBestseller: true,
    description:
      'Flaky ajwain-crusted pastry stuffed with crushed coriander potatoes & green peas, paired with tamarind-date and mint chutneys.',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'snack-truffle-fries',
    name: 'Truffle Parmesan Loaded Fries',
    category: 'Snacks',
    price: 229,
    rating: 4.6,
    reviews: 214,
    prepTime: '14 min',
    isVeg: true,
    isBestseller: false,
    description:
      'Double-fried skin-on shoestring fries tossed in white truffle oil, aged parmesan shavings, and roasted garlic dip.',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'snack-tandoori-momos',
    name: 'Charcoal Tandoori Momos (8 pcs)',
    category: 'Snacks',
    price: 249,
    rating: 4.8,
    reviews: 319,
    prepTime: '18 min',
    isVeg: true,
    isBestseller: false,
    description:
      'Juicy herb-spiced dumplings marinated in hung curd and Kashmiri chilli, blistered over charcoal with fiery red chutney.',
    image:
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dessert-gulab-jamun',
    name: 'Warm Saffron Gulab Jamun (3 pcs)',
    category: 'Desserts',
    price: 169,
    rating: 4.9,
    reviews: 445,
    prepTime: '10 min',
    isVeg: true,
    isBestseller: true,
    description:
      'Melt-in-the-mouth khoya dumplings soaked in cardamom-rosewater saffron syrup, topped with toasted pistachios.',
    image:
      'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dessert-biscoff-cheesecake',
    name: 'Burnt Basque Cheesecake Slice',
    category: 'Desserts',
    price: 289,
    rating: 4.8,
    reviews: 276,
    prepTime: '10 min',
    isVeg: true,
    isBestseller: false,
    description:
      'Caramelized crust with an ultra-creamy Madagascar vanilla bean custard center and warm Belgian chocolate drizzle.',
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dessert-chocolate-lava',
    name: 'Belgian Dark Chocolate Lava Cake',
    category: 'Desserts',
    price: 239,
    rating: 4.9,
    reviews: 361,
    prepTime: '14 min',
    isVeg: true,
    isBestseller: false,
    description:
      'Warm 70% dark chocolate sponge with a molten ganache core, served alongside Madagascar vanilla gelato.',
    image:
      'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=900&q=80',
  },
];
