import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import MainLayout from '../../components/layout/MainLayout';
import { Package, Calendar, ChevronRight } from 'lucide-react';

const UserDashboard = () => {
    const { user } = useAuth();
    const { orders } = useShop();
    const [myOrders, setMyOrders] = useState([]);

    useEffect(() => {
        // Check if user is logged in (user object exists) and has a UID
        // Firebase Auth user object has 'uid'.
        if (user && orders) {
            // Filter orders where order.userId matches current user's uid
            const uid = user.uid || user.id; // Fallback to id just in case, but should be uid
            setMyOrders(orders.filter(o => o.userId === uid).reverse());
        }
    }, [user, orders]);

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">My Account</h1>
                    <p className="text-gray-500">Welcome back, {user?.name || user?.email}</p>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                            <Package size={20} /> Order History
                        </h2>
                        <span className="text-sm text-gray-500">{myOrders.length} Orders</span>
                    </div>

                    {myOrders.length === 0 ? (
                        <div className="p-10 text-center text-gray-500">
                            <p>You haven't placed any orders yet.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-100">
                            {myOrders.map((order) => (
                                <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                                        <div className="flex items-start gap-4">
                                            <img
                                                src={order.productImage}
                                                alt={order.productName}
                                                className="w-16 h-20 object-cover rounded bg-gray-100"
                                            />
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{order.productName}</h3>
                                                <p className="text-sm text-gray-500">Size: {order.size}</p>
                                                <div className="flex items-center gap-4 mt-1">
                                                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                                                        {order.status}
                                                    </span>
                                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                                        <Calendar size={12} />
                                                        {new Date(order.date).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="font-bold text-gray-900">₹{order.amount ? order.amount.toLocaleString() : '0'}</p>
                                            <p className="text-xs text-gray-400">Order ID: #{order.id}</p>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default UserDashboard;
