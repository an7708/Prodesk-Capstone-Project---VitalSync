    import { useState, useRef, useEffect } from 'react';
    import { useNavigate } from 'react-router-dom';
    import AvatarCircle from '../shared/AvatarCircle';
    import useAuthStore from '../../store/useAuthStore';
    import './Topbar.css';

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
        { label: 'My Appointments', action: () => navigate('/patient/appointments') },
        { label: 'Medical History',  action: () => navigate('/patient/history') },
        { label: 'Prescriptions',    action: () => navigate('/patient/prescriptions') },
        { label: 'Sign out',         action: handleLogout, danger: true },
    ];

    return (
        <div className="topbar">
        <span className="topbar-title">{title}</span>

        <div className="topbar-avatar-wrapper" ref={dropdownRef}>
            <div
            className="topbar-avatar-btn"
            onClick={() => setOpen(!open)}>
            <AvatarCircle name={userName || ''} size={32} />
            </div>

            {open && (
            <div className="topbar-dropdown">
                <div className="topbar-dropdown-header">
                <div className="topbar-dropdown-name">{userName}</div>
                <div className="topbar-dropdown-role">Patient</div>
                </div>

                {menuItems.map((item, i) => (
                <div
                    key={i}
                    className={`topbar-dropdown-item${item.danger ? ' danger' : ''}`}
                    onClick={() => { item.action(); setOpen(false); }}>
                    {item.label}
                </div>
                ))}
            </div>
            )}
        </div>
        </div>
    );
    }