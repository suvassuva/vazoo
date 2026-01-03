import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <Link to={`/product/${product.id}`} className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-[4/5] w-full overflow-hidden bg-gray-200 relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                {/* Quick Add Overlay could go here */}
            </div>
            <div className="p-4">
                <h3 className="text-sm font-medium text-gray-900 group-hover:text-primary truncate">
                    {product.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500 font-medium">
                    ₹{product.price.toLocaleString()}
                </p>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">
                    {product.category}
                </p>
            </div>
        </Link>
    );
};

export default ProductCard;
