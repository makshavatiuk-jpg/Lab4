import { createOrder, deleteOrder, listOrders, updateOrderStatus } from './ordersApi';

beforeEach(() => {
  localStorage.clear();
});

test('orders are stored, updated and removed', async () => {
  const order = await createOrder({
    name: 'Олена',
    email: 'olena@example.com',
    books: [{ id: 1, title: 'Кобзар', author: 'Тарас Шевченко' }],
  });

  expect(order.status).toBe('Нове');
  expect(order.createdAt).toBeTruthy();

  let orders = await listOrders();
  expect(orders).toHaveLength(1);
  expect(orders[0].name).toBe('Олена');
  expect(orders[0].books[0].title).toBe('Кобзар');

  await updateOrderStatus(order.id, 'Виконане');
  orders = await listOrders();
  expect(orders[0].status).toBe('Виконане');

  await deleteOrder(order.id);
  expect(await listOrders()).toHaveLength(0);
});
