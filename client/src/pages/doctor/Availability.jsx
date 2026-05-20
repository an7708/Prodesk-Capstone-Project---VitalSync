import DoctorSidebar from '../../components/layout/DoctorSidebar';
import Topbar from '../../components/layout/Topbar';
import '../../styles/components/DoctorAvailability.css';

export default function Availability() {
    return (
        <div className="availability-container">
            <DoctorSidebar />
            <div className="main-content">
                <Topbar title="Availability" userName="Dr. Sharma" />
                <div className="availability-content">
                    <h2>Set Your Availability</h2>
                    <p>Coming soon...</p>
                </div>
            </div>
        </div>
    );
}