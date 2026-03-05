// BRANCHES
export const branches = [
  { id: 'b1', name: 'Eldoret', region: 'Uasin Gishu', manager: 'James Kiprop', staff: 8 },
  { id: 'b2', name: 'Bomet', region: 'Bomet County', manager: 'Sarah Chebet', staff: 5 },
  { id: 'b3', name: 'Siaya', region: 'Siaya County', manager: 'Otieno Odhiambo', staff: 6 },
  { id: 'b4', name: 'Narok', region: 'Narok County', manager: 'Grace Ntoiyian', staff: 4 },
];

export const branchStats: Record<string, { sales: number; profit: number; inventoryValue: number; orders: number; lowStock: number }> = {
  b1: { sales: 487500, profit: 134200, inventoryValue: 1250000, orders: 342, lowStock: 4 },
  b2: { sales: 312000, profit: 87600, inventoryValue: 780000, orders: 198, lowStock: 2 },
  b3: { sales: 265000, profit: 72400, inventoryValue: 620000, orders: 167, lowStock: 5 },
  b4: { sales: 198000, profit: 54800, inventoryValue: 450000, orders: 123, lowStock: 3 },
};

// CATEGORIES
export const categories = ['Vitamins', 'Supplements', 'Herbal', 'Skin Care', 'Organic Food', 'Essential Oils', 'Probiotics', 'Protein'];

