"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "./CartProvider";

export function ProductPurchase({ product }: { product: Product }) {
  const { addItem, openDrawer } = useCart();
  const [variant, setVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <form
      className="purchase-form"
      action={`/products/${product.handle}`}
      method="post"
      onSubmit={(event) => {
        event.preventDefault();
        addItem(product.handle, variant, quantity);
        openDrawer();
        setAdded(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1800);
      }}
    >
      <fieldset>
        <legend>Colour / finish</legend>
        <div className="variant-list">
          {product.variants.map((option) => (
            <label key={option} className="variant-option">
              <input
                type="radio"
                name="variant"
                value={option}
                checked={variant === option}
                onChange={() => {
                  setVariant(option);
                  setAdded(false);
                }}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="quantity-label">
        Quantity
        <select
          name="quantity"
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      <button
        className="button button-primary"
        type="submit"
        name="add-to-cart"
        value={product.handle}
        disabled={product.stock === 0}
      >
        {added ? "✓ Added" : "Add to cart"}
      </button>
      {added && (
        <p className="success-message" role="status">
          Added to cart. <a href="/cart">View cart</a>
        </p>
      )}
    </form>
  );
}
