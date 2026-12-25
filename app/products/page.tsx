import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop all",
  description: "Browse demo storage, desk and kitchen products in EUR.",
};

type SearchParams = Promise<{
  q?: string;
  category?: string;
  sort?: string;
}>;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const category = params.category ?? "";
  const sort = params.sort ?? "featured";

  const filtered = products
    .filter((product) => !category || product.category === category)
    .filter(
      (product) =>
        !query ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(query),
    )
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return b.reviews - a.reviews;
    });

  return (
    <section className="page-shell">
      <p className="eyebrow">Demo catalogue</p>
      <h1>{category ? `${category} essentials` : "Shop all"}</h1>
      <p className="lead">
        Search, filter and sort are handled through the URL, so results can be
        shared and read by search engines and shopping agents.
      </p>

      <form className="filter-bar" action="/products" method="get" role="search">
        <label>
          Search
          <input name="q" type="search" defaultValue={params.q ?? ""} />
        </label>
        <label>
          Category
          <select name="category" defaultValue={category}>
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sort
          <select name="sort" defaultValue={sort}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
            <option value="rating">Highest rated</option>
          </select>
        </label>
        <button className="button button-primary" type="submit">
          Apply filters
        </button>
        <Link className="button button-secondary" href="/products">
          Clear
        </Link>
      </form>

      <p className="results-count" role="status">
        {filtered.length} {filtered.length === 1 ? "product" : "products"} found
      </p>

      {filtered.length > 0 ? (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No products match that search</h2>
          <p>Try a shorter word, or clear the filters to see the full demo catalogue.</p>
          <Link className="button button-primary" href="/products">
            Clear filters
          </Link>
        </div>
      )}
    </section>
  );
}
