"use client";

import Link from "next/link";
import { formatPrice, getProduct } from "@/lib/products";
import { useCart } from "./CartProvider";
import { MoneyFlow } from "./MoneyFlow";
import { ProductVisual } from "./ProductVisual";

export function CartView() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 6.95;

  if (items.length === 0) {
    return (
      <section className="empty-state">
        <h1>Your cart is empty</h1>
        <p>Add a demo product and come back here to practise quantities and totals.</p>
        <Link className="button button-primary" href="/products">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <div className="cart-layout">
      <section aria-label="Cart items">
        <h1>Cart</h1>
        <ul className="cart-list">
          {items.map((item) => {
            const product = getProduct(item.handle);
            if (!product) return null;
            return (
              <li className="cart-item" key={`${item.handle}-${item.variant}`}>
                <ProductVisual product={product} />
                <div>
                  <Link href={`/products/${product.handle}`}>{product.name}</Link>
                  <p>{item.variant}</p>
                  <p>{formatPrice(product.price)} each</p>
                  <div className="quantity-controls">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name}`}
                      onClick={() =>
                        updateQuantity(item.handle, item.variant, item.quantity - 1)
                      }
                    >
                      −
                    </button>
                    <span aria-label="Quantity">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name}`}
                      onClick={() =>
                        updateQuantity(item.handle, item.variant, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => removeItem(item.handle, item.variant)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <strong>
                  <MoneyFlow value={product.price * item.quantity} />
                </strong>
              </li>
            );
          })}
        </ul>
      </section>

      <aside className="summary-card" aria-label="Order summary">
        <h2>Summary</h2>
        <dl>
          <div>
            <dt>Subtotal</dt>
            <dd>
              <MoneyFlow value={subtotal} />
            </dd>
          </div>
          <div>
            <dt>EU shipping</dt>
            <dd>{shipping === 0 ? "Free" : <MoneyFlow value={shipping} />}</dd>
          </div>
          <div className="summary-total">
            <dt>Total</dt>
            <dd>
              <MoneyFlow value={subtotal + shipping} />
            </dd>
          </div>
        </dl>
        <p>VAT included. Demo checkout only, no real payment is taken.</p>
        <Link className="button button-primary button-block" href="/checkout">
          Go to checkout
        </Link>
        <Link className="button button-secondary button-block" href="/products">
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
