require('dotenv').config();
const mongoose = require('mongoose');
const AdminUser = require('../server/models/AdminUser');

(async function seedAdmin() {
  await mongoose.connect(process.env.MONGODB_URI);

  const existing = await AdminUser.findOne({ email: 'admin@abitm.edu' });
  if (!existing) {
    await AdminUser.create({
      name: 'ABITM Administrator',
      email: 'admin@abitm.edu',
      password: 'Admin@12345'
    });
    console.log('Default admin user seeded.');
  } else {
    console.log('Default admin already exists.');
  }

  await mongoose.disconnect();
})();
