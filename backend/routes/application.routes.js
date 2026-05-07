const express = require('express');
const router = express.Router();
const {
  submitApplication, getApplications, getApplicationById,
  updateApplicationStatus, trackApplication
} = require('../controllers/application.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

// Public routes
router.post('/', submitApplication);
router.get('/track/:applicationId', trackApplication);

// Private routes
router.get('/', authenticate, getApplications);
router.get('/:id', authenticate, getApplicationById);
router.put('/:id/status', authenticate, authorize('admin'), updateApplicationStatus);

module.exports = router;
