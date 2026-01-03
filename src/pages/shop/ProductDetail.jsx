import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import Button from '../../components/common/Button';
import MainLayout from '../../components/layout/MainLayout';
import { Ruler, ShoppingBag } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, prepareCheckout } = useShop();
    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const found = products.find(p => p.id === id);
        if (found) {
            setProduct(found);
        }
    }, [id, products]);

    const handleBuyNow = () => {
        if (!selectedSize) {
            setError('Please select a size to proceed');
            return;
        }
        prepareCheckout(product, selectedSize);
        navigate('/checkout');
    };

    if (!product) return <MainLayout><div className="text-center py-20">Loading...</div></MainLayout>;

    return (
        <MainLayout>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Image Section */}
                <div className="aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-top"
                    />
                </div>

                {/* Info Section */}
                <div className="flex flex-col justify-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                    <p className="text-xl text-gray-500 mb-6">{product.category} Collection</p>

                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                        <span className="text-sm text-green-600 font-medium tracking-wide">inclusive of all taxes</span>
                    </div>

                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="font-semibold text-gray-900">Select Size</h3>
                            <button className="text-primary text-sm font-medium flex items-center gap-1">
                                <Ruler size={16} /> Size Chart
                            </button>
                        </div>

                        <div className="flex gap-3">
                            {product.sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => { setSelectedSize(size); setError(''); }}
                                    className={`w-12 h-12 rounded-full flex items-center justify-center border font-medium transition-all
                    ${selectedSize === size
                                            ? 'border-primary text-primary ring-1 ring-primary bg-pink-50'
                                            : 'border-gray-300 text-gray-700 hover:border-gray-400'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                        {error && <p className="mt-2 text-sm text-red-500 animate-pulse">{error}</p>}
                    </div>

                    <Button size="lg" onClick={handleBuyNow} className="w-full md:w-auto md:px-12 gap-2 text-lg">
                        <ShoppingBag size={20} />
                        Buy Now
                    </Button>

                    <div className="mt-8 border-t pt-6 space-y-3 text-sm text-gray-500">
                        <p>✓ 100% Original Products</p>
                        <p>✓ Pay on delivery might be available</p>
                        <p>✓ Easy 30 days returns and exchanges</p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default ProductDetail;
