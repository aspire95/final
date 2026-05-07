const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth.middleware');
const User = require('../models/User');
const Slot = require('../models/Slot');
const Application = require('../models/Application');

// @route  GET /api/admin/dashboard
// @desc   Get admin dashboard statistics
// @access Private/Admin
router.get('/dashboard', authenticate, authorize('admin'), async (req, res) => {
  try {
    const adminId = req.user._id;

    const [totalSlots, activeSlots, totalApplications, statusCounts] = await Promise.all([
      Slot.countDocuments({ createdBy: adminId }),
      Slot.countDocuments({ createdBy: adminId, status: 'active' }),
      Application.countDocuments({ slotId: { $in: (await Slot.find({ createdBy: adminId }).distinct('slotId')) } }),
      Application.aggregate([
        { $match: { slotId: { $in: await Slot.find({ createdBy: adminId }).distinct('slotId') } } },
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ])
    ]);

    const recentApplications = await Application.find({
      slotId: { $in: await Slot.find({ createdBy: adminId }).distinct('slotId') }
    })
      .populate('slot', 'slotId title date location')
      .sort({ createdAt: -1 })
      .limit(10);

    const statusMap = {};
    statusCounts.forEach(s => { statusMap[s._id] = s.count; });

    res.json({
      success: true,
      dashboard: {
        totalSlots,
        activeSlots,
        totalApplications,
        statusBreakdown: {
          submitted: statusMap['submitted'] || 0,
          under_review: statusMap['under_review'] || 0,
          approved: statusMap['approved'] || 0,
          rejected: statusMap['rejected'] || 0,
          completed: statusMap['completed'] || 0
        },
        recentApplications
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Dashboard error.', error: error.message });
  }
});

// @route  GET /api/admin/applications
// @desc   Get all applications across admin's slots
// @access Private/Admin
router.get('/applications', authenticate, authorize('admin'), async (req, res) => {
  try {
    const adminId = req.user._id;
    const { status, slotId, page = 1, limit = 20 } = req.query;

    const adminSlots = await Slot.find({ createdBy: adminId }).distinct('slotId');
    const query = { slotId: { $in: adminSlots } };

    if (status) query.status = status;
    if (slotId) query.slotId = slotId.toUpperCase();

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Application.countDocuments(query);
    const applications = await Application.find(query)
      .populate('slot', 'slotId title date startTime endTime location')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({ success: true, total, pages: Math.ceil(total / parseInt(limit)), applications });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error.', error: error.message });
  }
});

module.exports = router;
