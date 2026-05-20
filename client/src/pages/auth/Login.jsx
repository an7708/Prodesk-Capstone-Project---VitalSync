    import { useState } from 'react';
    import { Link, useNavigate } from 'react-router-dom';
    import { useForm } from 'react-hook-form';
    import { zodResolver } from '@hookform/resolvers/zod';
    import api from '../../api/axios';
    import useAuthStore from '../../store/useAuthStore';
    import { loginSchema } from '../../utils/validators';
    import './Login.css';

    export default function Login() {
    const navigate = useNavigate();
    const login = useAuthStore((s) => s.login);
    const [role, setRole] = useState('patient');
    const [serverError, setServerError] = useState('');

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data) => {
        setServerError('');
        console.log("🔄 Login attempt started");

    try {
        const res = await api.post('/auth/login', { 
            email: data.email, 
            password: data.password, 
            role 
        });
        console.log("Login Successful Response:", res.data);

        login(res.data.user, res.data.token);
        const userRole = res.data.user?.role || role;
        console.log("Navigating to:", `/${userRole}/dashboard`);
        navigate(`/${userRole}/dashboard`);

    } catch (err) {
        console.error(" Login Failed:", err.response?.data || err);
        setServerError(err.response?.data?.message || 'Login failed');
    }
};

    return (
    <div className="login-container">
            <div className="login-card">
                <h1 className="login-title">Welcome back</h1>
                <p className="login-subtitle">Sign in to your VitalSync account</p>

                <div className="role-buttons">
                    {['patient', 'doctor'].map((r) => (
                        <button
                            key={r}
                            type="button"
                            onClick={() => setRole(r)}
                            className={`role-btn ${role === r ? 'active' : ''}`}
                        >
                            {r.charAt(0).toUpperCase() + r.slice(1)}
                        </button>
                    ))}
                </div>

                {serverError && (
                    <div className="error-message">
                        {serverError}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="login-form">
                    <div className="form-group">
                        <label className="form-label">Email address</label>
                        <input
                            {...register('email')}
                            type="email"
                            placeholder="you@example.com"
                            className={`form-input ${errors.email ? 'error' : ''}`}
                        />
                        {errors.email && <p className="error-text">{errors.email.message}</p>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            {...register('password')}
                            type="password"
                            placeholder="Enter your password"
                            className={`form-input ${errors.password ? 'error' : ''}`}
                        />
                        {errors.password && <p className="error-text">{errors.password.message}</p>}
                    </div>

                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="submit-btn"
                    >
                        {isSubmitting ? 'Signing in...' : 'Sign in to VitalSync'}
                    </button>
                </form>

                <p className="register-link">
                    Don't have an account? <Link to="/register">Create account</Link>
                </p>
            </div>
        </div>
    );
}