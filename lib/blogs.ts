export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string;
      bulletPoints?: string[];
    }[];
    conclusion: string;
  };
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    photo?: string;
  };
  coverImage: string;
}

export const blogs: BlogPost[] = [
  {
    id: "science-of-freeze-drying",
    title: "The Science of Freeze-Drying: How We Lock In Peak Tropical Flavour",
    excerpt:
      "Explore how low-temperature vacuum dehydration preserves 97% of natural fruit nutrients, vibrant colors, and authentic tropical aromas.",
    content: {
      intro:
        "Tropical fruits like jackfruit and mango are renowned for their vibrant flavours and high nutrient density. However, traditional heat-drying methods destroy delicate vitamins and alter natural taste profiles. At Fruitlok Flavours, we utilize state-of-the-art sublimation freeze-drying technology to preserve pure fruit integrity.",
      sections: [
        {
          heading: "How Sublimation Preserves Fruit Cell Structure",
          body:
            "Freeze-drying works through sublimation—converting ice directly into vapor without passing through a liquid phase under deep vacuum conditions. Because the water escapes gently without shrinking cell walls, the structural cellular lattice of the fruit remains intact.",
          bulletPoints: [
            "Retains over 97% of heat-sensitive Vitamin C and dietary antioxidants.",
            "Preserves natural volatile flavor aromatics without synthetic additives.",
            "Eliminates moisture down to less than 3%, ensuring multi-year shelf stability.",
          ],
        },
        {
          heading: "Why B2B Manufacturers Prefer Freeze-Dried Powders",
          body:
            "Food processors and confectionery brands require consistent ingredient behavior. Freeze-dried fruit powders mix seamlessly into bakery batters, beverage mixes, chocolate fillings, and nutritional supplements without adding unwanted moisture.",
        },
      ],
      conclusion:
        "By leveraging gentle low-temperature sublimation, Fruitlok delivers authentic, farm-fresh fruit quality to global markets year-round.",
    },
    category: "Technology & Quality",
    date: "August 12, 2026",
    readTime: "4 min read",
    author: {
      name: "Dr. Albin Varandar",
      role: "Head of Food Science & Quality Assurance",
      photo: "/awatar/Photo by Luise and Nic.jpg",
      avatar: "/awatar/Photo by Luise and Nic.jpg",
    },
    coverImage: "/about-page/process.png",
  },
  {
    id: "jackfruit-superfood-trend",
    title: "Why Jackfruit Powder is Becoming the Ultimate Clean-Label Superfood",
    excerpt:
      "From high fiber content to natural binder properties, discover why food developers are incorporating freeze-dried jackfruit into plant-based formulations.",
    content: {
      intro:
        "Jackfruit is rapidly ascending as one of the world's most versatile superfoods. Naturally packed with complex dietary fiber, potassium, and low-glycemic carbohydrates, freeze-dried jackfruit powder is transforming clean-label food manufacturing.",
      sections: [
        {
          heading: "Functional Benefits in Modern Food Products",
          body:
            "Jackfruit powder acts as both a flavor enhancer and a functional dietary fiber source. Food scientists use it to improve moisture retention in plant-based meats and as a natural thickener in smoothies.",
          bulletPoints: [
            "100% natural, single-ingredient formula with zero added sugar.",
            "High soluble and insoluble dietary fiber supporting digestive wellness.",
            "Clean-label appeal for vegan, gluten-free, and non-GMO product lines.",
          ],
        },
        {
          heading: "Sustainable Sourcing from Kerala Groves",
          body:
            "Our jackfruit is harvested responsibly from Western Ghats farmers in Kerala, helping reduce seasonal crop loss while providing fair value to local agricultural communities.",
        },
      ],
      conclusion:
        "As consumer demand for transparent, wholesome ingredients grows, freeze-dried jackfruit powder offers the ideal blend of nutrition, functionality, and sustainability.",
    },
    category: "Market Trends",
    date: "August 5, 2026",
    readTime: "5 min read",
    author: {
      name: "Priya Menon",
      role: "Senior Ingredient Analyst",
      photo: "/awatar/Photo by Taylor.jpg",
      avatar: "/awatar/Photo by Taylor.jpg",
    },
    coverImage: "/why-us/why1.jpg",
  },
  {
    id: "exporting-pure-fruit-solutions",
    title: "Meeting Global Export Standards: Rigorous MRL Testing & Quality Control",
    excerpt:
      "A deep dive into Fruitlok's quality testing protocol ensuring pesticide-free, export-grade compliance for European and North American markets.",
    content: {
      intro:
        "Navigating international food safety regulations requires uncompromised quality standards. Fruitlok Flavours enforces strict Maximum Residue Limit (MRL) testing and microbial checks for every production batch.",
    sections: [
        {
          heading: "Our 4-Step Quality Verification Process",
          body:
            "Before any batch leaves our facility in Thrissur, Kerala, it undergoes comprehensive laboratory analysis to guarantee international safety compliance.",
          bulletPoints: [
            "Raw crop inspection for pesticide and chemical residue limits.",
            "Precision moisture monitoring under 3% for microbial prevention.",
            "Heavy metal screening and foreign particle metal detection.",
            "Certified CoA (Certificate of Analysis) dispatched with every shipment.",
          ],
        },
        {
          heading: "Empowering Export-Grade Food Manufacturing",
          body:
            "Our institutional buyers in the EU, US, and Middle East rely on Fruitlok for zero-rejection supply continuity, protecting brand integrity at scale.",
        },
      ],
      conclusion:
        "Quality assurance isn't just a compliance step for us—it's the core foundation of our commitment to global ingredient excellence.",
    },
    category: "Compliance & Safety",
    date: "July 28, 2026",
    readTime: "6 min read",
    author: {
      name: "Rajan Kapoor",
      role: "Global Compliance Manager",
      photo: "/awatar/Photo by Luise and Nic-1.jpg",
      avatar: "/awatar/Photo by Luise and Nic-1.jpg",
    },
    coverImage: "/about-page/v-offer.png",
  },
  {
    id: "culinary-uses-freeze-dried-mango",
    title: "Innovative Culinary Uses of Freeze-Dried Mango in Bakery & Confectionery",
    excerpt:
      "Discover how pastry chefs and snack manufacturers use crispy mango slices and vibrant mango powder to elevate taste and visual appeal.",
    content: {
      intro:
        "Freeze-dried mango provides an explosion of intense tropical sweetness without introducing excess moisture that ruins pastry doughs or chocolate tempering. Here is how leading food artisans are incorporating freeze-dried mango slices and powders.",
      sections: [
        {
          heading: "Applications in Premium Chocolates & Granola",
          body:
            "Unlike fresh fruit which causes chocolate bloom, freeze-dried mango chips add a satisfying crunch and brilliant golden color contrast to dark and white chocolate bars.",
          bulletPoints: [
            "Crisp topping for artisanal granola and breakfast muesli.",
            "Natural golden colorant and flavor booster for macarons and icing.",
            "Rehydrates rapidly in dairy desserts, gelato, and yogurt parfaits.",
          ],
        },
        {
          heading: "Custom Cut Sizes for Industrial Production",
          body:
            "From fine 80-mesh powder to uniform 5mm slices, Fruitlok customizes cut sizes to seamlessly integrate into automated production lines.",
        },
      ],
      conclusion:
        "Unlocking pure mango flavor without artificial additives gives food manufacturers a powerful competitive edge in modern retail aisles.",
    },
    category: "Culinary & Innovation",
    date: "July 18, 2026",
    readTime: "4 min read",
    author: {
      name: "Marcus Vance",
      role: "Executive Pastry Consultant",
      photo: "/awatar/Photo by Luise and Nic-2.jpg",
      avatar: "/awatar/Photo by Luise and Nic-2.jpg",
    },
    coverImage: "/why-us/why2.jpg",
  },
];
