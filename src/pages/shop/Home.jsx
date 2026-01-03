import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import MainLayout from '../../components/layout/MainLayout';

const Home = () => {
    const { user } = useAuth();

    return (
        <MainLayout>
            <div className="min-h-[calc(100vh-200px)] flex flex-col items-center justify-center text-center">
                {user ? (
                    <div className="animate-fade-in w-full max-w-4xl">
                        <h1 className="text-4xl font-bold mb-8 text-gray-800">Who are you shopping for?</h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Link to="/products/men" className="group relative h-96 rounded-2xl overflow-hidden shadow-lg cursor-pointer">
                                <div className="absolute inset-0 bg-gray-900/30 group-hover:bg-gray-900/20 transition-colors z-10"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1488161628813-99cf308b28f8?w=800&q=80"
                                    alt="Men"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 flex items-center justify-center z-20">
                                    <span className="bg-white/90 px-8 py-3 rounded-full text-xl font-bold tracking-widest text-gray-900 uppercase">
                                        Men
                                    </span>
                                </div>
                            </Link>

                            <Link to="/products/women" className="group relative h-96 rounded-2xl overflow-hidden shadow-lg cursor-pointer">
                                <div className="absolute inset-0 bg-gray-900/30 group-hover:bg-gray-900/20 transition-colors z-10"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80"
                                    alt="Women"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 flex items-center justify-center z-20">
                                    <span className="bg-white/90 px-8 py-3 rounded-full text-xl font-bold tracking-widest text-gray-900 uppercase">
                                        Women
                                    </span>
                                </div>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="max-w-2xl px-4">
                        <div className="mb-8 p-4 bg-pink-50 rounded-full inline-block">
                            <span className="text-4xl text-primary font-bold">Vazoo</span>
                        </div>
                        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
                            Style for every story.
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                            Discover the latest trends in fashion for men and women. Premium quality, exclusive designs, and seamless shopping experience.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/login">
                                <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-pink-200">Start Shopping</Button>
                            </Link>
                            <Link to="/signup">
                                <Button variant="outline" size="lg" className="w-full sm:w-auto">Create Account</Button>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </MainLayout>
    );
};

export default Home;
