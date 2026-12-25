import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { QuickAddButton } from "@/components/QuickAddButton";
import { categories, formatPrice, getProduct, products } from "@/lib/products";

// v2 纯白改版：以高端极简版（版式 1）为骨架，
// 畅销区借促销版（版式 2）的评分 + 快速加购，
// 页面下半部分借内容版（版式 3）的 Journal + 评价。
// 全站纯白底、黑字、灰线，不再用奶油米色和深绿面板。

const categoryCopy: Record<string, { copy: string; handle: string }> = {
  Storage: {
    copy: "Boxes and baskets that make shelves feel settled.",
    handle: "linen-storage-box",
  },
  Desk: {
    copy: "Small objects for focused work and slower mornings.",
    handle: "oak-desk-tray",
  },
  Kitchen: {
    copy: "Useful pieces for cooking, serving and storing well.",
    handle: "beech-serving-board",
  },
};

const journalPosts = [
  {
    tag: "Storage",
    title: "How to store linen well",
    copy: "Fold, label and breathe — a gentle system for keeping linen fresh in every season.",
    handle: "linen-storage-box",
    href: "/products?category=Storage",
  },
  {
    tag: "Workspace",
    title: "A calmer desk in five small steps",
    copy: "Tidy surfaces, clear mind. The small storage habits that make a workspace feel ordered.",
    handle: "oak-desk-tray",
    href: "/products?category=Desk",
  },
  {
    tag: "Kitchen",
    title: "Small kitchen, big calm",
    copy: "Clever boards, trays and jars to make a compact kitchen feel open and ordered.",
    handle: "stackable-pantry-jars",
    href: "/products?category=Kitchen",
  },
];

const reviews = [
  {
    quote:
      "Beautiful quality, even nicer in person. The storage boxes made our hallway feel calm in one afternoon.",
    author: "Sofie L. — Amsterdam",
    product: "Linen Storage Box",
  },
  {
    quote:
      "Simple, honest materials and no fuss. The desk tray is the first thing I reach for every morning.",
    author: "Jonas F. — Berlin",
    product: "Oak Desk Tray",
  },
  {
    quote:
      "I come back for the journal as much as the shop. Small ideas, lovely things, nothing shouting at me.",
    author: "Claire D. — Lyon",
    product: "Stoneware Vase",
  },
];

export default function HomePage() {
  const featured = getProduct("linen-storage-box") ?? products[0];
  const heroSide = [
    getProduct("stoneware-vase") ?? products[1],
    getProduct("beech-serving-board") ?? products[4],
  ];
  const featuredProducts = products.slice(0, 4);
  const bestsellers = products.filter((product) => product.badge === "Bestseller");
  const storyProduct = getProduct("cotton-rope-basket") ?? products[3];

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">European home goods · Demo store</p>
          <h1>Small objects, calmer rooms.</h1>
          <p className="lead">
            Thoughtfully made storage, desk and kitchen pieces for quieter, more
            considered everyday living. A practice storefront for learning how an
            independent European shop is built.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/products">
              Shop the collection
            </Link>
            <Link className="hero-link" href="/products?category=Storage">
              Explore storage
            </Link>
          </div>
          <ul className="hero-trust">
            <li>Free EU shipping over €75</li>
            <li>30-day returns</li>
            <li>Prices include VAT</li>
          </ul>
        </div>
        <div className="hero-visual">
          <div className="hero-collage" aria-hidden="true">
            <div className="hero-collage-main">
              <ProductVisual product={featured} large />
            </div>
            {heroSide.map((product) => (
              <ProductVisual key={product.handle} product={product} />
            ))}
          </div>
          <div className="hero-tag">
            <div>
              <p>
                <Link href={`/products/${featured.handle}`}>{featured.name}</Link>
              </p>
              <p className="hero-tag-meta">
                {featured.variants[0]} · {formatPrice(featured.price)} · In stock
              </p>
            </div>
            <QuickAddButton product={featured} compact />
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Delivery, returns and pricing">
        <div className="trust-strip-inner">
          <div className="trust-strip-item">
            <strong>Free EU shipping</strong>
            <span>On orders over €75</span>
          </div>
          <div className="trust-strip-item">
            <strong>30-day returns</strong>
            <span>Shown before you buy</span>
          </div>
          <div className="trust-strip-item">
            <strong>Prices include VAT</strong>
            <span>No surprise fees at checkout</span>
          </div>
          <div className="trust-strip-item">
            <strong>Demo checkout</strong>
            <span>No real payment is taken</span>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured products</p>
            <h2 id="featured-heading">Considered essentials</h2>
          </div>
          <Link href="/products">View all products</Link>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="categories-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Browse by room</p>
            <h2 id="categories-heading">Start with a category</h2>
          </div>
          <p>Categories come from the demo catalogue and drive the shop filters.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => {
            const info = categoryCopy[category];
            const visual = getProduct(info.handle) ?? products[0];
            return (
              <Link
                className="category-card"
                href={`/products?category=${category}`}
                key={category}
              >
                <ProductVisual product={visual} />
                <div className="category-card-body">
                  <span>{category}</span>
                  <h3>{category} essentials</h3>
                  <p>{info.copy}</p>
                  <span className="category-cta">Shop {category} →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="story-heading">
        <div className="story">
          <ProductVisual product={storyProduct} large />
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 id="story-heading">Made for everyday rhythm.</h2>
            <p>
              Natural materials, honest construction and nothing you do not need.
              Every piece in this demo catalogue is chosen the way a real
              independent store would choose it: useful first, beautiful because
              it is useful.
            </p>
            <p>
              This storefront is a learning project — the products, prices and
              reviews are demo content, and checkout never takes real payment.
            </p>
            <div className="hero-actions">
              <Link className="button button-secondary" href="/#journal">
                Read the journal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="bestsellers-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Customer favourites</p>
            <h2 id="bestsellers-heading">Bestsellers</h2>
          </div>
          <Link href="/products">View all products</Link>
        </div>
        <div className="product-grid product-grid-3">
          {bestsellers.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </section>

      <section className="section" id="journal" aria-labelledby="journal-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The journal</p>
            <h2 id="journal-heading">Stories for a more ordered home</h2>
          </div>
          <p>Demo articles for layout practice — each one leads into its category.</p>
        </div>
        <div className="journal-grid">
          {journalPosts.map((post) => {
            const visual = getProduct(post.handle) ?? products[0];
            return (
              <Link className="journal-card" href={post.href} key={post.title}>
                <ProductVisual product={visual} />
                <div className="journal-card-body">
                  <span>{post.tag}</span>
                  <h3>{post.title}</h3>
                  <p>{post.copy}</p>
                  <span className="journal-cta">Read the story →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="reviews-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Kind words</p>
            <h2 id="reviews-heading">Loved in homes like yours</h2>
          </div>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <figure className="review-card" key={review.author}>
              <span className="stars" aria-label="Rated 5 out of 5">
                ★★★★★
              </span>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                {review.author} · Verified buyer (demo)
                <br />
                {review.product}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="demo-note">
          Reviews are demo content for layout practice, not real customer feedback.
        </p>
      </section>

      <section className="section">
        <div className="newsletter">
          <div>
            <p className="eyebrow">Learning notes</p>
            <h2>Follow the build</h2>
            <p>
              Calm ideas, once a month. This form is a demo — it does not send or
              store your email.
            </p>
          </div>
          <form action="/" method="get">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              placeholder="you@example.eu"
            />
            <button className="button button-primary" type="submit">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
