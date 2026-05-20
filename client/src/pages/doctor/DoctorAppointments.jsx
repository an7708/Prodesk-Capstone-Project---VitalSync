import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import useAuthStore from '../../store/useAuthStore';
import DoctorSidebar from '../../components/layout/DoctorSidebar';
import Topbar from '../../components/layout/Topbar';
import StatusBadge from '../../components/shared/StatusBadge';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import '../../styles/components/DoctorAppointments.css';

export default function DoctorAppointments() {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await api.get('/appointments');
                setAppointments(res.data.appointments || res.data || []);
            } catch (err) {
                console.error("Doctor Appointments Error:", err);
                setError('Failed to load appointments.');
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    const upcoming = appointments.filter(a => a.status === 'pending' || a.status === 'confirmed');
    const past = appointments.filter(a => a.status === 'completed' || a.status === 'cancelled');

    if (loading) {
        return (
            <div className="doctor-appointments-container">
                <DoctorSidebar />
                <div className="main-content">
                    <LoadingSpinner message="Loading appointments..." />
                </div>
            </div>
        );
    }

    return (
        <div className="doctor-appointments-container">
            <DoctorSidebar />
            <div className="main-content">
                <Topbar title="Appointments" userName={user?.name} />

                <div className="appointments-content">
                    {error && <div className="error-message">{error}</div>}

                    <div className="page-header">
                        <h2>Upcoming Appointments</h2>
                    </div>

                    {upcoming.length === 0 ? (
                        <div className="empty-state">
                            No upcoming appointments.
                        </div>
                    ) : (
                        <div className="appointments-list">
                            {upcoming.map((appt) => (
                                <AppointmentCard 
                                    key={appt._id} 
                                    appointment={appt} 
                                />
                            ))}
                        </div>
                    )}

                    {past.length > 0 && (
                        <>
                            <h2 className="past-title">Past Appointments</h2>
                            <div className="appointments-list">
                                {past.map((appt) => (
                                    <AppointmentCard 
                                        key={appt._id} 
                                        appointment={appt} 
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
function AppointmentCard({ appointment, isPast }) {
    return (
        <div className={`appointment-card ${isPast ? 'past' : ''}`}>
            <div className="appointment-header">
                <div>
                    <div className="patient-name">{appointment.patientName || 'Patient'}</div>
                    <div className="appointment-time">
                        {new Date(appointment.scheduledAt).toLocaleString()}
                    </div>
                </div>
                <StatusBadge status={appointment.status} />
            </div>
            <div className="appointment-reason">{appointment.reason}</div>
        </div>
    );
}