const STORAGE_KEY = 'slovo-orders';

function readOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOrders(orders) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Замовлення залишаються в пам'яті, якщо сховище недоступне.
  }
}

/** Асинхронний список заявок (спочатку найновіші). */
export async function listOrders() {
  return [...readOrders()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function createOrder(order) {
  const orders = readOrders();
  const saved = {
    ...order,
    id: Date.now(),
    createdAt: new Date().toISOString(),
    status: 'Нове',
  };

  writeOrders([saved, ...orders]);
  return saved;
}

export async function updateOrderStatus(id, status) {
  const numericId = Number(id);
  const orders = readOrders().map((order) =>
    order.id === numericId ? { ...order, status } : order,
  );

  writeOrders(orders);
  return orders.find((order) => order.id === numericId);
}

export async function deleteOrder(id) {
  writeOrders(readOrders().filter((order) => order.id !== Number(id)));
}
