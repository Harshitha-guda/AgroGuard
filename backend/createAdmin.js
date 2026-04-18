const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        const adminEmail = 'admin@agroguard.com';
        const userExists = await User.findOne({ email: adminEmail });
        
        if (userExists) {
            console.log('Admin user already exists!');
            process.exit(0);
        }

        const adminUser = new User({
            name: 'System Admin',
            email: adminEmail,
            password: 'adminpassword123',
            role: 'admin',
            landDetails: 'N/A'
        });

        await adminUser.save();
        console.log('Admin user successfully created!');
        console.log('Email: admin@agroguard.com');
        console.log('Password: adminpassword123');
        
        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
