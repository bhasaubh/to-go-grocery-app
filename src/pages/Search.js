import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";

const PRODUCTS = [
  { name: "Milk", price: 2.99, vegan: false, store: "Walmart", inStock: true },
  { name: "Almond Milk", price: 3.49, vegan: true, store: "Target", inStock: true },
  { name: "Bread", price: 1.99, vegan: true, store: "Costco", inStock: false },
  { name: "Eggs", price: 3.19, vegan: false, store: "Costco", inStock: true },
  { name: "Oats", price: 2.29, vegan: true, store: "Walmart", inStock: true },
];

function Search() {
  const { shoppingList, setShoppingList } = useApp();

  const [query, setQuery] = useState("");
  const [veganOnly, setVeganOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("recommended"); // recommended | priceAsc | priceDesc | nameAsc

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesQuery =
        !normalizedQuery || p.name.toLowerCase().includes(normalizedQuery) || p.store.toLowerCase().includes(normalizedQuery);

      const matchesVegan = !veganOnly || p.vegan;
      const matchesStock = !inStockOnly || p.inStock;

      const matchesPrice =
        !maxPrice.trim() || (!Number.isNaN(Number(maxPrice)) && p.price <= Number(maxPrice));

      return matchesQuery && matchesVegan && matchesStock && matchesPrice;
    });
  }, [normalizedQuery, veganOnly, inStockOnly, maxPrice]);

  const lowestPrice = useMemo(() => {
    if (!filtered.length) return null;
    return Math.min(...filtered.map((p) => p.price));
  }, [filtered]);

  const results = useMemo(() => {
    const list = [...filtered];
    if (sortBy === "priceAsc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "priceDesc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "nameAsc") list.sort((a, b) => a.name.localeCompare(b.name));
    // "recommended": best price first, then inStock, then name
    if (sortBy === "recommended") {
      list.sort((a, b) => {
        if (a.price !== b.price) return a.price - b.price;
        if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
    }
    return list;
  }, [filtered, sortBy]);

  function isInList(item) {
    return shoppingList?.some((x) => x.name === item.name && x.store === item.store);
  }

  function addToList(item) {
    if (isInList(item)) return;
    setShoppingList([...(shoppingList || []), { ...item, qty: 1 }]);
  }

  function clearFilters() {
    setQuery("");
    setVeganOnly(false);
    setInStockOnly(false);
    setMaxPrice("");
    setSortBy("recommended");
  }

  return (
    <div className="search">
      <div className="search__header">
        <div>
          <h2 className="search__title">Search groceries</h2>
          <p className="search__subtitle">
            Compare retailers, filter by preferences, and add items to your shopping list.
          </p>
        </div>

        <div className="search__meta">
          <div className="pill">
            Results: <strong>{results.length}</strong>
          </div>
          <div className="pill">
            Shopping list: <strong>{shoppingList?.length || 0}</strong>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel__row">
          <div className="inputWrap">
            <span className="inputIcon">🔎</span>
            <input
              className="input"
              placeholder="Search by item or store (e.g., milk, Costco)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query ? (
              <button className="ghostBtn" type="button" onClick={() => setQuery("")}>
                Clear
              </button>
            ) : null}
          </div>

          <div className="selectWrap">
            <label className="smallLabel" htmlFor="sortBy">Sort</label>
            <select
              id="sortBy"
              className="select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="priceAsc">Price: Low → High</option>
              <option value="priceDesc">Price: High → Low</option>
              <option value="nameAsc">Name: A → Z</option>
            </select>
          </div>
        </div>

        <div className="panel__row panel__row--wrap">
          <label className={`chip ${veganOnly ? "chip--active" : ""}`}>
            <input
              className="chip__check"
              type="checkbox"
              checked={veganOnly}
              onChange={() => setVeganOnly((v) => !v)}
            />
            🌱 Vegan only
          </label>

          <label className={`chip ${inStockOnly ? "chip--active" : ""}`}>
            <input
              className="chip__check"
              type="checkbox"
              checked={inStockOnly}
              onChange={() => setInStockOnly((v) => !v)}
            />
            ✅ In stock
          </label>

          <div className="priceWrap">
            <span className="smallLabel">Max price</span>
            <div className="priceInput">
              <span className="pricePrefix">$</span>
              <input
                className="input input--sm"
                inputMode="decimal"
                placeholder="e.g., 3.50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          <button className="ghostBtn" type="button" onClick={clearFilters}>
            Reset filters
          </button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">🧺</div>
          <h3 className="empty__title">No matches found</h3>
          <p className="empty__text">Try a different keyword or loosen your filters.</p>
          <button className="btn btn--primary" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="gridCards">
          {results.map((item, i) => {
            const added = isInList(item);
            const best = lowestPrice != null && item.price === lowestPrice;

            return (
              <div key={`${item.name}-${item.store}-${i}`} className="cardPro">
                <div className="cardPro__top">
                  <div>
                    <div className="cardPro__nameRow">
                      <h4 className="cardPro__name">{item.name}</h4>
                      {item.vegan ? <span className="tag tag--green">Vegan</span> : <span className="tag">Non-vegan</span>}
                      {best ? <span className="tag tag--purple">Best price</span> : null}
                      {!item.inStock ? <span className="tag tag--red">Out of stock</span> : null}
                    </div>
                    <div className="cardPro__store">{item.store}</div>
                  </div>

                  <div className="cardPro__price">
                    <div className="priceBig">${item.price.toFixed(2)}</div>
                    <div className="priceSub">Current price</div>
                  </div>
                </div>

                <div className="cardPro__actions">
                  <button
                    className={`btn ${added ? "btn--muted" : "btn--primary"}`}
                    type="button"
                    onClick={() => addToList(item)}
                    disabled={added || !item.inStock}
                    title={!item.inStock ? "Item is out of stock" : added ? "Already added" : "Add to list"}
                  >
                    {added ? "Added" : !item.inStock ? "Unavailable" : "Add to list"}
                  </button>

                  <div className="hint">
                    {best ? "Recommended retailer (lowest price)." : "Compare stores to save more."}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Search;
