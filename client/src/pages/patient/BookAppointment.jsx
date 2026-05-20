import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import PatientSidebar from '../../components/layout/PatientSidebar';
import Topbar from '../../components/layout/Topbar';
import useAuthStore from '../../store/useAuthStore';
import '../../styles/components/BookAppointment.css';

export default function BookAppointment() {
    const { user } = useAuthStore();
    const navigate = useNavigate();

    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        doctorId: '',
        scheduledAt: '',
        reason: '',
    });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fetchError, setFetchError] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await api.get('/doctors');
                setDoctors(res.data.doctors || []);
            } catch (err) {
                setFetchError('Could not load doctors. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    const handleSelectDoctor = (doctor) => {
        if (doctor.availabilityStatus === 'offline') return;
        setSelectedDoctor(doctor);
        setFormData({ ...formData, doctorId: doctor._id });
        setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            await api.post('/appointments', formData);
            setSuccess(true);
            setTimeout(() => navigate('/patient/appointments'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to book appointment. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const statusColor = (status) => {
        if (status === 'online') return '#10B981';
        if (status === 'busy') return '#F59E0B';
        return '#EF4444';
    };

    const statusLabel = (status) => {
        if (status === 'online') return 'Available now';
        if (status === 'busy') return 'Busy';
        return 'Unavailable';
    };

    // Success Screen
    if (success) {
        return (
            <div className="book-appointment-container">
                <PatientSidebar />
                <div className="main-content">
                    <div className="success-screen">
                        <div className="success-icon">✓</div>
                        <h2>Appointment Booked Successfully!</h2>
                        <p>Redirecting to your appointments...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="book-appointment-container">
            <PatientSidebar />
            <div className="main-content">
                <Topbar title="Book an appointment" userName={user?.name} />

                <div className="book-content">
                    {/* Step Indicator */}
                    <div className="step-indicator">
                        {['Choose doctor', 'Date and time', 'Confirm'].map((label, i) => (
                            <div key={i} className="step-item">
                                <div className={`step-circle ${step > i + 1 ? 'completed' : step === i + 1 ? 'active' : ''}`}>
                                    {step > i + 1 ? '✓' : i + 1}
                                </div>
                                <span className="step-label">{label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Step 1: Choose Doctor */}
                    {step === 1 && (
                        <div className="step-content">
                            <h2>Select a doctor</h2>
                            {loading ? (
                                <p className="loading-text">Loading doctors...</p>
                            ) : fetchError ? (
                                <div className="error-message">{fetchError}</div>
                            ) : (
                                <div className="doctors-list">
                                    {doctors.map((doctor) => (
                                        <div
                                            key={doctor._id}
                                            className={`doctor-option ${doctor.availabilityStatus === 'offline' ? 'disabled' : ''}`}
                                            onClick={() => handleSelectDoctor(doctor)}
                                        >
                                            <div className="doctor-avatar">
                                                {doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                            </div>
                                            <div className="doctor-info">
                                                <div className="doctor-name">{doctor.name}</div>
                                                <div className="doctor-specialty">{doctor.specialty}</div>
                                            </div>
                                            <div className="doctor-status">
                                                <span className="status-dot" style={{ background: statusColor(doctor.availabilityStatus) }} />
                                                {statusLabel(doctor.availabilityStatus)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Step 2: Date & Time */}
                    {step === 2 && (
                        <div className="step-content">
                            <h2>Select date and time</h2>
                            <p className="selected-doctor">
                                Booking with <strong>{selectedDoctor?.name}</strong>
                            </p>

                            <div className="form-group">
                                <label>Date and Time</label>
                                <input
                                    type="datetime-local"
                                    value={formData.scheduledAt}
                                    onChange={(e) => setFormData({ ...formData, scheduledAt: e.target.value })}
                                    min={new Date().toISOString().slice(0, 16)}
                                    className="form-input"
                                />
                            </div>

                            <div className="button-group">
                                <button type="button" onClick={() => setStep(1)} className="btn-secondary">
                                    Back
                                </button>
                                <button 
                                    onClick={() => formData.scheduledAt && setStep(3)}
                                    disabled={!formData.scheduledAt}
                                    className="btn-primary"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Confirm */}
                    {step === 3 && (
                        <form onSubmit={handleSubmit} className="step-content">
                            <h2>Confirm your booking</h2>

                            <div className="summary-card">
                                <div className="summary-title">Appointment Summary</div>
                                <p><strong>Doctor:</strong> {selectedDoctor?.name}</p>
                                <p><strong>Specialty:</strong> {selectedDoctor?.specialty}</p>
                                <p><strong>Date & Time:</strong> {new Date(formData.scheduledAt).toLocaleString()}</p>
                            </div>

                            {error && <div className="error-message">{error}</div>}

                            <div className="form-group">
                                <label>Reason for visit</label>
                                <textarea
                                    value={formData.reason}
                                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                    placeholder="Briefly describe your symptoms or reason..."
                                    required
                                    rows={4}
                                    className="form-input"
                                />
                            </div>

                            <div className="button-group">
                                <button type="button" onClick={() => setStep(2)} className="btn-secondary">
                                    Back
                                </button>
                                <button type="submit" disabled={submitting} className="btn-primary">
                                    {submitting ? 'Booking...' : 'Confirm booking'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}