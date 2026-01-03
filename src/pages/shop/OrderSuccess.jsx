import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Button from '../../components/common/Button';
import MainLayout from '../../components/layout/MainLayout';

const OrderSuccess = () => {
    return (
        <MainLayout>
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600 animate-bounce">
                    <CheckCircle size={48} />
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
                <p className="text-gray-600 mb-8 max-w-md">
                    Thank you for shopping with Vazoo. Your order has been placed successfully.
                </p>

                <div className="flex gap-4">
                    <Link to="/dashboard">
                        <Button variant="outline">View Order</Button>
                    </Link>
                    <Link to="/">
                        <Button>Continue Shopping</Button>
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
};

export default OrderSuccess;