// PRODUCTS
export const products = [
  { id: 'p1', sku: 'GW-VIT-001', name: 'Vitamin C 1000mg', category: 'Vitamins', costPrice: 450, sellingPrice: 750, status: 'active', isPackage: false, stock: { b1: 120, b2: 80, b3: 45, b4: 30 }, expiryDate: '2025-06-15' },
  { id: 'p2', sku: 'GW-VIT-002', name: 'Vitamin D3 5000IU', category: 'Vitamins', costPrice: 600, sellingPrice: 950, status: 'active', isPackage: false, stock: { b1: 85, b2: 60, b3: 3, b4: 20 }, expiryDate: '2025-08-20' },
  { id: 'p3', sku: 'GW-SUP-001', name: 'Omega-3 Fish Oil', category: 'Supplements', costPrice: 800, sellingPrice: 1350, status: 'active', isPackage: false, stock: { b1: 200, b2: 140, b3: 90, b4: 65 }, expiryDate: '2025-12-01' },
  { id: 'p4', sku: 'GW-SUP-002', name: 'Magnesium Glycinate', category: 'Supplements', costPrice: 550, sellingPrice: 900, status: 'active', isPackage: false, stock: { b1: 4, b2: 35, b3: 50, b4: 8 }, expiryDate: '2025-09-10' },
  { id: 'p5', sku: 'GW-HRB-001', name: 'Turmeric Curcumin', category: 'Herbal', costPrice: 400, sellingPrice: 700, status: 'active', isPackage: false, stock: { b1: 150, b2: 95, b3: 70, b4: 45 }, expiryDate: '2026-01-15' },
  { id: 'p6', sku: 'GW-HRB-002', name: 'Ashwagandha Root', category: 'Herbal', costPrice: 500, sellingPrice: 850, status: 'active', isPackage: false, stock: { b1: 90, b2: 2, b3: 40, b4: 25 }, expiryDate: '2025-11-30' },
  { id: 'p7', sku: 'GW-SKN-001', name: 'Aloe Vera Gel Premium', category: 'Skin Care', costPrice: 350, sellingPrice: 600, status: 'active', isPackage: false, stock: { b1: 180, b2: 120, b3: 85, b4: 60 }, expiryDate: '2025-10-05' },
  { id: 'p8', sku: 'GW-SKN-002', name: 'Shea Butter Raw Organic', category: 'Skin Care', costPrice: 700, sellingPrice: 1200, status: 'active', isPackage: false, stock: { b1: 65, b2: 40, b3: 30, b4: 3 }, expiryDate: '2026-03-20' },
  { id: 'p9', sku: 'GW-ORG-001', name: 'Organic Moringa Powder', category: 'Organic Food', costPrice: 300, sellingPrice: 550, status: 'active', isPackage: false, stock: { b1: 220, b2: 160, b3: 100, b4: 75 }, expiryDate: '2025-07-25' },
  { id: 'p10', sku: 'GW-ORG-002', name: 'Raw Honey 500g', category: 'Organic Food', costPrice: 450, sellingPrice: 800, status: 'active', isPackage: false, stock: { b1: 140, b2: 90, b3: 2, b4: 50 }, expiryDate: '2026-06-01' },
  { id: 'p11', sku: 'GW-ESS-001', name: 'Lavender Essential Oil', category: 'Essential Oils', costPrice: 650, sellingPrice: 1100, status: 'active', isPackage: false, stock: { b1: 75, b2: 50, b3: 35, b4: 20 }, expiryDate: '2026-02-14' },
  { id: 'p12', sku: 'GW-ESS-002', name: 'Tea Tree Oil 30ml', category: 'Essential Oils', costPrice: 550, sellingPrice: 950, status: 'active', isPackage: false, stock: { b1: 100, b2: 70, b3: 45, b4: 30 }, expiryDate: '2026-04-30' },
  { id: 'p13', sku: 'GW-PRB-001', name: 'Probiotic 50 Billion CFU', category: 'Probiotics', costPrice: 900, sellingPrice: 1500, status: 'active', isPackage: false, stock: { b1: 55, b2: 30, b3: 20, b4: 5 }, expiryDate: '2025-05-10' },
  { id: 'p14', sku: 'GW-PRB-002', name: 'Digestive Enzyme Complex', category: 'Probiotics', costPrice: 700, sellingPrice: 1200, status: 'active', isPackage: false, stock: { b1: 80, b2: 55, b3: 35, b4: 25 }, expiryDate: '2025-09-20' },
  { id: 'p15', sku: 'GW-PRT-001', name: 'Whey Protein Isolate 1kg', category: 'Protein', costPrice: 2200, sellingPrice: 3500, status: 'active', isPackage: false, stock: { b1: 45, b2: 25, b3: 15, b4: 10 }, expiryDate: '2026-01-30' },
  { id: 'p16', sku: 'GW-PRT-002', name: 'Plant Protein Blend', category: 'Protein', costPrice: 1800, sellingPrice: 2900, status: 'active', isPackage: false, stock: { b1: 60, b2: 35, b3: 25, b4: 15 }, expiryDate: '2025-11-15' },
  { id: 'p17', sku: 'GW-VIT-003', name: 'B-Complex Vitamins', category: 'Vitamins', costPrice: 380, sellingPrice: 650, status: 'active', isPackage: false, stock: { b1: 130, b2: 85, b3: 55, b4: 40 }, expiryDate: '2026-05-05' },
  { id: 'p18', sku: 'GW-VIT-004', name: 'Zinc + Elderberry', category: 'Vitamins', costPrice: 420, sellingPrice: 720, status: 'active', isPackage: false, stock: { b1: 95, b2: 65, b3: 4, b4: 28 }, expiryDate: '2025-10-25' },
  { id: 'p19', sku: 'GW-HRB-003', name: 'Echinacea Extract', category: 'Herbal', costPrice: 480, sellingPrice: 800, status: 'active', isPackage: false, stock: { b1: 110, b2: 75, b3: 50, b4: 35 }, expiryDate: '2026-02-28' },
  { id: 'p20', sku: 'GW-SUP-003', name: 'Collagen Peptides', category: 'Supplements', costPrice: 1200, sellingPrice: 2000, status: 'active', isPackage: false, stock: { b1: 70, b2: 45, b3: 30, b4: 20 }, expiryDate: '2025-12-15' },
  { id: 'p21', sku: 'GW-SKN-003', name: 'Coconut Oil Virgin 500ml', category: 'Skin Care', costPrice: 500, sellingPrice: 850, status: 'active', isPackage: false, stock: { b1: 160, b2: 110, b3: 75, b4: 50 }, expiryDate: '2026-08-10' },
  { id: 'p22', sku: 'GW-ORG-003', name: 'Spirulina Tablets', category: 'Organic Food', costPrice: 600, sellingPrice: 1050, status: 'active', isPackage: false, stock: { b1: 85, b2: 55, b3: 40, b4: 22 }, expiryDate: '2025-08-15' },
  { id: 'p23', sku: 'GW-ESS-003', name: 'Peppermint Oil 15ml', category: 'Essential Oils', costPrice: 400, sellingPrice: 700, status: 'active', isPackage: false, stock: { b1: 120, b2: 80, b3: 55, b4: 35 }, expiryDate: '2026-04-15' },
  { id: 'p24', sku: 'GW-SUP-004', name: 'Iron + Folic Acid', category: 'Supplements', costPrice: 320, sellingPrice: 550, status: 'active', isPackage: false, stock: { b1: 140, b2: 95, b3: 65, b4: 45 }, expiryDate: '2025-11-05' },
  { id: 'p25', sku: 'GW-HRB-004', name: 'Ginger Root Capsules', category: 'Herbal', costPrice: 350, sellingPrice: 600, status: 'active', isPackage: false, stock: { b1: 170, b2: 115, b3: 80, b4: 55 }, expiryDate: '2026-03-01' },
  { id: 'p26', sku: 'GW-PRB-003', name: 'Kefir Starter Culture', category: 'Probiotics', costPrice: 850, sellingPrice: 1400, status: 'active', isPackage: false, stock: { b1: 40, b2: 25, b3: 18, b4: 3 }, expiryDate: '2025-06-30' },
  { id: 'p27', sku: 'GW-PRT-003', name: 'BCAA Powder 300g', category: 'Protein', costPrice: 1500, sellingPrice: 2500, status: 'active', isPackage: false, stock: { b1: 50, b2: 30, b3: 20, b4: 12 }, expiryDate: '2026-01-10' },
  { id: 'p28', sku: 'GW-PKG-001', name: 'Wellness Starter Pack', category: 'Supplements', costPrice: 1800, sellingPrice: 2800, status: 'active', isPackage: true, stock: { b1: 25, b2: 15, b3: 10, b4: 8 }, expiryDate: '2025-10-15', components: ['p1', 'p3', 'p5'] },
  { id: 'p29', sku: 'GW-PKG-002', name: 'Immunity Bundle', category: 'Vitamins', costPrice: 1400, sellingPrice: 2200, status: 'active', isPackage: true, stock: { b1: 30, b2: 20, b3: 12, b4: 5 }, expiryDate: '2025-09-30', components: ['p1', 'p18', 'p19'] },
  { id: 'p30', sku: 'GW-SKN-004', name: 'Argan Oil Pure 50ml', category: 'Skin Care', costPrice: 900, sellingPrice: 1500, status: 'active', isPackage: false, stock: { b1: 55, b2: 35, b3: 22, b4: 15 }, expiryDate: '2026-07-20' },
];

