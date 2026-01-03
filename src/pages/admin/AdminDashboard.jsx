import { useEffect, useState } from 'react';
import { useShop } from '../../context/ShopContext';
import AdminLayout from '../../components/layout/AdminLayout';
import { Users, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react';
import { collection, getCountFromServer } from 'firebase/firestore';
import { db } from '../../firebase';

const AdminDashboard = () => {
    const { orders } = useShop();
    // We need to fetch users count from Firestore as it's not in ShopContext
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalOrders: 0,
        totalSales: 0,
        avgOrderValue: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const usersCol = collection(db, "users");
                const snapshot = await getCountFromServer(usersCol);
                // Subtract 1 assuming 1 admin? Or just show total. Let's show total for now.
                // Actually, request says "Total users".
                const totalUsers = snapshot.data().count;

                const totalSales = orders.reduce((sum, order) => sum + parseInt(order.amount || 0), 0);

                setStats({
                    totalUsers: totalUsers,
                    totalOrders: orders.length,
                    totalSales: totalSales,
                    avgOrderValue: orders.length ? Math.round(totalSales / orders.length) : 0,
                });
            } catch (err) {
                console.error("Error fetching stats:", err);
            }
        };

        fetchStats();
    }, [orders]);

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`p-4 rounded-full ${color} text-white`}>
                <Icon size={24} />
            </div>
            <div>
                <h3 className="text-sm font-medium text-gray-500">{title}</h3>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
        </div>
    );

    return (
        <AdminLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-gray-500">Welcome to Vazoo Admin Panel</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Total Users"
                    value={stats.totalUsers}
                    icon={Users}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon={ShoppingBag}
                    color="bg-purple-500"
                />
                <StatCard
                    title="Total Sales"
                    value={`₹${stats.totalSales.toLocaleString()}`}
                    icon={DollarSign}
                    color="bg-green-500"
                />
                <StatCard
                    title="Avg. Order Value"
                    value={`₹${stats.avgOrderValue.toLocaleString()}`}
                    icon={TrendingUp}
                    color="bg-orange-500"
                />
            </div>

            {/* Recent Orders Preview */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Orders</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-500">
                            <tr>
                                <th className="px-4 py-3">Order ID</th>
                                <th className="px-4 py-3">User</th>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3">Amount</th>
                                <th className="px-4 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.slice().reverse().slice(0, 5).map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-gray-900 font-medium">{order.id}</td>
                                    <td className="px-4 py-3">{order.userName || order.userId}</td>
                                    <td className="px-4 py-3">{order.productName}</td>
                                    <td className="px-4 py-3">₹{order.amount}</td>
                                    <td className="px-4 py-3">
                                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs">{order.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {orders.length === 0 && <p className="text-center py-4">No recent orders</p>}
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;
