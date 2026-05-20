import { NavLink, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/useAuthStore';
import AvatarCircle from '../shared/AvatarCircle';
import '../../styles/components/DoctorSidebar.css';

const doctorLinks = [
    { to: '/doctor/dashboard', label: 'Dashboard' },
    { to: '/doctor/appointments', label: 'Appointments' },
    { to: '/doctor/patients', label: 'My Patients' },
    { to: '/doctor/schedule', label: 'Schedule' },
    { to: '/doctor/prescriptions', label: 'Prescriptions' },
];

export default function DoctorSidebar() {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="doctor-sidebar">
            {/* Logo */}
            <div className="sidebar-logo">
                <div className="logo-icon">VS</div>
                <span className="logo-text">VitalSync</span>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                {doctorLinks.map(({ to, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>

            {/* User Section */}
            <div className="sidebar-user">
                <div className="user-info">
                    <AvatarCircle name={user?.name || ''} size={32} />
                    <div className="user-details">
                        <div className="user-name">{user?.name}</div>
                        <div className="user-role">Doctor</div>
                    </div>
                </div>

                <button onClick={handleLogout} className="signout-btn">
                    Sign out
                </button>
            </div>
        </div>
    );
}