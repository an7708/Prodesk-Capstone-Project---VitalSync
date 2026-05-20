    import { useEffect, useState } from 'react';
    import { useNavigate } from 'react-router-dom';
    import api from '../../api/axios';
    import useAuthStore from '../../store/useAuthStore';
    import PatientSidebar from '../../components/layout/PatientSidebar';
    import Topbar from '../../components/layout/Topbar';
    import StatCard from '../../components/shared/StatCard';
    import LoadingSpinner from '../../components/shared/LoadingSpinner';
    import AISuggest from '../../components/patient/AISuggest';
    import '../../styles/components/PatientDashboard.css';

    export default function PatientDashboard() {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [aiOpen, setAiOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
    const fetchDashboardData = async () => {
        try {
        const doctorsRes = await api.get('/doctors?limit=3');
        setDoctors(doctorsRes?.data?.doctors || []);
        } catch (err) {
        setDoctors([
            { _id: '1', name: 'Dr. A. Patel', specialty: 'General Physician', availabilityStatus: 'online' },
            { _id: '2', name: 'Dr. S. Sharma', specialty: 'Cardiologist', availabilityStatus: 'busy' },
            { _id: '3', name: 'Dr. M. Khan', specialty: 'Neurologist', availabilityStatus: 'offline' },
        ]);
        } finally {
        setStats({
            upcomingAppointments: 0,
            activePrescriptions: 0,
            lastVisit: 'No visits yet',
            lastDoctor: '',
        });
        setLoading(false);
        }
    };

    fetchDashboardData();
    }, []);
    // useEffect(() => {
    //     const fetchDashboardData = async () => {
    //     try {
    //         const doctorsRes = await api.get('/doctors?limit=3').catch(() => ({
    //         data: { doctors: [] },
    //         }));
    //         setDoctors(doctorsRes?.data?.doctors || []);
    //         setStats({
    //         upcomingAppointments: 0,
    //         activePrescriptions: 0,
    //         lastVisit: 'No visits yet',
    //         lastDoctor: '',
    //         });
    //     } catch (err) {
    //         setDoctors([
    //         { _id: '1', name: 'Dr. A. Patel', specialty: 'General Physician', availabilityStatus: 'online' },
    //         { _id: '2', name: 'Dr. S. Rao', specialty: 'Cardiologist', availabilityStatus: 'busy' },
    //         { _id: '3', name: 'Dr. M. Khan', specialty: 'Neurologist', availabilityStatus: 'offline' },
    //         ]);
    //         setStats({
    //         upcomingAppointments: 0,
    //         activePrescriptions: 0,
    //         lastVisit: 'No visits yet',
    //         lastDoctor: '',
    //         });
    //     } finally {
    //         setLoading(false);
    //     }
    //     };

    //     fetchDashboardData();
    // }, []);

    const statusColor = (s) =>
        s === 'online' ? '#10B981' : s === 'busy' ? '#F59E0B' : '#EF4444';

    const statusLabel = (s) =>
        s === 'online' ? 'Available now' : s === 'busy' ? 'Busy' : 'Unavailable';

    if (loading) {
        return (
            <div className="dashboard-container">
                <PatientSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <div className="main-content">
                    <LoadingSpinner message="Loading your dashboard..." />
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <PatientSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                <div className="main-content">
                    <Topbar
                        title="Dashboard"
                        userName={user?.name}
                        onMenuClick={() => setSidebarOpen(true)}
                    />

                <div className="dashboard-content">
                    {/* Stat Cards */}
                    <div className="stats-grid">
                        <StatCard label="Upcoming appointments" value={stats?.upcomingAppointments ?? 0} note="View schedule" />
                        <StatCard label="Active prescriptions" value={stats?.activePrescriptions ?? 0} note="Check expiry" noteColor="#D97706" />
                        <StatCard label="Last visit" value={stats?.lastVisit ?? 'No visits yet'} note={stats?.lastDoctor ?? ''} noteColor="#94A3B8" />
                    </div>

                    {/* Available Doctors */}
                    <div className="doctors-section">
                        <div className="section-header">
                            <h2>Available doctors</h2>
                        </div>

                        <div className="doctors-grid">
                            {doctors.map((doctor) => (
                                <div key={doctor._id} className="doctor-card">
                                    <div className="doctor-info">
                                        <div className="doctor-avatar">
                                            {doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                        </div>
                                        <div>
                                            <div className="doctor-name">{doctor.name}</div>
                                            <div className="doctor-specialty">{doctor.specialty}</div>
                                        </div>
                                    </div>

                                    <div className="availability">
                                        <div className="status-dot" style={{ background: statusColor(doctor.availabilityStatus) }} />
                                        <span>{statusLabel(doctor.availabilityStatus)}</span>
                                    </div>

                                    <button
                                        onClick={() => navigate('/patient/book')}
                                        disabled={doctor.availabilityStatus === 'offline'}
                                        className={`book-btn ${doctor.availabilityStatus === 'offline' ? 'disabled' : ''}`}
                                    >
                                        {doctor.availabilityStatus === 'offline' ? 'Unavailable' : 'Book appointment'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Upgrade Banner */}
                    <div className="upgrade-banner" onClick={() => navigate('/upgrade')}>
                        <div>
                            <div className="upgrade-title">Upgrade to Pro</div>
                            <div className="upgrade-subtitle">Unlock unlimited bookings, priority support and more</div>
                        </div>
                        <div className="upgrade-cta">See plans →</div>
                    </div>
                </div>
            </div>

            {/* Floating AI Button */}
            <button className="ai-float-btn" onClick={() => setAiOpen(!aiOpen)}>
                {aiOpen ? '✕' : '🩺'}
            </button>

            {/* Floating AI Panel */}
            {aiOpen && (
                <div className="ai-panel">
                    <div className="ai-panel-header">
                        <div className="ai-icon">🩺</div>
                        <div>
                            <div className="ai-title">AI Doctor Suggestion</div>
                            <div className="ai-subtitle">Describe symptoms, get a specialist recommendation</div>
                        </div>
                    </div>
                    <div className="ai-panel-content">
                        <AISuggest compact />
                    </div>
                </div>
            )}
        </div>
    );
}