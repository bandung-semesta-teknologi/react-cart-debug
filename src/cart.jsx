import React, { useEffect, useState } from "react";
import { calculateTotal } from "./pricing";

const initialItems = [
  { id: 1, name: "Item A", price: 100000, qty: 1 },
  { id: 2, name: "Item B", price: 50000, qty: 1 },
];

export default function Cart() {
  const [items, setItems] = useState(initialItems);
  const [discount, setDiscount] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(calculateTotal(items, discount));
  }, [items, discount, total]);

  function increaseQty(id) {
    const item = items.find((i) => i.id === id);
    item.qty += 1;
    setItems(items);
  }

  function decreaseQty(id) {
    const item = items.find((i) => i.id === id);
    item.qty -= 1;
    setItems(items);
  }

  return (
    <div>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} – {item.qty}
            <button onClick={() => increaseQty(item.id)}>+</button>
            <button onClick={() => decreaseQty(item.id)}>-</button>
          </li>
        ))}
      </ul>

      <div>
        <label>Discount:</label>
        <input value={discount} onChange={(e) => setDiscount(e.target.value)} />
      </div>

      <h3>Total: {total}</h3>
    </div>
  );
}
