const Slot = require('../models/Slot');
const Application = require('../models/Application');

// @route  POST /api/slots
// @desc   Create a new slot (Admin only)
// @access Private/Admin
const createSlot = async (req, res) => {
  try {
    const {
      slotId, title, date, startTime, endTime, location, address,
      totalCapacity, documentType, verificationCenter, instructions, fees, currency
    } = req.body;

    // Check if slot ID already exists
    const existingSlot = await Slot.findOne({ slotId: slotId.toUpperCase() });
    if (existingSlot) {
      return res.status(409).json({ success: false, message: 'Slot ID already exists. Please use a unique Slot ID.' });
    }

    const slot = await Slot.create({
      slotId: slotId.toUpperCase(),
      title,
      date,
      startTime,
      endTime,
      location,
      address,
      totalCapacity,
      availableSeats: totalCapacity,
      documentType,
      verificationCenter,
      instructions,
      fees,
      currency: currency || 'INR',
      createdBy: req.user._id
    });

    await slot.populate('createdBy', 'fullName userId email');

    res.status(201).json({
      success: true,
      message: 'Slot created successfully.',
      slot
    });
  } catch (error) {
    console.error('Create slot error:', error);
    res.status(500).json({ success: false, message: 'Error creating slot.', error: error.message });
  }
};

// @route  GET /api/slots
// @desc   Get all active slots (Public)
// @access Public
const getAllSlots = async (req, res) => {
  try {
    const { status, documentType, date, page = 1, limit = 10 } = req.query;
    const query = {};

    if (status) query.status = status;
    else query.status = 'active';

    if (documentType) query.documentType = documentType;
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Slot.countDocuments(query);
    const slots = await Slot.find(query)
      .populate('createdBy', 'fullName userId')
      .sort({ date: 1, startTime: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      slots
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching slots.', error: error.message });
  }
};

// @route  GET /api/slots/all (Admin - gets all including inactive)
// @access Private/Admin
const getAllSlotsAdmin = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;

    // Filter by admin's own slots
    query.createdBy = req.user._id;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Slot.countDocuments(query);
    const slots = await Slot.find(query)
      .populate('createdBy', 'fullName userId')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({ success: true, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)), slots });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching slots.', error: error.message });
  }
};

// @route  GET /api/slots/:id
// @desc   Get single slot by ID
// @access Public
const getSlotById = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id).populate('createdBy', 'fullName userId');
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found.' });
    }
    res.json({ success: true, slot });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching slot.', error: error.message });
  }
};

// @route  PUT /api/slots/:id
// @desc   Update slot (Admin only)
// @access Private/Admin
const updateSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found.' });
    }

    // Ensure admin owns this slot
    if (slot.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You can only update slots you created.' });
    }

    const allowedUpdates = ['title', 'date', 'startTime', 'endTime', 'location', 'address',
      'totalCapacity', 'documentType', 'verificationCenter', 'instructions', 'fees', 'status'];

    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        slot[field] = req.body[field];
      }
    });

    // Recalculate available seats if totalCapacity changed
    if (req.body.totalCapacity) {
      const bookedCount = await Application.countDocuments({ slot: slot._id, status: { $ne: 'rejected' } });
      slot.availableSeats = req.body.totalCapacity - bookedCount;
    }

    await slot.save();
    await slot.populate('createdBy', 'fullName userId');

    res.json({ success: true, message: 'Slot updated successfully.', slot });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating slot.', error: error.message });
  }
};

// @route  DELETE /api/slots/:id
// @desc   Delete slot (Admin only)
// @access Private/Admin
const deleteSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) return res.status(404).json({ success: false, message: 'Slot not found.' });

    if (slot.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You can only delete slots you created.' });
    }

    const applicationCount = await Application.countDocuments({ slot: slot._id });
    if (applicationCount > 0) {
      // Cancel the slot instead of deleting
      slot.status = 'cancelled';
      await slot.save();
      return res.json({ success: true, message: 'Slot has applications, so it was cancelled instead of deleted.' });
    }

    await Slot.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Slot deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting slot.', error: error.message });
  }
};

// @route  GET /api/slots/:id/applications
// @desc   Get applications for a slot (Admin only)
// @access Private/Admin
const getSlotApplications = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) return res.status(404).json({ success: false, message: 'Slot not found.' });

    if (slot.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    const applications = await Application.find({ slot: slot._id })
      .populate('submittedBy', 'fullName email')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: applications.length, slot, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching applications.', error: error.message });
  }
};

module.exports = { createSlot, getAllSlots, getAllSlotsAdmin, getSlotById, updateSlot, deleteSlot, getSlotApplications };
