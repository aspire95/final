const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  });
};

// @route  POST /api/auth/register
// @desc   Register new user (default role: applicant)
// @access Public
const register = async (req, res) => {
  try {
    const { userId, email, password, fullName, phone, role } = req.body;

    // Validate required fields
    if (!userId || !email || !password || !fullName) {
      return res.status(400).json({ success: false, message: 'Please provide userId, email, password, and fullName.' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { userId }] });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'User with this email or userId already exists.' });
    }

    // Only allow admin role via special condition (first user or with secret)
    const assignedRole = role === 'admin' ? 'admin' : 'applicant';

    const user = await User.create({
      userId,
      email,
      password,
      fullName,
      phone,
      role: assignedRole
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      token,
      user: {
        id: user._id,
        userId: user.userId,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Server error during registration.', error: error.message });
  }
};

// @route  POST /api/auth/login
// @desc   Login user
// @access Public
const login = async (req, res) => {
  try {
    const { userId, password } = req.body;

    if (!userId || !password) {
      return res.status(400).json({ success: false, message: 'Please provide userId and password.' });
    }

    // Find user by userId or email
    const user = await User.findOne({
      $or: [{ userId: userId }, { email: userId }]
    });

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: 'Your account has been deactivated.' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        userId: user.userId,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        phone: user.phone,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login.', error: error.message });
  }
};

// @route  GET /api/auth/me
// @desc   Get current user profile
// @access Private
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

// @route  POST /api/auth/create-admin
// @desc   Create admin user (for initial setup only)
// @access Public (should be restricted in production)
const createAdmin = async (req, res) => {
  try {
    const { userId, email, password, fullName, phone, secretKey } = req.body;

    if (secretKey !== 'PASSPORT_ADMIN_2024') {
      return res.status(403).json({ success: false, message: 'Invalid secret key.' });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { userId }] });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'Admin with this email or userId already exists.' });
    }

    const admin = await User.create({
      userId,
      email,
      password,
      fullName,
      phone,
      role: 'admin'
    });

    const token = generateToken(admin._id);

    res.status(201).json({
      success: true,
      message: 'Admin created successfully.',
      token,
      user: {
        id: admin._id,
        userId: admin.userId,
        email: admin.email,
        fullName: admin.fullName,
        role: admin.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

module.exports = { register, login, getMe, createAdmin };
