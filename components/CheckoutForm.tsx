"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, getProduct } from "@/lib/products";
import { useCart } from "./CartProvider";

const shippingOptions = [
  { id: "standard", label: "Standard EU delivery, 3 to 5 days", price: 6.95 },
  { id: "express", label: "Express EU delivery, 1 to 2 days", price: 12.95 },
];

export function CheckoutForm() {
  const { items, subtotal, clearCart } = useCart();
  const [shippingId, setShippingId] = useState("standard");
  const [placed, setPlaced] = useState(false);
  const shipping =
    subtotal >= 75
      ? 0
      : (shippingOptions.find((option) => option.id === shippingId)?.price ?? 0);

  if (placed) {
    return (
      <section className="empty-state">
        <p className="eyebrow">Demo order complete</p>
        <h1>Thank you</h1>
        <p>
          This was a practice checkout. No payment was taken and no real order was
          created. Later, this step will connect to Medusa and Stripe test mode.
        </p>
        <Link className="button button-primary" href="/products">
          Continue learning
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="empty-state">
        <h1>Checkout needs a product first</h1>
        <p>Your cart is empty, so there is nothing to check out yet.</p>
        <Link className="button button-primary" href="/products">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <div className="checkout-layout">
      <form
        className="checkout-form"
        onSubmit={(event) => {
          event.preventDefault();
          clearCart();
          setPlaced(true);
        }}
      >
        <h1>Checkout</h1>
        <p className="notice">
          Guest checkout demo. Do not enter real payment details here.
        </p>

        <fieldset>
          <legend>Contact</legend>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
        </fieldset>

        <fieldset>
          <legend>Delivery address</legend>
          <label>
            Full name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Street address
            <input name="address" autoComplete="street-address" required />
          </label>
          <div className="form-grid">
            <label>
              City
              <input name="city" autoComplete="address-level2" required />
            </label>
            <label>
              Postal code
              <input name="postalCode" autoComplete="postal-code" required />
            </label>
          </div>
          <label>
            Country
            <select name="country" defaultValue="FR" autoComplete="country">
              <option value="FR">France</option>
              <option value="DE">Germany</option>
              <option value="NL">Netherlands</option>
              <option value="BE">Belgium</option>
              <option value="ES">Spain</option>
              <option value="IT">Italy</option>
            </select>
          </label>
        </fieldset>

        <fieldset>
          <legend>Shipping</legend>
          {shippingOptions.map((option) => (
            <label className="radio-card" key={option.id}>
              <input
                type="radio"
                name="shipping"
                value={option.id}
                checked={shippingId === option.id}
                onChange={() => setShippingId(option.id)}
              />
              <span>{option.label}</span>
              <strong>
                {subtotal >= 75 ? "Free" : formatPrice(option.price)}
              </strong>
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Payment</legend>
          <p>
            Payment is disabled in this learning demo. The next stage connects
            Stripe in test mode through Medusa.
          </p>
        </fieldset>

        <button className="button button-primary button-block" type="submit">
          Place demo order
        </button>
      </form>

      <aside className="summary-card" aria-label="Order summary">
        <h2>Order summary</h2>
        <ul className="summary-items">
          {items.map((item) => {
            const product = getProduct(item.handle);
            if (!product) return null;
            return (
              <li key={`${item.handle}-${item.variant}`}>
                <span>
                  {product.name} · {item.variant} × {item.quantity}
                </span>
                <strong>{formatPrice(product.price * item.quantity)}</strong>
              </li>
            );
          })}
        </ul>
        <dl>
          <div>
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div>
            <dt>Shipping</dt>
            <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
          </div>
          <div className="summary-total">
            <dt>Total</dt>
            <dd>{formatPrice(subtotal + shipping)}</dd>
          </div>
        </dl>
        <p>VAT included in displayed prices. 30-day returns shown for practice.</p>
      </aside>
    </div>
  );
}
