"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "./CartProvider";

// 快速加购：借鉴促销转化版的打法，但保持极简版的黑白样式。
// 演示商品变体同价，快速加购默认加入第一个变体；
// 想选颜色/规格时进商品详情页选。
export function QuickAddButton({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  const { addItem, openDrawer } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const outOfStock = product.stock <= 0;

  return (
    <form
      className={compact ? "quick-add quick-add-compact" : "quick-add"}
      onSubmit={(event) => {
        event.preventDefault();
        if (outOfStock) return;
        addItem(product.handle, product.variants[0], 1);
        openDrawer();
        setAdded(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1800);
      }}
    >
      <button
        type="submit"
        name="quick-add"
        value={product.handle}
        disabled={outOfStock}
        aria-label={
          outOfStock
            ? `${product.name} is out of stock`
            : `Quick add ${product.name} (${product.variants[0]}) to cart`
        }
      >
        {outOfStock ? "Out of stock" : added ? "✓ Added" : compact ? "Add" : "Quick add"}
      </button>
      <span className="sr-only" role="status">
        {added ? `${product.name} added to cart` : ""}
      </span>
    </form>
  );
}