// GREENWORLD COMPANY INFO
export const greenWorldInfo = {
  name: 'GreenWorld Herbs & Naturals',
  tagline: 'Non-Pharmaceutical Herbal Solutions',
  contact: 'info@greenworld.co.ke',
  phone: '+254 700 000 001',
  totalProducts: 30,
  totalSales: 1958000,
  rating: 4.8,
  categories: ['Vitamins', 'Supplements', 'Herbal', 'Skin Care', 'Organic Food', 'Essential Oils', 'Probiotics', 'Protein'],
};

// CUSTOMERS
const customerNames = ['Wanjiku Mwangi', 'Achieng Omondi', 'Cheruiyot Kibet', 'Fatuma Hassan', 'Njeri Kamau', 'Ouma Atieno', 'Barasa Wekesa', 'Nyambura Gitonga', 'Korir Langat', 'Auma Adhiambo', 'Mutua Kilonzo', 'Wambui Ndungu', 'Ochieng Owino', 'Naliaka Simiyu', 'Rotich Bett'];

// ORDERS
const statuses = ['Pending', 'Paid', 'Packed', 'In Transit', 'Ready for Pickup', 'Completed', 'Cancelled'] as const;
const paymentStatuses = ['Paid', 'Unpaid', 'Partial'] as const;
const paymentMethods = ['M-Pesa', 'Card', 'PayPal', 'Cash'] as const;

export type OrderStatus = typeof statuses[number];
export type PaymentStatus = typeof paymentStatuses[number];

