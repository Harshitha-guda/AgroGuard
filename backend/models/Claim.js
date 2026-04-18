const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    cropType: { type: String, required: true },
    location: { type: String, required: true },
    dateOfDamage: { type: Date, required: true },
    description: { type: String, required: true },
    imagePath: { type: String, required: true },
    damageAnalysis: {
        estimatedLoss: { type: Number, default: 0 },
        aiReport: { type: String, default: 'Pending AI Analysis' }
    },
    status: {
        type: String,
        enum: ['submitted', 'under review', 'approved', 'rejected'],
        default: 'submitted'
    },
    adminComments: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Claim', claimSchema);
