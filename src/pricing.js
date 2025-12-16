export function calculateTotal(items, discount) {
  let total = 0;

  items.forEach((item) => {
    total += item.price * item.qty;
  });

  if (discount) {
    total = total - total * discount;
  }

  return total;
}
