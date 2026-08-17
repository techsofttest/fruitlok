export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  detailedDescription: string;
  image: string;
  additionalImages: string[];
  cardBg: string;
  panelBg: string;
  rating: string;
  reviews: string;
  origin: string;
  ingredients: string;
  nutritionalInfo: {
    calories: string;
    fat: string;
    carbs: string;
    protein: string;
    fiber: string;
  };
}

export const products: Product[] = [
  {
    id: "jackfruit-powder",
    name: "Freeze-dried Jackfruit Powder",
    tagline: "the super ingredient",
    description: "Intense & 100% natural flavor enhancer",
    detailedDescription: "Harvested at peak ripeness from Kerala's tropical groves and freeze-dried within hours, our jackfruit powder delivers bold, authentic flavour with zero additives. Perfect for food manufacturing, baking, health shakes, and confectionery, it retains all the dietary fiber and natural sweetness of fresh jackfruit.",
    image: "/product/Freeze-dried Jackfruit Powder.png",
    additionalImages: [
      "/hero/Freeze-dried Jackfruit Powder 1.png",
      "/product/Freeze-dried Jackfruit Powder.png",
      "/pngs/jack-fruit3.png",
    ],
    cardBg: "#218018",
    panelBg: "#69cf60ff",
    rating: "4.9",
    reviews: "2830",
    origin: "Kerala, India",
    ingredients: "100% Freeze-Dried Jackfruit",
    nutritionalInfo: {
      calories: "360 kcal / 100g",
      fat: "0.6g",
      carbs: "84g",
      protein: "7.2g",
      fiber: "16g",
    },
  },
  {
    id: "mango-powder",
    name: "Freeze-dried Mango Powder",
    tagline: "taste of pure sunshine",
    description: "Vibrant color & tropical sweetness",
    detailedDescription: "Crafted from selected premium Indian mangoes, this powder brings the iconic sweetness and vibrant golden hue of pure sunshine to your formulations. Gently processed using freeze-drying technology to preserve aroma, colour, and taste without added sugar or preservatives.",
    image: "/product/Freeze-dried Mango Powder.png",
    additionalImages: [
      "/product/Freeze-dried Mango Powder.png",
      "/hero/Freeze-dried Mango Powder 1.png",
      "/about-page/v-offer.png",
    ],
    cardBg: "#E4B401",
    panelBg: "#f5d44cff",
    rating: "4.8",
    reviews: "1107",
    origin: "Southern India",
    ingredients: "100% Freeze-Dried Mango",
    nutritionalInfo: {
      calories: "370 kcal / 100g",
      fat: "0.8g",
      carbs: "88g",
      protein: "3.5g",
      fiber: "5.4g",
    },
  },
  {
    id: "jackfruit-slices",
    name: "Freeze-Dried Jackfruit Slices",
    tagline: "exotic crunchy bites",
    description: "Perfect texture for cereals & snacks",
    detailedDescription: "Crispy, delicious, and intensely flavorful. These freeze-dried jackfruit slices are light, easy to pack, and store beautifully. Excellent for direct snacking or inclusion in yogurt, protein shakes, cereal bowls, desserts, and bakery mixes.",
    image: "/product/Freeze-Dried Jackfruit Slices.png",
    additionalImages: [
      "/product/Freeze-Dried Jackfruit Slices.png",
      "/hero/Freeze-dried Jackfruit Pieces 1.png",
      "/pngs/jack-fruit3.png",
    ],
    cardBg: "#218018",
    panelBg: "#69cf60ff",
    rating: "5.0",
    reviews: "4746",
    origin: "Western Ghats, India",
    ingredients: "100% Freeze-Dried Jackfruit Slices",
    nutritionalInfo: {
      calories: "355 kcal / 100g",
      fat: "0.5g",
      carbs: "83g",
      protein: "7.0g",
      fiber: "15g",
    },
  },
  {
    id: "mango-slices",
    name: "Freeze-Dried Mango Slices",
    tagline: "natural golden treats",
    description: "Packed with natural vitamins & flavor",
    detailedDescription: "100% pure mango slices freeze-dried under strict quality controls. Each piece is packed with natural vitamins, monsoonal sweetness, and authentic taste. Perfect for kids' snacks, breakfast inclusions, and retail packaging.",
    image: "/product/Freeze-Dried Mango Slices.png",
    additionalImages: [
      "/product/Freeze-Dried Mango Slices.png",
      "/hero/Freeze-dried Mango Pieces 1.png",
      "/about-page/v-offer.png",
    ],
    cardBg: "#E4B401",
    panelBg: "#f5d44cff",
    rating: "4.9",
    reviews: "1656",
    origin: "Deccan Plateau, India",
    ingredients: "100% Freeze-Dried Mango Slices",
    nutritionalInfo: {
      calories: "365 kcal / 100g",
      fat: "0.7g",
      carbs: "87g",
      protein: "3.2g",
      fiber: "5.2g",
    },
  },
  {
    id: "green-peppercorns",
    name: "Freeze-Dried Green Peppercorns",
    tagline: "bold spicy kick",
    description: "Crisp, aromatic & premium spicy notes",
    detailedDescription: "Sourced from the rain-rich slopes of the Western Ghats, our freeze-dried green peppercorns offer a crisp structure and bold, spicy kick. They rehydrate quickly and deliver a highly aromatic flavor profile for gourmet sauces, culinary seasonings, and packaged spices.",
    image: "/product/Freeze-Dried Green Peppercorns.png",
    additionalImages: [
      "/product/Freeze-Dried Green Peppercorns.png",
      "/about/about.png",
    ],
    cardBg: "#218018",
    panelBg: "#69cf60ff",
    rating: "4.7",
    reviews: "942",
    origin: "Western Ghats, India",
    ingredients: "100% Freeze-Dried Green Peppercorns",
    nutritionalInfo: {
      calories: "290 kcal / 100g",
      fat: "2.1g",
      carbs: "52g",
      protein: "9.5g",
      fiber: "24g",
    },
  },
];
