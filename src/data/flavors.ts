import { MenuItem, Review } from "../types";

export const MENU_ITEMS: MenuItem[] = [
  // PREMIUM CATEGORY (₹99)
  {
    id: "vanilla",
    name: "VANILLA",
    description: "Classic rich vanilla bean gelato slow-churned to smooth, velvety perfection.",
    price: 99,
    category: "premium",
    badges: ["Classic", "Best Seller"],
    image: "https://images.unsplash.com/photo-1570197788417-0e5f4d8c9ffd?auto=format&fit=crop&q=80&w=600",
    calories: 190,
    ingredients: ["Madagascar Vanilla Beans", "Organic A2 Whole Milk", "Ground Vanilla Pods"],
    isPopular: true
  },
  {
    id: "passionfruit-sorbet",
    name: "PASSIONFRUIT SORBET",
    description: "Exotic and deliciously tangy pure passionfruit sorbet, dairy-free and highly refreshing.",
    price: 99,
    category: "premium",
    badges: ["Dairy-Free", "Tangy"],
    image: "https://images.unsplash.com/photo-1549396555-3a7904243a15?auto=format&fit=crop&q=80&w=600",
    calories: 120,
    ingredients: ["Fresh Passion Fruit Pulp", "Pure Cane Sugar", "Filtered Springs Water"]
  },
  {
    id: "raspberry-sorbet",
    name: "RASPBERRY SORBET",
    description: "Vibrant and tart sorbet crafted with ripe wild raspberries for a burst of pure berry flavor.",
    price: 99,
    category: "premium",
    badges: ["Dairy-Free", "Vibrant"],
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&q=80&w=600",
    calories: 125,
    ingredients: ["Wild Alpine Raspberries Juice", "Lemon Zest", "Organic Beet Sugar"]
  },
  {
    id: "lych-y-pink",
    name: "LYCH-Y-PINK",
    description: "A delicate floral-infused lychee gelato swirled with light organic pink rosewater.",
    price: 99,
    category: "premium",
    badges: ["Floral Note", "Unique Recipe"],
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=600",
    calories: 200,
    ingredients: ["Lychee Puree", "A2 Cream", "Rosewater Essence", "Beet Powder Extract"]
  },
  {
    id: "kinder-bianca",
    name: "KINDER BIANCA",
    description: "Indulgent milk cream and toasted hazelnut gelato inspired by the premium flavor of Kinder chocolate.",
    price: 99,
    category: "premium",
    badges: ["Kids Favorite"],
    image: "https://images.unsplash.com/photo-1534706936964-319ee37a057b?auto=format&fit=crop&q=80&w=600",
    calories: 240,
    ingredients: ["Toasted Hazelnut Cream", "White Cocoa Butter", "Whole Milk Powder"]
  },
  {
    id: "wildberry-cheesecake",
    name: "WILDBERRY CHEESECAKE",
    description: "Creamy cheesecake gelato rippled with a tart wild forest berry reduction and Graham crumbs.",
    price: 99,
    category: "premium",
    badges: ["Chef's Favorite"],
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600",
    calories: 235,
    ingredients: ["Organic Mascarpone Paste", "Wildberry Jam Ribbon", "Graham Biscuit Crust"],
    isPopular: true
  },

  // SUPER PREMIUM CATEGORY (₹129)
  {
    id: "ferrero",
    name: "FERRERO",
    description: "Rich Italian milk chocolate and roasted Piedmont hazelnut gelato studded with crushed wafer bits.",
    price: 129,
    category: "super_premium",
    badges: ["Extra Creamy", "DOP Hazelnut"],
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600",
    calories: 260,
    ingredients: ["Gianduja Chocolate Paste", "Piedmont Hazelnuts", "Dehydrated Wafer Flakes"],
    isPopular: true
  },
  {
    id: "pistachio",
    name: "PISTACHIO",
    description: "Authentic roasted Sicilian pistachio gelato with a rich, aromatic, and slightly savory taste profile.",
    price: 129,
    category: "super_premium",
    badges: ["DOP Bronte", "Award Winner"],
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=600",
    calories: 215,
    ingredients: ["Bronte Pistachio Butter", "A2 Organic Milk", "Celtic Sea Salt"]
  },
  {
    id: "baileys",
    name: "BAILEYS",
    description: "A velvety, sophisticated gelato infused with rich Irish cream liqueur flavor.",
    price: 129,
    category: "super_premium",
    badges: ["Infused", "Premium Pick"],
    image: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&q=80&w=600",
    calories: 210,
    ingredients: ["Baileys Irish Cream Flavoring", "Maltodextrin", "Jersey Whole Cream"]
  },
  {
    id: "yoguberry",
    name: "YOGUBERRY",
    description: "Light, probiotic yogurt gelato rippled beautifully with house-churned wild forest berries jam.",
    price: 129,
    category: "super_premium",
    badges: ["Fruity & Tart"],
    image: "https://images.unsplash.com/photo-1567206563066-11630941847d?auto=format&fit=crop&q=80&w=600",
    calories: 165,
    ingredients: ["Probiotic Yogurt Base", "Blackberries & Blueberries Puree"]
  },
  {
    id: "choco-almond",
    name: "CHOCO ALMOND",
    description: "Silky dark chocolate gelato loaded with toasted roasted organic almond slices.",
    price: 129,
    category: "super_premium",
    badges: ["Gluten Free", "Nutty Crunch"],
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&q=80&w=600",
    calories: 250,
    ingredients: ["72% Valrhona Dark Cocoa", "Toasted Almond Slivers"]
  },
  {
    id: "mango-sugarfree",
    name: "MANGO SUGARFREE",
    description: "Naturally sweet premium Alphonso mango pulp churned beautifully without any added sugar.",
    price: 129,
    category: "super_premium",
    badges: ["Sugar Free", "Keto Friendly"],
    image: "https://images.unsplash.com/photo-1534706936964-319ee37a057b?auto=format&fit=crop&q=80&w=600",
    calories: 110,
    ingredients: ["Alphonso Mango pulp", "Stevia Natural Sweetener", "Spring Water"]
  },
  {
    id: "cherry",
    name: "CHERRY CRUNCH",
    description: "Deep red Amarena cherry gelato churned with rich cream and a tangy sour wild cherry ripple.",
    price: 129,
    category: "super_premium",
    badges: ["Chef's Special", "New Arrival"],
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=600",
    calories: 220,
    ingredients: ["Amarena Wild Cherries", "Organic Fresh Cream", "Pure Cane Sugar", "Lemon Juice"],
    isPopular: true
  },

  // TOPPINGS CATEGORY (listed for visual consistency as standalone order or detail)
  {
    id: "topping-ferrero-rock",
    name: "FERRERO ROCK",
    description: "Add on Ferrero Gianduja Rock",
    price: 39,
    category: "toppings",
    badges: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600",
    calories: 90,
    ingredients: ["Ferrero Rocher pieces", "Hazelnut paste"]
  },
  {
    id: "topping-berries",
    name: "BERRIES",
    description: "A sweet mix of raspberries, blackberries, and blueberries.",
    price: 29,
    category: "toppings",
    badges: [],
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&q=80&w=600",
    calories: 30,
    ingredients: ["Fresh Wildberries"]
  },
  {
    id: "topping-nibbles",
    name: "CHOCO / VANILLA NIBBLES",
    description: "Crunchy, tiny premium chocolate and vanilla cookie nibbles.",
    price: 29,
    category: "toppings",
    badges: [],
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&q=80&w=600",
    calories: 60,
    ingredients: ["Cookie Crumbs"]
  },
  {
    id: "topping-chips",
    name: "CHOCO CHIPS",
    description: "Dark and white chocolate chips mix.",
    price: 19,
    category: "toppings",
    badges: [],
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600",
    calories: 50,
    ingredients: ["Chocolate Chips"]
  },
  {
    id: "topping-salsa",
    name: "FLAVORED SALSA DRESSING",
    description: "House special sweet fruit salsa syrup drizzle.",
    price: 29,
    category: "toppings",
    badges: [],
    image: "https://images.unsplash.com/photo-1549396555-3a7904243a15?auto=format&fit=crop&q=80&w=600",
    calories: 40,
    ingredients: ["Fruit Syrup"]
  },
  {
    id: "topping-choice",
    name: "CHOCOLATE OF YOUR CHOICE",
    description: "A rich drizzle of hot fudge, dark or white chocolate sauce.",
    price: 49,
    category: "toppings",
    badges: [],
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600",
    calories: 80,
    ingredients: ["Hot Cocoa Drizzle"]
  },

  // SIZES CATEGORY (listed for visual consistency as standalone display)
  {
    id: "size-piccolo",
    name: "PICCOLO CUP",
    description: "Classic Italian regular-sized single scoop cup.",
    price: 99,
    category: "sizes",
    badges: [],
    image: "https://images.unsplash.com/photo-1570197788417-0e5f4d8c9ffd?auto=format&fit=crop&q=80&w=600",
    calories: 190,
    ingredients: ["4oz scoop size"]
  },
  {
    id: "size-grande",
    name: "GRANDE CUP",
    description: "Large size double scoop cup.",
    price: 149,
    category: "sizes",
    badges: [],
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=600",
    calories: 380,
    ingredients: ["8oz scoop size"]
  },
  {
    id: "size-waffle-1",
    name: "1-FLAVOR WAFFLE CONE",
    description: "Crispy freshly made waffle cone served with a single scoop.",
    price: 169,
    category: "sizes",
    badges: [],
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=600",
    calories: 260,
    ingredients: ["1 scoop", "waffle cone"]
  },
  {
    id: "size-waffle-2",
    name: "2-FLAVOR WAFFLE CONE",
    description: "Crispy waffle cone loaded with two different delicious scoops.",
    price: 179,
    category: "sizes",
    badges: [],
    image: "https://images.unsplash.com/photo-1567206563066-11630941847d?auto=format&fit=crop&q=80&w=600",
    calories: 450,
    ingredients: ["2 scoops", "waffle cone"]
  },
  {
    id: "size-tub",
    name: "TUB",
    description: "Family size sharing takeaway bucket of freshly churned artisanal gelato.",
    price: 299,
    category: "sizes",
    badges: [],
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600",
    calories: 850,
    ingredients: ["takeaway sharing tub"]
  }
];

