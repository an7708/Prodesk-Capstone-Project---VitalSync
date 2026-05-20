import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AvatarCircle from '../shared/AvatarCircle';
import useAuthStore from '../../store/useAuthStore';
import '../../styles/components/Topbar.css';


export default function Topbar({ title, userName }) {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const { logout } = useAuthStore();
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { label: 'Edit Profile', action: () => navigate('/patient/profile') },
        { label: 'My Appointments', action: () => navigate('/patient/appointments') },
        { label: 'Settings', action: () => navigate('/patient/settings') },
        { label: 'Sign out', action: handleLogout, danger: true },
    ];

    return (
        <div className="topbar">
            <div className="topbar-title">{title}</div>

            <div className="topbar-right" ref={dropdownRef}>
                <div 
                    className="avatar-button"
                    onClick={() => setOpen(!open)}
                >
                    <AvatarCircle name={userName || ''} size={32} />
                </div>

                {open && (
                    <div className="dropdown-menu">
                        {/* User Info */}
                        <div className="dropdown-header">
                            <div className="user-name">{userName}</div>
                            <div className="user-role">Patient</div>
                        </div>

                        {/* Menu Items */}
                        {menuItems.map((item, i) => (
                            <div
                                key={i}
                                className={`dropdown-item ${item.danger ? 'danger' : ''}`}
                                onClick={() => { 
                                    item.action(); 
                                    setOpen(false); 
                                }}
                            >
                                {item.label}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}