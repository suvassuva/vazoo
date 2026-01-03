import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import MainLayout from '../../components/layout/MainLayout';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const result = login(email, password);
        if (result.success) {
            if (result.user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        } else {
            setError(result.message);
        }
    };

    return (
        <MainLayout>
            <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md border border-gray-100 mt-10">
                <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Login to Vazoo</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Email Address"
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="user@vazoo.com"
                    />

                    <Input
                        label="Password"
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="••••••••"
                    />

                    {error && <div className="text-red-500 text-sm text-center">{error}</div>}

                    <Button type="submit" className="w-full">
                        Login
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-primary font-medium hover:underline">
                        Sign up
                    </Link>
                </div>

                <div className="mt-4 p-4 bg-gray-50 rounded text-xs text-gray-500">
                    <p className="font-semibold mb-1">Demo Credentials:</p>
                    <p>User: user@vazoo.com / user123</p>
                    <p>Admin: admin@vazoo.com / admin123</p>
                </div>
            </div>
        </MainLayout>
    );
};

export default Login;
