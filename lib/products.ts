export type Category = "Storage" | "Desk" | "Kitchen";

export type Product = {
  image?: string;
  handle: string;
  name: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  description: string;
  details: string[];
  variants: string[];
  stock: number;
  rating: number;
  reviews: number;
  badge?: string;
  hue: number;
  shape: "box" | "vase" | "tray" | "lamp" | "basket" | "board";
};

export const categories: Category[] = ["Storage", "Desk", "Kitchen"];

// 学习阶段的演示数据。接 Medusa 后，这个文件会被 API 请求替代，
// 页面组件尽量不用改。价格单位是欧元，显示时不要除以 100。
export const products: Product[] = [
  {
    handle: "linen-storage-box",
    name: "Linen Storage Box",
    category: "Storage",
    price: 24,
    compareAtPrice: 32,
    description: "A foldable linen box for shelves, wardrobes and calm corners.",
    details: ["Recycled linen blend", "Folds flat when empty", "32 × 24 × 18 cm"],
    variants: ["Oat", "Sage", "Clay"],
    stock: 18,
    rating: 4.8,
    reviews: 126,
    badge: "Bestseller",
    image: "/images/Linen%20Storage%20Box.webp",
    hue: 96,
    shape: "box",
  },
  {
    handle: "stoneware-vase",
    name: "Stoneware Vase",
    category: "Desk",
    price: 38,
    description: "A matte stoneware vase made for branches, grasses and quiet desks.",
    details: ["Hand-finished glaze", "Watertight interior", "21 cm high"],
    variants: ["Sand", "Charcoal"],
    stock: 9,
    rating: 4.9,
    reviews: 84,
    badge: "New",
    hue: 32,
    shape: "vase",
  },
  {
    handle: "oak-desk-tray",
    name: "Oak Desk Tray",
    category: "Desk",
    price: 29,
    description: "Keep keys, glasses and everyday tools in one considered place.",
    details: ["Solid European oak", "Natural oil finish", "28 × 18 cm"],
    variants: ["Natural oak", "Smoked oak"],
    stock: 24,
    rating: 4.7,
    reviews: 203,
    hue: 38,
    shape: "tray",
  },
  {
    handle: "cotton-rope-basket",
    name: "Cotton Rope Basket",
    category: "Storage",
    price: 34,
    compareAtPrice: 42,
    description: "A soft structured basket for blankets, toys and laundry.",
    details: ["Braided cotton rope", "Reinforced handles", "38 cm diameter"],
    variants: ["Cream", "Terracotta", "Forest"],
    stock: 14,
    rating: 4.8,
    reviews: 167,
    badge: "Bestseller",
    hue: 18,
    shape: "basket",
  },
  {
    handle: "beech-serving-board",
    name: "Beech Serving Board",
    category: "Kitchen",
    price: 42,
    description: "A generous board for bread, cheese and slow weekend breakfasts.",
    details: ["FSC-certified beech", "Food-safe oil finish", "45 × 22 cm"],
    variants: ["Natural", "Walnut stain"],
    stock: 11,
    rating: 4.9,
    reviews: 98,
    hue: 30,
    shape: "board",
  },
  {
    handle: "ceramic-utensil-holder",
    name: "Ceramic Utensil Holder",
    category: "Kitchen",
    price: 26,
    description: "A weighted ceramic holder that keeps cooking tools within reach.",
    details: ["Glazed stoneware", "Weighted base", "16 cm high"],
    variants: ["White", "Sage", "Ink"],
    stock: 31,
    rating: 4.6,
    reviews: 74,
    hue: 140,
    shape: "vase",
  },
  {
    handle: "paper-desk-lamp-shade",
    name: "Paper Desk Lamp Shade",
    category: "Desk",
    price: 46,
    description: "A sculptural paper shade that softens light for reading and work.",
    details: ["Recycled paper pulp", "Shade only, bulb not included", "30 cm diameter"],
    variants: ["Warm white", "Blush"],
    stock: 6,
    rating: 4.7,
    reviews: 41,
    badge: "Low stock",
    hue: 45,
    shape: "lamp",
  },
  {
    handle: "stackable-pantry-jars",
    name: "Stackable Pantry Jars, Set of 3",
    category: "Kitchen",
    price: 39,
    compareAtPrice: 48,
    description: "Clear stackable jars with bamboo lids for a calmer pantry.",
    details: ["Borosilicate glass", "Bamboo lids with silicone seal", "0.6 L, 1 L and 1.4 L"],
    variants: ["Clear", "Amber"],
    stock: 27,
    rating: 4.8,
    reviews: 311,
    badge: "Bestseller",
    hue: 160,
    shape: "box",
  },
];

export function getProduct(handle: string) {
  return products.find((product) => product.handle === handle);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(price);
}
