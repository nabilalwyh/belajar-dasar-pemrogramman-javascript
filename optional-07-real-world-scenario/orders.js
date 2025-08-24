// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

// TODO: buatlah variabel yang menampung data orders
let orders = [];

// TODO: selesaikan fungsi addOrder
/**
 * Menambahkan pesanan baru
 * @param {string} customerName
 * @param {Array<{name: string, price: number}>} items
 */
function addOrder(customerName, items) {
  const order = {
    id: generateUniqueId(),
    customerName,
    items,
    totalPrice: items.reduce((sum, item) => sum + item.price, 0),
    status: 'Menunggu', // default status
  };
  orders.push(order);
  return order.id; // bisa mengembalikan id baru
}

// TODO: selesaikan fungsi updateOrderStatus
/**
 * Memperbarui status pesanan
 * @param {string} orderId
 * @param {string} status - 'Menunggu', 'Diproses', atau 'Selesai'
 */
function updateOrderStatus(orderId, status) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    const allowedStatuses = ['Menunggu', 'Diproses', 'Selesai'];
    if (allowedStatuses.includes(status)) {
      order.status = status;
    } else {
      console.log(`Status "${status}" tidak valid.`);
    }
  }
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
/**
 * Menghitung total revenue dari semua pesanan yang berstatus "Selesai"
 * @returns {number}
*/
function calculateTotalRevenue() {
  return orders
    .filter(order => order.status === 'Selesai')
    .reduce((sum, order) => sum + order.totalPrice, 0);
}

// TODO: selesaikan fungsi deleteOrder
/**
 * Menghapus pesanan berdasarkan id
 * @param {string} id
 */
function deleteOrder(id) {
  orders = orders.filter(order => order.id !== id);
}

// TODO: buat fungsi tambahan untuk menampilkan orders lengkap (nested object terlihat)
function getOrdersDetailed() {
  return JSON.parse(JSON.stringify(orders));
}

export {
  orders,
  addOrder,
  updateOrderStatus,
  calculateTotalRevenue,
  deleteOrder,
  getOrdersDetailed,
};
