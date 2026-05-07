const express = require('express');
const router = express.Router();
const { register, login, getMe, createAdmin } = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.post('/register', register);
router.post('/login', login);
router.post('/create-admin', createAdmin);
router.get('/me', authenticate, getMe);

module.exports = router;
