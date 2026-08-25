export const salesTrend = [
  { month: "Feb", revenue: 42800, expenses: 31200, profit: 11600 },
  { month: "Mar", revenue: 47300, expenses: 33400, profit: 13900 },
  { month: "Apr", revenue: 44100, expenses: 32800, profit: 11300 },
  { month: "May", revenue: 51600, expenses: 35100, profit: 16500 },
  { month: "Jun", revenue: 49200, expenses: 36800, profit: 12400 },
  { month: "Jul", revenue: 56400, expenses: 39200, profit: 17200 },
  { month: "Aug", revenue: 61800, expenses: 42100, profit: 19700 },
];

export const topProducts = [
  { name: "Running Shoes", sales: 18400, units: 184, trend: 12.4 },
  { name: "Women's Lawn Suits", sales: 15200, units: 380, trend: 8.7 },
  { name: "Classic T-Shirts", sales: 12100, units: 605, trend: 5.2 },
  { name: "Denim Jackets", sales: 9800, units: 98, trend: -3.1 },
  { name: "Sports Caps", sales: 7300, units: 365, trend: 15.8 },
];

export const inventoryItems = [
  { product: "Running Shoes", category: "Footwear", stock: 12, velocity: 18, reorder: 30, status: "critical", recommended: 60 },
  { product: "Women's Lawn Suits", category: "Apparel", stock: 48, velocity: 22, reorder: 50, status: "warning", recommended: 80 },
  { product: "Classic T-Shirts", category: "Apparel", stock: 214, velocity: 35, reorder: 100, status: "healthy", recommended: 0 },
  { product: "Denim Jackets", category: "Outerwear", stock: 67, velocity: 8, reorder: 30, status: "healthy", recommended: 0 },
  { product: "Sports Caps", category: "Accessories", stock: 28, velocity: 24, reorder: 40, status: "warning", recommended: 50 },
  { product: "Cotton Socks (3pk)", category: "Accessories", stock: 320, velocity: 40, reorder: 150, status: "healthy", recommended: 0 },
  { product: "Yoga Pants", category: "Activewear", stock: 8, velocity: 12, reorder: 25, status: "critical", recommended: 40 },
  { product: "Polo Shirts", category: "Apparel", stock: 95, velocity: 18, reorder: 60, status: "healthy", recommended: 0 },
];

export const customers = [
  { name: "Amna Siddiqui", email: "amna@example.com", orders: 28, value: 42300, segment: "vip", lastOrder: "Aug 22" },
  { name: "Bilal Ahmed", email: "bilal@example.com", orders: 19, value: 28700, segment: "vip", lastOrder: "Aug 24" },
  { name: "Sara Khan", email: "sara@example.com", orders: 11, value: 14200, segment: "regular", lastOrder: "Aug 18" },
  { name: "Usman Farooq", email: "usman@example.com", orders: 7, value: 8900, segment: "regular", lastOrder: "Aug 20" },
  { name: "Nadia Malik", email: "nadia@example.com", orders: 2, value: 3100, segment: "new", lastOrder: "Aug 23" },
  { name: "Hamid Raza", email: "hamid@example.com", orders: 14, value: 17600, segment: "regular", lastOrder: "Jul 30" },
  { name: "Zara Hussain", email: "zara@example.com", orders: 1, value: 1400, segment: "at-risk", lastOrder: "Jun 15" },
  { name: "Fahad Iqbal", email: "fahad@example.com", orders: 3, value: 4200, segment: "at-risk", lastOrder: "Jun 28" },
];

export const salesByCategory = [
  { name: "Apparel", value: 38 },
  { name: "Footwear", value: 28 },
  { name: "Accessories", value: 18 },
  { name: "Activewear", value: 10 },
  { name: "Outerwear", value: 6 },
];

export const expenseBreakdown = [
  { name: "Cost of Goods", value: 42100 },
  { name: "Marketing", value: 8400 },
  { name: "Operations", value: 5200 },
  { name: "Staff", value: 6800 },
  { name: "Logistics", value: 3100 },
];

export const paymentMethods = [
  { method: "Bank Transfer", share: 42, amount: 25956 },
  { method: "Credit Card", share: 31, amount: 19158 },
  { method: "Cash on Delivery", share: 18, amount: 11124 },
  { method: "JazzCash / EasyPaisa", share: 9, amount: 5562 },
];
