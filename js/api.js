const API_URL = "https://6a17e2161878294b597bfe9a.mockapi.io";

async function getProducts() {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
}

async function addProduct(product) {
  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(product)
  });
  return res.json();
}

async function getOrders() {
  const res = await fetch(`${API_URL}/orders`);
  return res.json();
}

async function addOrder(order) {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(order)
  });
  return res.json();
}

async function updateOrderStatus(id, status) {
  const res = await fetch(`${API_URL}/orders/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({status})
  });
  return res.json();
}
