const Application = require('../models/Application');
const Slot = require('../models/Slot');

// @route  POST /api/applications
// @desc   Submit an application for a slot
// @access Public (optionally authenticated)
const submitApplication = async (req, res) => {
  try {
    const {
      slotId,
      fullName, email, phone, dateOfBirth, gender, nationality,
      address,
      passportType, passportNumber, documentType,
      receiptNumber, feesPaid, paymentMode, paymentDate
    } = req.body;

    // Find the slot
    const slot = await Slot.findOne({ slotId: slotId.toUpperCase(), status: 'active' });
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found or is no longer active.' });
    }

    // Check seat availability
    if (slot.availableSeats <= 0) {
      return res.status(400).json({ success: false, message: 'No seats available for this slot.' });
    }

    // Check for duplicate receipt number for the same slot
    const duplicateReceipt = await Application.findOne({ slot: slot._id, receiptNumber: receiptNumber.toUpperCase() });
    if (duplicateReceipt) {
      return res.status(409).json({ success: false, message: 'An application with this receipt number already exists for this slot.' });
    }

    // Create the application
    const application = await Application.create({
      slot: slot._id,
      slotId: slot.slotId,
      fullName,
      email,
      phone,
      dateOfBirth,
      gender,
      nationality,
      address,
      passportType,
      passportNumber,
      documentType: documentType || slot.documentType,
      receiptNumber: receiptNumber.toUpperCase(),
      feesPaid,
      paymentMode,
      paymentDate,
      submittedBy: req.user ? req.user._id : null
    });

    // Decrement available seats
    slot.availableSeats -= 1;
    await slot.save();

    res.status(201).json({
      success: true,
      message: '✅ Application submitted successfully!',
      applicationId: application.applicationId,
      application: {
        applicationId: application.applicationId,
        fullName: application.fullName,
        email: application.email,
        slotId: application.slotId,
        passportType: application.passportType,
        receiptNumber: application.receiptNumber,
        status: application.status,
        submittedAt: application.createdAt,
        slotDetails: {
          date: slot.date,
          startTime: slot.startTime,
          endTime: slot.endTime,
          location: slot.location,
          verificationCenter: slot.verificationCenter
        }
      }
    });
  } catch (error) {
    console.error('Submit application error:', error);
    res.status(500).json({ success: false, message: 'Error submitting application.', error: error.message });
  }
};

// @route  GET /api/applications
// @desc   Get all applications (Admin) or own applications (Applicant)
// @access Private
const getApplications = async (req, res) => {
  try {
    const { status, slotId, page = 1, limit = 20 } = req.query;
    const query = {};

    if (req.user.role !== 'admin') {
      query.submittedBy = req.user._id;
    }

    if (status) query.status = status;
    if (slotId) query.slotId = slotId.toUpperCase();

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Application.countDocuments(query);
    const applications = await Application.find(query)
      .populate('slot', 'slotId title date startTime endTime location verificationCenter')
      .populate('submittedBy', 'fullName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({ success: true, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)), applications });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching applications.', error: error.message });
  }
};

// @route  GET /api/applications/:id
// @desc   Get single application by applicationId
// @access Public (by applicationId)
const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findOne({ applicationId: req.params.id })
      .populate('slot', 'slotId title date startTime endTime location verificationCenter address instructions')
      .populate('submittedBy', 'fullName email');

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    res.json({ success: true, application });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching application.', error: error.message });
  }
};

// @route  PUT /api/applications/:id/status
// @desc   Update application status (Admin only)
// @access Private/Admin
const updateApplicationStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const validStatuses = ['submitted', 'under_review', 'approved', 'rejected', 'completed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    const application = await Application.findOne({ applicationId: req.params.id });
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    application.status = status;
    if (remarks) application.remarks = remarks;
    application.reviewedBy = req.user._id;
    application.reviewedAt = new Date();
    await application.save();

    res.json({ success: true, message: 'Application status updated.', application });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating status.', error: error.message });
  }
};

// @route  GET /api/applications/track/:applicationId
// @desc   Track application by applicationId (Public)
// @access Public
const trackApplication = async (req, res) => {
  try {
    const application = await Application.findOne({ applicationId: req.params.applicationId })
      .populate('slot', 'slotId title date startTime endTime location verificationCenter');

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found. Please check your application ID.' });
    }

    res.json({
      success: true,
      application: {
        applicationId: application.applicationId,
        fullName: application.fullName,
        email: application.email,
        passportType: application.passportType,
        receiptNumber: application.receiptNumber,
        status: application.status,
        remarks: application.remarks,
        submittedAt: application.createdAt,
        slot: application.slot
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error tracking application.', error: error.message });
  }
};

module.exports = { submitApplication, getApplications, getApplicationById, updateApplicationStatus, trackApplication };
