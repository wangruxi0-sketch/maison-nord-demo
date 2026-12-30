"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function Header() {
  const { count, openDrawer } = useCart();

  return (
    <header className="site-header">
      <div className="announcement">
        Demo store · Free EU shipping over €75 · 30-day returns · Prices include VAT
      </div>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Maison Nord home">
          Maison Nord
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/products">Shop all</Link>
          <Link href="/products?category=Storage">Storage</Link>
          <Link href="/products?category=Desk">Desk</Link>
          <Link href="/products?category=Kitchen">Kitchen</Link>
          <Link href="/#journal">Journal</Link>
        </nav>
        <div className="header-actions">
          <form className="search-form" action="/search" method="get" role="search">
            <label className="sr-only" htmlFor="site-search">
              Search products
            </label>
            <input id="site-search" name="q" type="search" placeholder="Search" />
            <button type="submit" aria-label="Search">
              Search
            </button>
          </form>
          <button
            type="button"
            className="cart-link"
            aria-label={`Open cart, ${count} items`}
            aria-haspopup="dialog"
            onClick={openDrawer}
          >
            Cart{" "}
            <span className="cart-count" aria-live="polite">
              {count}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
