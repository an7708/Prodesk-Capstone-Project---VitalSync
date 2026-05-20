import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import useAuthStore from '../../store/useAuthStore';
import DoctorSidebar from '../../components/layout/DoctorSidebar';
import Topbar from '../../components/layout/Topbar';
import StatCard from '../../components/shared/StatCard';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import '../../styles/components/DoctorDashboard.css';

export default function DoctorDashboard() {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctorData = async () => {
            try {
                const [statsRes, apptRes] = await Promise.all([
                    api.get('/doctors/stats').catch(() => ({ data: null })),
                    api.get('/appointments').catch(() => ({ data: { appointments: [] } })),
                ]);

                setStats(statsRes?.data || {
                    todayAppointments: 0,
                    totalPatients: 0,
                    pendingAppointments: 0
                });
                setAppointments(apptRes?.data?.appointments || []);
            } catch (err) {
                console.error("Doctor Dashboard Error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctorData();
    }, []);

    if (loading) {
        return (
            <div className="doctor-dashboard-container">
                <DoctorSidebar />
                <div className="main-content">
                    <LoadingSpinner message="Loading your dashboard..." />
                </div>
            </div>
        );
    }

    return (
        <div className="doctor-dashboard-container">
            <DoctorSidebar />

            <div className="main-content">
                <Topbar title="Doctor Dashboard" userName={user?.name} />

                <div className="dashboard-content">
                    {/* Stats Cards */}
                    <div className="stats-grid">
                        <StatCard 
                            label="Today's Appointments" 
                            value={stats?.todayAppointments ?? 0} 
                            note="View schedule" 
                        />
                        <StatCard 
                            label="Total Patients" 
                            value={stats?.totalPatients ?? 0} 
                            note="Active patients" 
                        />
                        <StatCard 
                            label="Pending Appointments" 
                            value={stats?.pendingAppointments ?? 0} 
                            note="Requires attention" 
                            noteColor="#F59E0B"
                        />
                    </div>

                    {/* Today's Appointments */}
                    <div className="section">
                        <h2>Today's Appointments</h2>
                        {appointments.length === 0 ? (
                            <div className="empty-state">
                                No appointments scheduled for today.
                            </div>
                        ) : (
                            <div className="appointments-list">
                                {/* Map appointments here */}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}