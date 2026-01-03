import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ShopProvider } from './context/ShopContext';

// Pages
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Home from './pages/shop/Home';
import ProductListing from './pages/shop/ProductListing';
import ProductDetail from './pages/shop/ProductDetail';
import Checkout from './pages/shop/Checkout';
import OrderSuccess from './pages/shop/OrderSuccess';
import UserDashboard from './pages/user/UserDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductList from './pages/admin/ProductList';
import OrderList from './pages/admin/OrderList';

import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
    return (
        <AuthProvider>
            <ShopProvider>
                <Router>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />

                        {/* User Routes (Some public accessible like Home, Listing but logic handles auth state inside) */}
                        <Route path="/" element={<Home />} />

                        <Route path="/products/:category" element={
                            <ProtectedRoute><ProductListing /></ProtectedRoute>
                        } />
                        <Route path="/product/:id" element={
                            <ProtectedRoute><ProductDetail /></ProtectedRoute>
                        } />
                        <Route path="/checkout" element={
                            <ProtectedRoute><Checkout /></ProtectedRoute>
                        } />
                        <Route path="/order-success" element={
                            <ProtectedRoute><OrderSuccess /></ProtectedRoute>
                        } />
                        <Route path="/dashboard" element={
                            <ProtectedRoute><UserDashboard /></ProtectedRoute>
                        } />

                        {/* Admin Routes */}
                        <Route path="/admin" element={
                            <ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>
                        } />
                        <Route path="/admin/products" element={
                            <ProtectedRoute adminOnly={true}><ProductList /></ProtectedRoute>
                        } />
                        <Route path="/admin/orders" element={
                            <ProtectedRoute adminOnly={true}><OrderList /></ProtectedRoute>
                        } />

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Router>
            </ShopProvider>
        </AuthProvider>
    )
}

export default App;
