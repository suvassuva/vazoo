import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import MainLayout from '../../components/layout/MainLayout';
import { ShieldCheck } from 'lucide-react';

const Checkout = () => {
    const { checkoutItem, placeOrder } = useShop();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [paymentAmount, setPaymentAmount] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!checkoutItem) {
            navigate('/');
        }
    }, [checkoutItem, navigate]);

    if (!checkoutItem) return null;

    const { product, size } = checkoutItem;
    const totalAmount = product.price;

    const handlePayment = async (e) => {
        e.preventDefault();
        setError('');

        if (parseInt(paymentAmount) === totalAmount) {
            setLoading(true);

            const orderData = {
                userId: user.uid, // Firebase Auth UID
                userName: user.name || user.email,
                productId: product.id,
                productName: product.name,
                productImage: product.image,
                productPrice: product.price,
                size: size,
                amount: totalAmount
            };

            const result = await placeOrder(orderData);
            setLoading(false);

            if (result.success) {
                navigate('/order-success');
            } else {
                setError("Payment processed but order failed to save: " + result.error.message);
            }
        } else {
            setError(`Incorrect amount. Please enter exactly ${totalAmount} to verify.`);
        }
    };

    return (
        <MainLayout>
            <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden border border-gray-100">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <ShieldCheck className="text-green-600" /> Secure Checkout
                    </h2>
                </div>

                <div className="p-6">
                    {/* Order Summary */}
                    <div className="flex gap-4 mb-8 pb-8 border-b">
                        <img src={product.image} alt={product.name} className="w-24 h-32 object-cover rounded bg-gray-100" />
                        <div>
                            <h3 className="font-bold text-lg text-gray-900">{product.name}</h3>
                            <p className="text-sm text-gray-500">Size: {size}</p>
                            <p className="text-sm text-gray-500">Qty: 1</p>
                            <p className="font-bold text-primary mt-2">₹{totalAmount.toLocaleString()}</p>
                        </div>
                    </div>

                    {/* Payment Section (Dummy) */}
                    <form onSubmit={handlePayment} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Simulate Payment Gateway</label>
                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800 mb-4">
                                <strong>Demo Mode:</strong> Please enter the exact amount <b>{totalAmount}</b> below to confirm payment.
                            </div>
                            <Input
                                label="Enter Amount"
                                type="number"
                                value={paymentAmount}
                                onChange={(e) => setPaymentAmount(e.target.value)}
                                placeholder={totalAmount.toString()}
                                required
                                disabled={loading}
                            />
                        </div>

                        {error && <p className="text-red-600 text-sm font-medium">{error}</p>}

                        <Button type="submit" className="w-full" size="lg" isLoading={loading}>
                            {loading ? 'Processing...' : `Pay ₹${totalAmount.toLocaleString()}`}
                        </Button>
                    </form>
                </div>
            </div>
        </MainLayout>
    );
};

export default Checkout;
