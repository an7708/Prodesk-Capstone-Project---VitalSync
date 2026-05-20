import { useEffect, useState } from 'react';
import DoctorSidebar from '../../components/layout/DoctorSidebar';
import Topbar from '../../components/layout/Topbar';
import '../../styles/components/DoctorPatients.css';

export default function Patients() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch patients logic
        setPatients([]); // temporary
        setLoading(false);
    }, []);

    return (
        <div className="doctor-patients-container">
            <DoctorSidebar />
            <div className="main-content">
                <Topbar title="My Patients" userName="Dr. Sharma" />

                <div className="patients-content">
                    <h2>My Patients</h2>
                    {loading ? (
                        <p>Loading patients...</p>
                    ) : patients.length === 0 ? (
                        <div className="empty-state">No patients found yet.</div>
                    ) : (
                        <div className="patients-grid">
                            {/* Map patients here */}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}