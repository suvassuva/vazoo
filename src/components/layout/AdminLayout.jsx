import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Package, ShoppingCart, LogOut } from 'lucide-react';

const AdminLayout = ({ children }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md fixed h-full z-10 hidden md:flex flex-col">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-primary">Vazoo Admin</h2>
                </div>
                <nav className="flex-grow p-4 space-y-2">
                    <Link to="/admin" className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                        <LayoutDashboard size={20} />
                        Dashboard
                    </Link>
                    <Link to="/admin/products" className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                        <Package size={20} />
                        Products
                    </Link>
                    <Link to="/admin/orders" className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                        <ShoppingCart size={20} />
                        Orders
                    </Link>
                </nav>
                <div className="p-4 border-t">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 p-3 w-full text-left text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow md:ml-64 p-8">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;
