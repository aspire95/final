const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const applicationSchema = new mongoose.Schema({
  applicationId: {
    type: String,
    unique: true,
    default: () => 'APP-' + uuidv4().split('-')[0].toUpperCase() + '-' + Date.now().toString().slice(-6)
  },
  // Slot reference
  slot: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Slot',
    required: [true, 'Slot is required']
  },
  slotId: {
    type: String,
    required: true
  },
  // Applicant personal information
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
    required: [true, 'Gender is required']
  },
  nationality: {
    type: String,
    required: [true, 'Nationality is required'],
    trim: true
  },
  address: {
    street: { type: String, trim: true },
    city: { type: String, trim: true },
    state: { type: String, trim: true },
    pincode: { type: String, trim: true },
    country: { type: String, trim: true, default: 'India' }
  },
  // Passport/Document information
  passportType: {
    type: String,
    required: [true, 'Passport type is required'],
    enum: ['Regular', 'Official', 'Diplomatic', 'Emergency Certificate', 'Travel Document']
  },
  passportNumber: {
    type: String,
    trim: true,
    uppercase: true
  },
  documentType: {
    type: String,
    required: [true, 'Document type is required']
  },
  // Receipt & Payment information
  receiptNumber: {
    type: String,
    required: [true, 'Receipt number is required'],
    trim: true,
    uppercase: true
  },
  feesPaid: {
    type: Number,
    required: [true, 'Fees paid amount is required'],
    min: 0
  },
  paymentMode: {
    type: String,
    enum: ['Online', 'Challan', 'DD', 'Card', 'UPI'],
    required: [true, 'Payment mode is required']
  },
  paymentDate: {
    type: Date,
    required: [true, 'Payment date is required']
  },
  // Application metadata
  status: {
    type: String,
    enum: ['submitted', 'under_review', 'approved', 'rejected', 'completed'],
    default: 'submitted'
  },
  remarks: {
    type: String,
    trim: true
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for faster queries
applicationSchema.index({ applicationId: 1 });
applicationSchema.index({ slot: 1 });
applicationSchema.index({ email: 1 });
applicationSchema.index({ receiptNumber: 1 });

module.exports = mongoose.model('Application', applicationSchema);
