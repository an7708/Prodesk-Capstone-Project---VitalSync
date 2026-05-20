import { useState } from 'react';
import DoctorSidebar from '../../components/layout/DoctorSidebar';
import Topbar from '../../components/layout/Topbar';
import '../../../styles/components/DoctorSchedule.css';

export default function DoctorSchedule() {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    return (
        <div className="doctor-schedule-container">
            <DoctorSidebar />
            <div className="main-content">
                <Topbar title="Schedule" userName="Dr. Sharma" />

                <div className="schedule-content">
                    <div className="schedule-header">
                        <h2>My Schedule</h2>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="date-picker"
                        />
                    </div>

                    <div className="schedule-grid">
                        {/* Add your schedule slots here */}
                        <div className="no-slots">
                            No slots scheduled for this day.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}