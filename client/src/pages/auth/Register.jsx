import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import './Register.css';

export default function Register() {
    const [serverError, setServerError] = useState('');
    const [selectedRole, setSelectedRole] = useState('patient');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setServerError('');

        try {
        const res = await api.post('/auth/register', {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            role: selectedRole,
        });

        const { token, user } = res.data;

        localStorage.setItem('vitalsync_token', token);
        localStorage.setItem('vitalsync_user', JSON.stringify(user));

        window.location.href = `/${user.role}/dashboard`;

        } catch (err) {
        setServerError(
            err.response?.data?.message || 'Registration failed. Please try again.'
        );
        } finally {
        setIsSubmitting(false);
        }
    };

    return(
    <div className="register-container">
        <div className="register-card">
            <h1 className="register-title">Create account</h1>
            <p className="register-subtitle">Join VitalSync today</p>

            {serverError && (
                <div className="error-message">
                    {serverError}
                </div>
            )}

            <div className="role-buttons">
                {['patient', 'doctor'].map((r) => (
                    <button
                        key={r}
                        type="button"
                        onClick={() => setSelectedRole(r)}
                        className={`role-btn ${selectedRole === r ? 'active' : ''}`}
                    >
                        {r.charAt(0).toUpperCase() + r.slice(1)}
                    </button>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="register-form">
                <div className="form-group">
                    <label className="form-label">Full name</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Email address</label>
                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Minimum 6 characters"
                        required
                        minLength={6}
                        className="form-input"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="submit-btn"
                >
                    {isSubmitting ? 'Creating account...' : 'Create account'}
                </button>
            </form>

            <p className="login-link">
                Already have an account?{' '}
                <Link to="/login">Sign in</Link>
            </p>
        </div>
    </div>
);
}