export interface Topping {
  id: string;
  name: string;
  price: number;
}

export const TOPPINGS: Topping[] = [
  { id: "topping-ferrero-rock", name: "FERRERO ROCK (₹39)", price: 39 },
  { id: "topping-berries", name: "BERRIES (₹29)", price: 29 },
  { id: "topping-nibbles", name: "CHOCO / VANILLA NIBBLES (₹29)", price: 29 },
  { id: "topping-chips", name: "CHOCO CHIPS (₹19)", price: 19 },
  { id: "topping-salsa", name: "FLAVORED SALSA DRESSING (₹29)", price: 29 },
  { id: "topping-choice", name: "CHOCOLATE OF YOUR CHOICE (₹49)", price: 49 }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Sarvesh Jambhale",
    rating: 5,
    text: "Tried the ice cream at Square Root Café and it totally hit the sweet spot! 🍧✨ Creamy, rich, and perfectly balanced flavors – not overly sweet, just right. Loved the presentation and cozy vibe of the café too. Highly recommend the [mention your favorite flavor if any] – it’s a must-try!",
    date: "10 MONTHS AGO",
    verified: true
  },
  {
    id: "r2",
    author: "Rakhi Sengupta",
    rating: 5,
    text: "The best Gelato in town, barring none, highly recommended, hopefully they stay this good & grow for a long time to come.",
    date: "7 MONTHS AGO",
    verified: true
  },
  {
    id: "r3",
    author: "Kaustubh Verulkar",
    rating: 5,
    text: "We visited Square root Gelateria at Vartak nagar, Thane. & tried pistachio.. it was an authentic taste unlike other places which serve too sweet ice creams. Must try ice creams here.\n\nAlso Mr. Chetan helped us with nice service and conversation. He showed us unique flavours and made a welcoming presence. Thank you!",
    date: "7 MONTHS AGO",
    verified: true
  }
];

export const OFFICE_HOURS = [
  { day: "Monday - Sunday", hours: "3:00 PM - 1:30 AM" }
];
