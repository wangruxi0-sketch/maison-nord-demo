import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="brand">Maison Nord</p>
          <p>
            Calm objects for European homes. This is a learning demo, not a live
            shop — no real orders, payments or deliveries.
          </p>
        </div>
        <nav aria-label="Shop">
          <h3>Shop</h3>
          <Link href="/products">Shop all</Link>
          <Link href="/products?category=Storage">Storage</Link>
          <Link href="/products?category=Desk">Desk</Link>
          <Link href="/products?category=Kitchen">Kitchen</Link>
        </nav>
        <nav aria-label="Help">
          <h3>Help</h3>
          <Link href="/cart">Cart</Link>
          <Link href="/checkout">Checkout</Link>
          <Link href="/#journal">Journal</Link>
        </nav>
        <div>
          <h3>Delivery &amp; returns</h3>
          <p>Free EU shipping over €75</p>
          <p>30-day returns</p>
          <p>Prices include VAT</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© Maison Nord demo store — built for learning</p>
          <p>Demo only · No real payment is taken</p>
        </div>
      </div>
    </footer>
  );
}
