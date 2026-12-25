import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { ProductVisual } from "./ProductVisual";
import { QuickAddButton } from "./QuickAddButton";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.handle}`} className="product-card-link">
        <ProductVisual product={product} />
        <div className="product-card-body">
          <div className="product-meta">
            <span>{product.category}</span>
            {product.badge && <span className="badge">{product.badge}</span>}
          </div>
          <h3>{product.name}</h3>
          <p
            className="rating"
            aria-label={`Rated ${product.rating} from ${product.reviews} reviews`}
          >
            <span className="stars" aria-hidden="true">
              ★★★★★
            </span>{" "}
            {product.rating} ({product.reviews})
          </p>
          <p className="price-row">
            <strong>{formatPrice(product.price)}</strong>
            {product.compareAtPrice && <s>{formatPrice(product.compareAtPrice)}</s>}
          </p>
          <p className="stock">{product.stock > 0 ? "In stock" : "Out of stock"}</p>
        </div>
      </Link>
      <QuickAddButton product={product} />
    </article>
  );
}
