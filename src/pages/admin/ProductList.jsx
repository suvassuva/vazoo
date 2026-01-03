import { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import AdminLayout from '../../components/layout/AdminLayout';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Trash2, Plus, X, Upload } from 'lucide-react';

const ProductList = () => {
    const { products, addProduct, deleteProduct } = useShop();
    const [isAdding, setIsAdding] = useState(false);
    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        category: 'MEN',
        price: '',
        image: '', // URL fallback
        sizes: 'S,M,L',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Convert comma-separated sizes to array
        const productData = {
            ...formData,
            price: Number(formData.price),
            sizes: formData.sizes.split(',').map(s => s.trim()),
        };

        // Call context function which handles Storage upload + Firestore doc
        const result = await addProduct(productData, imageFile);

        setLoading(false);
        if (result.success) {
            setIsAdding(false);
            setFormData({ name: '', category: 'MEN', price: '', image: '', sizes: 'S,M,L' });
            setImageFile(null);
        } else {
            alert("Failed to add product: " + result.error.message);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
                <Button onClick={() => setIsAdding(!isAdding)}>
                    {isAdding ? <><X size={16} className="mr-2" /> Cancel</> : <><Plus size={16} className="mr-2" /> Add Product</>}
                </Button>
            </div>

            {isAdding && (
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-8 animate-fade-in">
                    <h2 className="text-lg font-bold mb-4">Add New Product</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Product Name"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            required
                        />

                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="MEN">Men</option>
                                <option value="WOMEN">Women</option>
                            </select>
                        </div>

                        <Input
                            label="Price (₹)"
                            type="number"
                            value={formData.price}
                            onChange={e => setFormData({ ...formData, price: e.target.value })}
                            required
                        />

                        <Input
                            label="Sizes (comma separated)"
                            value={formData.sizes}
                            onChange={e => setFormData({ ...formData, sizes: e.target.value })}
                            required
                            placeholder="S, M, L, XL"
                        />

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                            <div className="flex items-center gap-4">
                                <div className="relative flex-grow">
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-primary hover:file:bg-pink-100"
                                    />
                                </div>
                                <span className="text-sm text-gray-400">OR</span>
                                <Input
                                    placeholder="Paste Image URL directly"
                                    value={formData.image}
                                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2 flex justify-end mt-4">
                            <Button type="submit" isLoading={loading}>
                                {loading ? 'Uploading...' : 'Save Product'}
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-500">
                        <tr>
                            <th className="px-4 py-3">Image</th>
                            <th className="px-4 py-3">Name</th>
                            <th className="px-4 py-3">Category</th>
                            <th className="px-4 py-3">Price</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3">
                                    <img src={product.image || "https://via.placeholder.com/50"} alt={product.name} className="w-10 h-10 object-cover rounded" />
                                </td>
                                <td className="px-4 py-3 font-medium text-gray-900">{product.name}</td>
                                <td className="px-4 py-3">{product.category}</td>
                                <td className="px-4 py-3">₹{product.price}</td>
                                <td className="px-4 py-3 text-right">
                                    <button
                                        onClick={() => deleteProduct(product.id)}
                                        className="text-red-500 hover:text-red-700 p-2"
                                        title="Delete"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-8 text-gray-400">No products found. Add one to get started.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default ProductList;
