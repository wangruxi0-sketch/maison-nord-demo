import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductPurchase } from "@/components/ProductPurchase";
import { ProductVisual } from "@/components/ProductVisual";
import { formatPrice, getProduct, products } from "@/lib/products";

type Params = Promise<{ handle: string }>;

export function generateStaticParams() {
  return products.map((product) => ({ handle: product.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  const related = products
    .filter((item) => item.category === product.category && item.handle !== product.handle)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <section className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> /{" "}
        <Link href={`/products?category=${product.category}`}>{product.category}</Link>{" "}
        / <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-detail">
        <ProductVisual product={product} large />
        <div>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="rating">
            ★ {product.rating} · {product.reviews} reviews
          </p>
          <p className="price-row">
            <strong>{formatPrice(product.price)}</strong>
            {product.compareAtPrice && <s>{formatPrice(product.compareAtPrice)}</s>}
          </p>
          <p className="stock">
            {product.stock > 0 ? `In stock (${product.stock} demo units)` : "Out of stock"}
          </p>
          <p className="lead">{product.description}</p>

          <ProductPurchase product={product} />

          <h2>Details</h2>
          <ul className="detail-list">
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          <div className="trust-row">
            <div>
              <strong>EU delivery</strong>
              <br />
              Free over €75
            </div>
            <div>
              <strong>30-day returns</strong>
              <br />
              Demo policy shown
            </div>
            <div>
              <strong>VAT included</strong>
              <br />
              No surprise fees
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Keep browsing</p>
              <h2 id="related-heading">Related products</h2>
            </div>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.handle} product={item} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
