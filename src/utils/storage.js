import { DUMMY_USERS, DUMMY_PRODUCTS, DUMMY_ORDERS } from '../data/dummyData';

const KEYS = {
    USERS: 'vazoo_users',
    PRODUCTS: 'vazoo_products',
    ORDERS: 'vazoo_orders',
    CURRENT_USER: 'vazoo_current_user',
};

// Initialize data if not present
export const initializeStorage = () => {
    if (!localStorage.getItem(KEYS.USERS)) {
        localStorage.setItem(KEYS.USERS, JSON.stringify(DUMMY_USERS));
    }
    if (!localStorage.getItem(KEYS.PRODUCTS)) {
        localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(DUMMY_PRODUCTS));
    }
    if (!localStorage.getItem(KEYS.ORDERS)) {
        localStorage.setItem(KEYS.ORDERS, JSON.stringify(DUMMY_ORDERS));
    }
};

// Generic Helpers
const getHelper = (key) => JSON.parse(localStorage.getItem(key) || '[]');
const setHelper = (key, data) => localStorage.setItem(key, JSON.stringify(data));

// User Auth
export const loginUser = (email, password) => {
    const users = getHelper(KEYS.USERS);
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
        return { success: true, user };
    }
    return { success: false, message: 'Invalid credentials' };
};

export const registerUser = (name, email, password) => {
    const users = getHelper(KEYS.USERS);
    if (users.find((u) => u.email === email)) {
        return { success: false, message: 'User already exists' };
    }
    const newUser = { id: Date.now().toString(), name, email, password, role: 'user' };
    users.push(newUser);
    setHelper(KEYS.USERS, users);
    return { success: true };
};

export const logoutUser = () => {
    localStorage.removeItem(KEYS.CURRENT_USER);
};

export const getCurrentUser = () => {
    const user = localStorage.getItem(KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
};

// Products
export const getProducts = () => getHelper(KEYS.PRODUCTS);

export const addProduct = (product) => {
    const products = getHelper(KEYS.PRODUCTS);
    const newProduct = { ...product, id: Date.now().toString() };
    products.push(newProduct);
    setHelper(KEYS.PRODUCTS, products);
    return newProduct;
};

export const deleteProduct = (id) => {
    const products = getHelper(KEYS.PRODUCTS);
    const filtered = products.filter((p) => p.id !== id);
    setHelper(KEYS.PRODUCTS, filtered);
};

export const updateProduct = (id, updates) => {
    const products = getHelper(KEYS.PRODUCTS);
    const index = products.findIndex((p) => p.id === id);
    if (index !== -1) {
        products[index] = { ...products[index], ...updates };
        setHelper(KEYS.PRODUCTS, products);
    }
};

// Orders
export const getOrders = () => getHelper(KEYS.ORDERS);

export const createOrder = (orderData) => {
    const orders = getHelper(KEYS.ORDERS);
    const newOrder = {
        id: 'ord-' + Date.now(),
        date: new Date().toISOString(),
        status: 'Confirmed',
        ...orderData,
    };
    orders.push(newOrder);
    setHelper(KEYS.ORDERS, orders);
    return newOrder;
};

export const getOrdersByUser = (userId) => {
    return getOrders().filter((o) => o.userId === userId);
};
