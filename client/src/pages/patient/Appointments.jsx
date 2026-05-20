    import { useEffect, useState } from 'react';
    import { Link } from 'react-router-dom';
    import api from '../../api/axios';
    import PatientSidebar from '../../components/layout/PatientSidebar';
    import Topbar from '../../components/layout/Topbar';
    import StatusBadge from '../../components/shared/StatusBadge';
    import LoadingSpinner from '../../components/shared/LoadingSpinner';
    import useAuthStore from '../../store/useAuthStore';
    import { formatAppointmentDate } from '../../utils/formatDate';
    import '../../styles/components/Appointments.css';
    
    export default function Appointments() {
    const { user } = useAuthStore();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch all appointments when the component mounts
    useEffect(() => {
        const fetchAppointments = async () => {
        try {
            const res = await api.get('/appointments');
            setAppointments(res.data.appointments || res.data || []);
            setError('');
        } catch (err) {
            console.error("Appointments Error:", err.response?.status, err.response?.data);
            setError('Failed to load appointments.');
            if (err.response?.status === 401) {
                console.log("401 on appointments - ignoring logout");
            }
        } finally {
            setLoading(false);
        }
    };
        fetchAppointments();
    }, []);

    const handleCancel = async (appointmentId) => {
        const previousAppointments = appointments;

        setAppointments((prev) =>
        prev.map((a) =>
            a._id === appointmentId ? { ...a, status: 'cancelled' } : a
        )
        );

        try {
        await api.delete(`/appointments/${appointmentId}`);
        } catch (err) {
        setAppointments(previousAppointments);
        alert('Failed to cancel appointment. Please try again.');
        }
    };

    if (loading) {
        return (
        <div style={{ display: 'flex' }}>
            <PatientSidebar />
            <div style={{ flex: 1 }}>
            <LoadingSpinner message="Loading your appointments..." />
            </div>
        </div>
        );
    }

    const upcoming = appointments.filter((a) => a.status === 'pending' || a.status === 'confirmed');
    const past = appointments.filter((a) => a.status === 'completed' || a.status === 'cancelled');

    return (
        <div className="appointments-container">
            <PatientSidebar />
            <div className="main-content">
                <Topbar title="My appointments" userName={user?.name} />

                <div className="appointments-content">
                    {error && <div className="error-message">{error}</div>}

                    <div className="page-header">
                        <h2>Upcoming</h2>
                        <Link to="/patient/book" className="btn-primary">
                            Book new appointment
                        </Link>
                    </div>

                    {upcoming.length === 0 ? (
                        <div className="empty-state">
                            <p>No upcoming appointments.</p>
                            <Link to="/patient/book">Book your first appointment</Link>
                        </div>
                    ) : (
                        <div className="appointments-list">
                            {upcoming.map((appt) => (
                                <AppointmentCard
                                    key={appt._id}
                                    appointment={appt}
                                    onCancel={handleCancel}
                                    userRole={user?.role}
                                />
                            ))}
                        </div>
                    )}

                    {past.length > 0 && (
                        <>
                            <h2 className="past-title">Past appointments</h2>
                            <div className="appointments-list">
                                {past.map((appt) => (
                                    <AppointmentCard
                                        key={appt._id}
                                        appointment={appt}
                                        onCancel={handleCancel}
                                        userRole={user?.role}
                                        isPast
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

// Appointment Card Component
function AppointmentCard({ appointment, onCancel, userRole, isPast }) {
    const doctor = appointment.doctorId;
    const patient = appointment.patientId;
    const isCancelled = appointment.status === 'cancelled';

    return (
        <div className={`appointment-card ${isCancelled ? 'cancelled' : ''}`}>
            <div className="appointment-header">
                <div className="appointment-doctor">
                    <span className="doctor-name">
                        {userRole === 'patient' ? `Dr. ${doctor?.name}` : patient?.name}
                    </span>
                    <StatusBadge status={appointment.status} />
                </div>

                {!isPast && !isCancelled && userRole === 'patient' && (
                    <button
                        onClick={() => onCancel(appointment._id)}
                        className="cancel-btn"
                    >
                        Cancel
                    </button>
                )}
            </div>

            <div className="appointment-details">
                <div>{formatAppointmentDate(appointment.scheduledAt)} · {appointment.duration} min</div>
                <div className="appointment-reason">{appointment.reason}</div>
            </div>
        </div>
    );
}