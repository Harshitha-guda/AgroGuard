const Claim = require('../models/Claim');

// Mock image processing function (Module 3)
const analyzeDamage = () => {
    const loss = Math.floor(Math.random() * (100 - 10 + 1) + 10); // random loss between 10% to 100%
    let report = 'Minimal damage detected.';
    if (loss > 75) report = 'Severe crop damage detected.';
    else if (loss > 40) report = 'Moderate crop damage detected.';
    
    return { estimatedLoss: loss, aiReport: report };
};

const createClaim = async (req, res) => {
    try {
        const { cropType, location, dateOfDamage, description } = req.body;
        
        let imagePath = '';
        if (req.file) {
            imagePath = `/${req.file.path.replace(/\\/g, '/')}`; // handle windows path separators
        } else {
            return res.status(400).json({ message: 'Damage image is required' });
        }

        const analysis = analyzeDamage();

        const claim = new Claim({
            farmer: req.user._id,
            cropType,
            location,
            dateOfDamage,
            description,
            imagePath,
            damageAnalysis: analysis
        });

        const createdClaim = await claim.save();
        res.status(201).json(createdClaim);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getFarmerClaims = async (req, res) => {
    try {
        const claims = await Claim.find({ farmer: req.user._id }).sort({ createdAt: -1 });
        res.json(claims);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createClaim, getFarmerClaims };
