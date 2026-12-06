export const PRODUCTS = [
  {
    id: 1,
    name: "Laptop",
    price: 650,
    category: "Computers",
    badge: "Best Seller",
    badgeColor: "amber",
    specs: "16GB RAM • 512GB SSD",
    description:
      "14-inch ultra-light performance laptop with 16GB RAM, 512GB NVMe SSD, and full-day battery life.",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Mouse",
    price: 15,
    category: "Accessories",
    badge: "Everyday Essential",
    badgeColor: "sky",
    specs: "2400 DPI • Ergonomic",
    description:
      "Ergonomic wireless optical mouse with precision tracking, silent clicks, and contoured grip.",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Keyboard",
    price: 25,
    category: "Accessories",
    badge: "Popular",
    badgeColor: "violet",
    specs: "Tactile Keys • Compact",
    description:
      "Responsive compact keyboard designed for fast typing, clean desk setup, and everyday durability.",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Monitor",
    price: 120,
    category: "Displays",
    badge: "Sharp View",
    badgeColor: "emerald",
    specs: "24-inch FHD • IPS",
    description:
      "Crisp 24-inch Full HD IPS monitor with slim bezels, wide viewing angles, and eye-care mode.",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80",
  },
];

export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80";

export const SHIPPING_METHODS = [
  { id: "free", label: "Free Shipping", duration: "7-20 Days", cost: 0 },
  { id: "express", label: "Express Shipping", duration: "1-3 Days", cost: 9 },
];