export const orders = Array.from({ length: 50 }, (_, i) => {
  const branchId = branches[i % 4].id;
  const status = statuses[Math.min(Math.floor(Math.random() * 7), 6)];
  const paymentStatus = status === 'Cancelled' ? 'Unpaid' as const : status === 'Pending' ? (['Unpaid', 'Paid'] as const)[Math.round(Math.random())] : 'Paid' as const;
  const items = Array.from({ length: Math.floor(Math.random() * 4) + 1 }, () => {
    const p = products[Math.floor(Math.random() * products.length)];
    const qty = Math.floor(Math.random() * 5) + 1;
    return { productId: p.id, name: p.name, qty, price: p.sellingPrice, total: p.sellingPrice * qty };
  });
  const subtotal = items.reduce((s, it) => s + it.total, 0);
  const parcelFee = [100, 150, 200, 250][Math.floor(Math.random() * 4)];
  return {
    id: `ORD-${String(1000 + i).padStart(5, '0')}`,
    customer: customerNames[i % customerNames.length],
    branchId,
    branchName: branches.find(b => b.id === branchId)!.name,
    items,
    subtotal,
    parcelFee,
    total: subtotal + parcelFee,
    paymentStatus,
    paymentMethod: paymentMethods[Math.floor(Math.random() * 4)],
    status,
    pickupPoint: `PP-${(i % 6) + 1}`,
    carrier: ['SwiftDelivery', 'GreenLogistics', 'RiftRunners'][i % 3],
    date: new Date(2025, 2, Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
    notes: '',
  };
});

// PICKUP POINTS
export const pickupPoints = [
  { id: 'PP-1', name: 'Eldoret Town Center', area: 'Eldoret CBD', branchId: 'b1', hours: '8:00 AM - 6:00 PM' },
  { id: 'PP-2', name: 'Pioneer Estate Hub', area: 'Eldoret Pioneer', branchId: 'b1', hours: '9:00 AM - 5:00 PM' },
  { id: 'PP-3', name: 'Bomet Central Market', area: 'Bomet Town', branchId: 'b2', hours: '8:00 AM - 5:00 PM' },
  { id: 'PP-4', name: 'Siaya Junction Point', area: 'Siaya Town', branchId: 'b3', hours: '8:30 AM - 5:30 PM' },
  { id: 'PP-5', name: 'Bondo Road Pickup', area: 'Siaya - Bondo', branchId: 'b3', hours: '9:00 AM - 4:00 PM' },
  { id: 'PP-6', name: 'Narok Main Station', area: 'Narok Town', branchId: 'b4', hours: '8:00 AM - 6:00 PM' },
];

// CARRIERS
export const carriers = [
  { id: 'c1', name: 'SwiftDelivery', zones: ['Eldoret', 'Bomet'], pricingType: 'Zone-based', baseRate: 150 },
  { id: 'c2', name: 'GreenLogistics', zones: ['Siaya', 'Narok', 'Eldoret'], pricingType: 'Weight-based', baseRate: 100 },
  { id: 'c3', name: 'RiftRunners', zones: ['Bomet', 'Narok', 'Eldoret', 'Siaya'], pricingType: 'Flat rate', baseRate: 200 },
];

// PARCEL FEE RULES
export const parcelFeeRules = [
  { id: 'r1', name: 'Standard Local', zone: 'Local', weightBracket: '0-5kg', fee: 100 },
  { id: 'r2', name: 'Standard Regional', zone: 'Regional', weightBracket: '0-5kg', fee: 200 },
  { id: 'r3', name: 'Heavy Local', zone: 'Local', weightBracket: '5-15kg', fee: 250 },
  { id: 'r4', name: 'Heavy Regional', zone: 'Regional', weightBracket: '5-15kg', fee: 400 },
  { id: 'r5', name: 'Bulk Local', zone: 'Local', weightBracket: '15kg+', fee: 500 },
];

// REVIEWS
export const reviews = [
  { id: 'rv1', type: 'product' as const, productId: 'p1', productName: 'Vitamin C 1000mg', customer: 'Wanjiku Mwangi', rating: 5, comment: 'Excellent quality, fast shipping!', date: '2025-03-02', status: 'visible' },
  { id: 'rv2', type: 'product' as const, productId: 'p3', productName: 'Omega-3 Fish Oil', customer: 'Cheruiyot Kibet', rating: 4, comment: 'Good product but packaging could be better.', date: '2025-03-01', status: 'visible' },
  { id: 'rv3', type: 'service' as const, productId: '', productName: '', customer: 'Achieng Omondi', rating: 3, comment: 'Delivery took longer than expected.', date: '2025-02-28', status: 'visible' },
  { id: 'rv4', type: 'product' as const, productId: 'p7', productName: 'Aloe Vera Gel Premium', customer: 'Fatuma Hassan', rating: 5, comment: 'Love this product! Will buy again.', date: '2025-02-27', status: 'visible' },
  { id: 'rv5', type: 'service' as const, productId: '', productName: '', customer: 'Njeri Kamau', rating: 5, comment: 'Pickup was smooth and quick!', date: '2025-02-25', status: 'visible' },
  { id: 'rv6', type: 'product' as const, productId: 'p13', productName: 'Probiotic 50 Billion CFU', customer: 'Ouma Atieno', rating: 2, comment: 'Product arrived damaged.', date: '2025-02-24', status: 'flagged' },
  { id: 'rv7', type: 'product' as const, productId: 'p15', productName: 'Whey Protein Isolate 1kg', customer: 'Barasa Wekesa', rating: 4, comment: 'Great taste, mixes well.', date: '2025-02-23', status: 'visible' },
  { id: 'rv8', type: 'service' as const, productId: '', productName: '', customer: 'Korir Langat', rating: 4, comment: 'Carrier was professional and on time.', date: '2025-02-22', status: 'visible' },
];

// MINI-SITES
export const miniSites = [
  { id: 'ms1', name: 'NutriLife Store', owner: 'John Kiptoo', banner: 'Wellness products for the whole family', featured: ['p1', 'p3', 'p5'], promotion: '10% off all vitamins', announcement: 'New stock arriving next week!', clicks: 1250, ordersAttributed: 45, status: 'active' },
  { id: 'ms2', name: 'Herbal Corner', owner: 'Mary Jeptoo', banner: 'Natural herbal remedies', featured: ['p5', 'p6', 'p19'], promotion: 'Buy 2 get 1 free on herbal products', announcement: '', clicks: 890, ordersAttributed: 32, status: 'active' },
  { id: 'ms3', name: 'Skin Glow Hub', owner: 'Amina Wambui', banner: 'Premium skin care products', featured: ['p7', 'p8', 'p21'], promotion: 'Free shipping on orders over KES 2000', announcement: 'New argan oil now available', clicks: 670, ordersAttributed: 18, status: 'draft' },
];

// USERS
export const users = [
  { id: 'u1', name: 'Admin User', email: 'admin@greenworld.co.ke', role: 'Admin', branch: 'All', status: 'active', lastLogin: '2025-03-05' },
  { id: 'u2', name: 'James Kiprop', email: 'james@greenworld.co.ke', role: 'Branch Manager', branch: 'Eldoret', status: 'active', lastLogin: '2025-03-05' },
  { id: 'u3', name: 'Sarah Chebet', email: 'sarah@greenworld.co.ke', role: 'Branch Manager', branch: 'Bomet', status: 'active', lastLogin: '2025-03-04' },
  { id: 'u4', name: 'Otieno Odhiambo', email: 'otieno@greenworld.co.ke', role: 'Branch Manager', branch: 'Siaya', status: 'active', lastLogin: '2025-03-04' },
  { id: 'u5', name: 'Grace Ntoiyian', email: 'grace@greenworld.co.ke', role: 'Branch Manager', branch: 'Narok', status: 'active', lastLogin: '2025-03-03' },
  { id: 'u6', name: 'John Kiptoo', email: 'john@nutrilife.co.ke', role: 'Vendor', branch: 'Eldoret', status: 'active', lastLogin: '2025-03-05' },
  { id: 'u7', name: 'Mary Jeptoo', email: 'mary@herbal.co.ke', role: 'Mini-site Owner', branch: 'Bomet', status: 'active', lastLogin: '2025-03-04' },
  { id: 'u8', name: 'Amina Wambui', email: 'amina@skinglow.co.ke', role: 'Mini-site Owner', branch: 'Siaya', status: 'active', lastLogin: '2025-03-03' },
  { id: 'u9', name: 'Peter Mwangi', email: 'peter@greenworld.co.ke', role: 'Vendor', branch: 'Narok', status: 'inactive', lastLogin: '2025-02-20' },
  { id: 'u10', name: 'Wanjiku Mwangi', email: 'wanjiku@customer.co.ke', role: 'Customer', branch: 'Eldoret', status: 'active', lastLogin: '2025-03-05' },
];

// INVENTORY MOVEMENTS
export const inventoryMovements = [
  { id: 'im1', date: '2025-03-05', product: 'Vitamin C 1000mg', sku: 'VIT-001', branch: 'Eldoret', type: 'IN' as const, qty: 50, reference: 'PO-2025-042', notes: 'Regular restock' },
  { id: 'im2', date: '2025-03-05', product: 'Omega-3 Fish Oil', sku: 'SUP-001', branch: 'Bomet', type: 'OUT' as const, qty: 12, reference: 'ORD-01005', notes: 'Order fulfillment' },
  { id: 'im3', date: '2025-03-04', product: 'Ashwagandha Root', sku: 'HRB-002', branch: 'Eldoret', type: 'TRANSFER' as const, qty: 20, reference: 'TRF-005', notes: 'Transfer to Bomet' },
  { id: 'im4', date: '2025-03-04', product: 'Probiotic 50 Billion CFU', sku: 'PRB-001', branch: 'Narok', type: 'ADJUSTMENT' as const, qty: -3, reference: 'ADJ-011', notes: 'Damage - packaging compromised' },
  { id: 'im5', date: '2025-03-03', product: 'Whey Protein Isolate 1kg', sku: 'PRT-001', branch: 'Siaya', type: 'RETURN' as const, qty: 2, reference: 'RET-008', notes: 'Customer return - wrong flavor' },
  { id: 'im6', date: '2025-03-03', product: 'Vitamin D3 5000IU', sku: 'VIT-002', branch: 'Siaya', type: 'IN' as const, qty: 30, reference: 'PO-2025-041', notes: 'Urgent restock' },
  { id: 'im7', date: '2025-03-02', product: 'Raw Honey 500g', sku: 'ORG-002', branch: 'Eldoret', type: 'OUT' as const, qty: 25, reference: 'ORD-01012', notes: 'Bulk order' },
  { id: 'im8', date: '2025-03-02', product: 'Collagen Peptides', sku: 'SUP-003', branch: 'Bomet', type: 'IN' as const, qty: 40, reference: 'PO-2025-040', notes: 'New stock' },
];

// SALES TREND DATA
export const salesTrend7Days = [
  { day: 'Mon', Eldoret: 45000, Bomet: 28000, Siaya: 22000, Narok: 15000 },
  { day: 'Tue', Eldoret: 52000, Bomet: 31000, Siaya: 25000, Narok: 18000 },
  { day: 'Wed', Eldoret: 48000, Bomet: 35000, Siaya: 20000, Narok: 16000 },
  { day: 'Thu', Eldoret: 61000, Bomet: 29000, Siaya: 27000, Narok: 21000 },
  { day: 'Fri', Eldoret: 55000, Bomet: 38000, Siaya: 31000, Narok: 19000 },
  { day: 'Sat', Eldoret: 72000, Bomet: 42000, Siaya: 35000, Narok: 25000 },
  { day: 'Sun', Eldoret: 38000, Bomet: 24000, Siaya: 18000, Narok: 12000 },
];

// ROLE PERMISSIONS
export const rolePermissions = {
  Admin: { dashboard: true, branches: true, products: true, inventory: true, orders: true, deliveries: true, payments: true, reviews: true, catalog: true, miniSites: true, analytics: true, users: true, settings: true },
  'Branch Manager': { dashboard: true, branches: 'own', products: true, inventory: 'own', orders: 'own', deliveries: 'own', payments: 'own', reviews: true, catalog: true, miniSites: false, analytics: 'own', users: false, settings: false },
  'Mini-site Owner': { dashboard: true, branches: false, products: false, inventory: false, orders: false, deliveries: false, payments: false, reviews: false, catalog: false, miniSites: 'own', analytics: 'own', users: false, settings: false },
  Customer: { dashboard: true, branches: false, products: false, inventory: false, orders: 'own', deliveries: false, payments: false, reviews: 'own', catalog: false, miniSites: false, analytics: false, users: false, settings: false },
};

export type UserRole = keyof typeof rolePermissions;
