const express = require('express');
const router = express.Router();
const {
  createSlot, getAllSlots, getAllSlotsAdmin, getSlotById,
  updateSlot, deleteSlot, getSlotApplications
} = require('../controllers/slot.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

// Public routes
router.get('/', getAllSlots);
router.get('/:id', getSlotById);

// Admin routes
router.post('/', authenticate, authorize('admin'), createSlot);
router.get('/admin/my-slots', authenticate, authorize('admin'), getAllSlotsAdmin);
router.put('/:id', authenticate, authorize('admin'), updateSlot);
router.delete('/:id', authenticate, authorize('admin'), deleteSlot);
router.get('/:id/applications', authenticate, authorize('admin'), getSlotApplications);

module.exports = router;
