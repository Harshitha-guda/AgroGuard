const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crop_insurance');

const User = require('./models/User');

async function check() {
  const user = await User.findOne({ email: 'anoushka@gmail.com' });
  console.log('User found:', user);
  process.exit(0);
}
check();
