import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import './PatientRegister.css';

export default function PatientRegister() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        //specialization: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [serverError, setServerError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setServerError('');

        try {
            const res = await api.post('/auth/register', {
                ...formData,
                role: 'Patient'
            });

            const { token, user } = res.data;
            localStorage.setItem('vitalsync_token', token);
            localStorage.setItem('vitalsync_user', JSON.stringify(user));

            navigate('/Patient/dashboard');
        } catch (err) {
            setServerError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h1 className="register-title">Patient Registration</h1>
                <p className="register-subtitle">Join VitalSync as a Patient</p>

                {serverError && <div className="error-message">{serverError}</div>}

                <form onSubmit={handleSubmit} className="register-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Full Name"
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Patient@example.com"
                            required
                            className="form-input"
                        />
                    </div>

                    {/* <div className="form-group">
                        <label>Specialization</label>
                        <input
                            name="specialization"
                            value={formData.specialization}
                            onChange={handleChange}
                            placeholder="Cardiologist, General Physician, etc."
                            required
                            className="form-input"
                        />
                    </div> */}

                    <div className="form-group">
                        <label>Password</label>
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

                    <button type="submit" disabled={isSubmitting} className="submit-btn">
                        {isSubmitting ? 'Creating Account...' : 'Register as Patient'}
                    </button>
                </form>

                <p className="login-link">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
}