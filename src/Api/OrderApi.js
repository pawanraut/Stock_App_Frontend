import { API_BASE } from "./Index";

export const getAccessToken = async (request_token) => {
  const res = await fetch(`${API_BASE}/orders/kite/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ request_token }),
  });
  return await res.json();
};

export const buyOrder = async (tradingsymbol, quantity, price) => {
  const res = await fetch(`${API_BASE}/orders/buy`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tradingsymbol, quantity, price }),
  });
  return await res.json();
};

export const sellOrder = async (tradingsymbol, quantity, price) => {
  const res = await fetch(`${API_BASE}/orders/sell`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tradingsymbol, quantity, price }),
  });
  return await res.json();
};

export const modifyOrder = async (order_id, quantity, price) => {
  const res = await fetch(`${API_BASE}/orders/modify/${order_id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity, price }),
  });
  return await res.json();
};

export const getOrders = async () => {
  const res = await fetch(`${API_BASE}/orders/orders`);
  return await res.json();
};
