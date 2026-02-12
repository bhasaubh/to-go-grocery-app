import { useMemo } from "react";
import { useApp } from "../context/AppContext";

function ShoppingList() {
  const { shoppingList = [], setShoppingList, pantry = [], setPantry } = useApp();

  const total = useMemo(() => {
    return shoppingList.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
  }, [shoppingList]);

  function setQty(index, nextQty) {
    const qty = Math.max(1, Math.min(99, Number(nextQty) || 1));
    setShoppingList(
      shoppingList.map((item, i) => (i === index ? { ...item, qty } : item))
    );
  }

  function removeItem(index) {
    setShoppingList(shoppingList.filter((_, i) => i !== index));
  }

  function purchaseItem(index) {
    const item = shoppingList[index];
    if (!item) return;

    const purchased = {
      ...item,
      qty: item.qty || 1,
      expiry: new Date(Date.now() + 7 * 86400000).toDateString(),
      purchasedAt: new Date().toISOString(),
    };

    setPantry([...(pantry || []), purchased]);
    setShoppingList(shoppingList.filter((_, i) => i !== index));
  }

  function purchaseAll() {
    if (!shoppingList.length) return;

    const purchasedItems = shoppingList.map((item) => ({
      ...item,
      qty: item.qty || 1,
      expiry: new Date(Date.now() + 7 * 86400000).toDateString(),
      purchasedAt: new Date().toISOString(),
    }));

    setPantry([...(pantry || []), ...purchasedItems]);
    setShoppingList([]);
  }

  return (
    <div className="list">
      <div className="list__header">
        <div>
          <h2 className="list__title">Shopping List</h2>
          <p className="list__subtitle">
            Review items, adjust quantities, and purchase to move them into your pantry.
          </p>
        </div>

        <div className="list__meta">
          <div className="pill">
            Items: <strong>{shoppingList.length}</strong>
          </div>
          <div className="pill">
            Pantry: <strong>{pantry?.length || 0}</strong>
          </div>
        </div>
      </div>

      {shoppingList.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">🛒</div>
          <h3 className="empty__title">Your shopping list is empty</h3>
          <p className="empty__text">
            Search for groceries and add items to start building your list.
          </p>
        </div>
      ) : (
        <div className="list__layout">
          <div className="list__items">
            {shoppingList.map((item, i) => {
              const qty = item.qty || 1;
              const subtotal = item.price * qty;

              return (
                <div key={`${item.name}-${item.store}-${i}`} className="itemCard">
                  <div className="itemCard__top">
                    <div>
                      <div className="itemCard__nameRow">
                        <h4 className="itemCard__name">{item.name}</h4>
                        {item.vegan ? <span className="tag tag--green">Vegan</span> : null}
                        {item.store ? <span className="tag">{item.store}</span> : null}
                      </div>
                      <div className="itemCard__muted">
                        Unit price: <strong>${Number(item.price).toFixed(2)}</strong>
                      </div>
                    </div>

                    <div className="itemCard__right">
                      <div className="itemCard__subtotal">
                        ${subtotal.toFixed(2)}
                      </div>
                      <div className="itemCard__muted">Subtotal</div>
                    </div>
                  </div>

                  <div className="itemCard__bottom">
                    <div className="qty">
                      <button
                        type="button"
                        className="qty__btn"
                        onClick={() => setQty(i, qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <input
                        className="qty__input"
                        value={qty}
                        onChange={(e) => setQty(i, e.target.value)}
                        inputMode="numeric"
                        aria-label="Quantity"
                      />

                      <button
                        type="button"
                        className="qty__btn"
                        onClick={() => setQty(i, qty + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <div className="itemCard__actions">
                      <button
                        type="button"
                        className="btn btn--muted"
                        onClick={() => removeItem(i)}
                      >
                        Remove
                      </button>

                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() => purchaseItem(i)}
                      >
                        Purchase
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="summary">
            <h3 className="summary__title">Order summary</h3>

            <div className="summary__row">
              <span>Items</span>
              <strong>{shoppingList.length}</strong>
            </div>

            <div className="summary__row">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <button
              className="btn btn--primary summary__cta"
              type="button"
              onClick={purchaseAll}
            >
              Purchase all
            </button>

            <p className="summary__hint">
              Purchased items will be added to your pantry with a default 7-day expiry.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShoppingList;
