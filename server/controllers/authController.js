const AdminUser = require('../models/AdminUser');
const createToken = require('../utils/createToken');
const asyncHandler = require('../utils/asyncHandler');

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const admin = await AdminUser.findOne({ email });
  if (!admin) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const token = createToken({ id: admin._id, email: admin.email, name: admin.name });
  return res.json({ token, admin: { id: admin._id, name: admin.name, email: admin.email } });
});
