// // server/routes/doctor.routes.js — NEW FILE
// // This route was missing, which caused BookAppointment to fall into
// // the catch block and use fake _id: '1' data → BSONError

// const express = require('express');
// const router = express.Router();
// const protect = require('../middleware/auth.middleware');
// const { getDoctors } = require('../controllers/doctor.controller');

// // GET /api/doctors — any logged-in user can fetch the doctor list
// router.get('/', protect, getDoctors);

// module.exports = router;

const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth.middleware');
const User = require('../models/User.model');

router.get('/', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const doctors = await User.find({ role: 'doctor', isActive: true })
        .select('name email role')
        .limit(limit)
        .lean();
    
        const doctorsWithStatus = doctors.map(d => ({
        ...d,
        specialty: 'General Physician',
        availabilityStatus: 'online',
        }));

        res.status(200).json({ success: true, doctors: doctorsWithStatus });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
    });

module.exports = router;