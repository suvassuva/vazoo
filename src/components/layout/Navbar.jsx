import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <div className="bg-primary text-white p-1 rounded font-bold text-xl">V</div>
                    <span className="text-2xl font-bold tracking-tight text-gray-900">Vazoo</span>
                </Link>

                {user && (
                    <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
                        <Link to="/products/men" className="hover:text-primary transition-colors uppercase">Men</Link>
                        <Link to="/products/women" className="hover:text-primary transition-colors uppercase">Women</Link>
                    </nav>
                )}

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            {user.role === 'admin' ? (
                                <Link to="/admin" className="text-sm font-medium hover:text-primary">Admin Dashboard</Link>
                            ) : (
                                <Link to="/dashboard" className="flex flex-col items-center text-xs text-gray-600 hover:text-primary">
                                    <User size={20} />
                                    <span>Profile</span>
                                </Link>
                            )}

                            <button onClick={handleLogout} className="flex flex-col items-center text-xs text-gray-600 hover:text-primary">
                                <LogOut size={20} />
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <div className="flex gap-2">
                            <Link to="/login">
                                <Button variant="ghost" size="sm">Login</Button>
                            </Link>
                            <Link to="/signup">
                                <Button variant="primary" size="sm">Signup</Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
