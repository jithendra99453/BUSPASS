const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Get User Plan (Optional if data sent on login, but good for refreshing)
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user.currentPlan);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Buy/Update Plan
router.post('/buy', async (req, res) => {
    try {
        const { userId, planDetails } = req.body; // planDetails: { startDate, expireDate, route }

        // In a real app, verify payment here.
        // For now, we assume payment was successful on frontend.

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.currentPlan = planDetails;
        await user.save();

        res.json({ message: 'Plan updated successfully', currentPlan: user.currentPlan });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
