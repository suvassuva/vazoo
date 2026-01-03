import { useParams } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import ProductCard from '../../components/specific/ProductCard';
import MainLayout from '../../components/layout/MainLayout';

const ProductListing = () => {
    const { category } = useParams(); // men or women
    const { products } = useShop();

    const formattedCategory = category?.toUpperCase();
    const filteredProducts = products.filter(p => p.category === formattedCategory);

    return (
        <MainLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 capitalize px-2">{category} 's Collection</h1>
                <p className="text-gray-500 px-2 mt-1">{filteredProducts.length} items found</p>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-lg">
                    <p className="text-gray-500 text-lg">No products found in this category.</p>
                </div>
            )}
        </MainLayout>
    );
};

export default ProductListing;
