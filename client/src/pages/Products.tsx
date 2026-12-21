import { useRef, useEffect } from "react";
import { ArrowUpRight, ChevronDown, Heart, Search, X } from "lucide-react";
import { Link, useSearchParams } from "wouter";
import { categories, catalogue } from "@/lib/shop";
import { newArrivals } from "@/lib/products";
import { useFavourites } from "@/contexts/FavouritesContext";
import ProductGrid from "@/components/ProductGrid";

function minimumPrice(price: string) {
  const amounts = price.match(/₹[\d,]+/g);
  return amounts
    ? Math.min(...amounts.map(sum => Number(sum.slice(1).replaceAll(",", ""))))
    : null;
}

export default function Products() {
  const [params, setParams] = useSearchParams();
  const favourites = useFavourites();
  const query = params.get("q") || "";
  const category = params.get("category") || "";
  const saved = params.has("saved");
  const isNew = params.get("collection") === "new";
  const collection = isNew ? newArrivals : catalogue;
  const availableCategories = isNew
    ? categories.filter(c => collection.some(p => p.category === c))
    : categories;
  const sort = params.get("sort") || "";
  const focusSearch = params.has("search");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (focusSearch) input.current?.focus();
  }, [focusSearch]);
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    next.delete("search");
    if (key === "collection") next.delete("category");
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: key !== "collection" });
  }
  const items = collection.filter(
    p =>
      (!saved || favourites.ids.includes(p.id)) &&
      (!category || category === p.category) &&
      [p.title, p.description, p.category].some(value =>
        value.toLowerCase().includes(query.trim().toLowerCase())
      )
  );
  if (sort)
    items.sort((a, b) => {
      const x = minimumPrice(a.price),
        y = minimumPrice(b.price);
      if (x === null || y === null)
        return Number(x === null) - Number(y === null);
      return sort === "low" ? x - y : y - x;
    });
  return (
    <main className="wrap catalogue">
      <div className="section-title">
        <div className="catalog-heading">
          <h1>{saved ? "Favourites" : isNew ? "New arrivals" : "Shop all"}</h1>
          <span aria-live="polite" aria-atomic="true">
            ({items.length}
            <span className="sr-only">
              {" "}
              {items.length === 1 ? "product" : "products"}
            </span>
            )
          </span>
        </div>
        {isNew ? (
          <Link className="view-catalog" href="/products">
            Shop all <ArrowUpRight size={16} aria-hidden />
          </Link>
        ) : (
          <button
            aria-pressed={saved}
            className="favourite-filter"
            onClick={() => update("saved", saved ? "" : "1")}
          >
            <Heart size={17} fill={saved ? "currentColor" : "none"} />
            {saved ? "Show all" : "Favourites"}
          </button>
        )}
      </div>
      <div className="filters">
        <div className="search-box">
          <Search size={20} />
          <input
            id="product-search"
            type="search"
            ref={input}
            value={query}
            onChange={e => update("q", e.target.value)}
            aria-label="Search products"
            placeholder={isNew ? "Search new arrivals" : "Search products"}
          />
          {query && (
            <button
              className="icon"
              aria-label="Clear search"
              onClick={() => {
                update("q", "");
                input.current?.focus();
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
        <label className="filter-select">
          <select
            aria-label="Category"
            value={category}
            onChange={e =>
              update(
                e.target.value === "new" ? "collection" : "category",
                e.target.value
              )
            }
          >
            <option value="">All categories</option>
            {!isNew && !saved && <option value="new">New arrivals</option>}
            {availableCategories.map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <ChevronDown aria-hidden size={16} />
        </label>
        <label className="filter-select sort">
          <select
            aria-label="Sort products"
            value={sort}
            onChange={e => update("sort", e.target.value)}
          >
            <option value="">Featured</option>
            <option value="low">Lowest price</option>
            <option value="high">Highest price</option>
          </select>
          <ChevronDown aria-hidden size={16} />
        </label>
      </div>
      {items.length ? (
        <ProductGrid items={items} />
      ) : (
        <section className="empty">
          <h2>
            {saved && !favourites.ids.length
              ? "No favourites yet"
              : "No matching products"}
          </h2>
          <p>
            {saved && !favourites.ids.length
              ? "Tap the heart on a product to save it on this device."
              : "Try another search or category."}
          </p>
          <Link href="/products" className="primary">
            Browse all products
          </Link>
        </section>
      )}
    </main>
  );
}
