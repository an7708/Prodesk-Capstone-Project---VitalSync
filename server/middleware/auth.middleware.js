    const jwt = require('jsonwebtoken');
    const User = require('../models/User.model');

    const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Access token required'
        });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
        return res.status(401).json({
            success: false,
            message: 'User not found'
        });
        }

        if (!user.isActive) {
        return res.status(401).json({
            success: false,
            message: 'Account is deactivated'
        });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Auth Error:", error.message);
        return res.status(401).json({
        success: false,
        message: 'Invalid or expired token. Please login again.'
        });
    }
    };

    module.exports = authenticateToken;