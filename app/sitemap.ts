import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "http://localhost:8000";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/products`, changeFrequency: "weekly", priority: 0.9 },
    ...products.map((product) => ({
      url: `${base}/products/${product.handle}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
