// Esports Arena catalog (price per unit)
const products = [
  { id: 201, name: "Pro Mouse (wired)",   category: "gear",    price: 39.99 },
  { id: 202, name: "Team Jersey",         category: "apparel", price: 49.5  },
  { id: 203, name: "Energy Drink 6-pack", category: "snacks",  price: 12.0  },
  { id: 204, name: "Arena Day Pass",      category: "access",  price: 15.0  },
  { id: 205, name: "Switchable Keycaps",  category: "gear",    price: 19.0  }
];

// Example cart (product & quantity)
const cart = [
  { productId: 202, qty: 1 },
  { productId: 203, qty: 2 },
  { productId: 204, qty: 1 },
  { productId: 205, qty: 1 }
];

// Try: "regular", "student", "member", or "vip"
const customerType = "member";
// ===== Task 1 =====
function getCategoryDiscount(category) {
  const discounts = {
    gear: 0.10,
    apparel: 0.15,
    snacks: 0.08,
    access: 0.05
  };
  return discounts[category] || 0;
}

// ===== Task 2 =====
function priceAfterCategoryDiscount(product) {
  const rate = getCategoryDiscount(product.category);
  return roundToCents(product.price * (1 - rate));
}

// ===== Task 3 =====
function findProductById(id) {
  return products.find(p => p.id === id) || null;
}

// ===== Task 4 =====
function lineItemTotal(cartItem) {
  const product = findProductById(cartItem.productId);
  if (!product || cartItem.qty <= 0) return 0;

  const unitPrice = priceAfterCategoryDiscount(product);
  return roundToCents(unitPrice * cartItem.qty);
}

// ===== Task 5 =====
function orderSubtotal(cart) {
  return roundToCents(
    cart.reduce((sum, item) => sum + lineItemTotal(item), 0)
  );
}

// ===== Task 6 =====
function customerAdjustmentRate(customerType) {
  const rates = {
    student: 0.03,
    member: 0.05,
    vip: 0.10
  };
  return rates[customerType] || 0;
}

// ===== Task 7 =====
function orderTotal(cart, customerType) {
  const sub = orderSubtotal(cart);
  const rate = customerAdjustmentRate(customerType);
  return roundToCents(sub * (1 - rate));
}

// ===== Task 8 =====
function formatCurrency(amount) {
  return "$" + amount.toFixed(2);
}

// ===== Task 9 =====
function printReceipt(cart, customerType) {
  for (const item of cart) {
    const product = findProductById(item.productId);
    if (!product || item.qty <= 0) continue;

    const unitPrice = priceAfterCategoryDiscount(product);
    const total = lineItemTotal(item);

    console.log(`${product.name} x${item.qty} @ ${formatCurrency(unitPrice)} = ${formatCurrency(total)}`);
  }

  const subtotal = orderSubtotal(cart);
  const adjustmentRate = customerAdjustmentRate(customerType);
  const finalTotal = orderTotal(cart, customerType);

  console.log(`Subtotal: ${formatCurrency(subtotal)}`);
  console.log(`Customer Adjustment (${customerType}): ${Math.round(adjustmentRate * 100)}%`);
  console.log(`Final Total: ${formatCurrency(finalTotal)}`);
}

// ===== Required Call =====
printReceipt(cart, customerType);