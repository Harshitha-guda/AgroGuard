const Claim = require('../models/Claim');
const User = require('../models/User');
const Notification = require('../models/Notification');

const getAllClaims = async (req, res) => {
    try {
        const claims = await Claim.find().populate('farmer', 'name email landDetails').sort({ createdAt: -1 });
        res.json(claims);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getClaimById = async (req, res) => {
    try {
        const claim = await Claim.findById(req.params.id).populate('farmer', 'name email landDetails');
        if (claim) {
            res.json(claim);
        } else {
            res.status(404).json({ message: 'Claim not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateClaimStatus = async (req, res) => {
    try {
        const { status, adminComments } = req.body;
        const claim = await Claim.findById(req.params.id).populate('farmer', 'name email');

        if (claim) {
            claim.status = status || claim.status;
            claim.adminComments = adminComments || claim.adminComments;

            const updatedClaim = await claim.save();
            
            // Create real Notification
            let message = `Your claim for ${claim.cropType} has been updated to: ${status}.`;
            if (status === 'approved') message = `Good news! Your claim for ${claim.cropType} has been APPROVED.`;
            if (status === 'rejected') message = `We're sorry, your claim for ${claim.cropType} has been REJECTED.`;

            await Notification.create({
                user: claim.farmer._id,
                message: message
            });

            console.log(`[Notification] To: ${claim.farmer.email} - ${message}`);

            res.json(updatedClaim);
        } else {
            res.status(404).json({ message: 'Claim not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAllClaims, getClaimById, updateClaimStatus };
