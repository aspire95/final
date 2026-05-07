const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  slotId: {
    type: String,
    required: [true, 'Slot ID is required'],
    unique: true,
    trim: true,
    uppercase: true
  },
  title: {
    type: String,
    required: [true, 'Slot title is required'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Date is required']
  },
  startTime: {
    type: String,
    required: [true, 'Start time is required']
  },
  endTime: {
    type: String,
    required: [true, 'End time is required']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  totalCapacity: {
    type: Number,
    required: [true, 'Total capacity is required'],
    min: [1, 'Capacity must be at least 1']
  },
  availableSeats: {
    type: Number,
    required: true
  },
  documentType: {
    type: String,
    required: [true, 'Document type is required'],
    enum: ['Passport', 'Travel Document', 'Emergency Certificate', 'Both Passport and Travel Document']
  },
  verificationCenter: {
    type: String,
    required: [true, 'Verification center is required'],
    trim: true
  },
  instructions: {
    type: String,
    trim: true
  },
  fees: {
    type: Number,
    required: [true, 'Fees amount is required'],
    min: 0
  },
  currency: {
    type: String,
    default: 'INR'
  },
  status: {
    type: String,
    enum: ['active', 'closed', 'cancelled', 'completed'],
    default: 'active'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Auto-set availableSeats before save
slotSchema.pre('save', function (next) {
  if (this.isNew) {
    this.availableSeats = this.totalCapacity;
  }
  next();
});

// Virtual for booked seats
slotSchema.virtual('bookedSeats').get(function () {
  return this.totalCapacity - this.availableSeats;
});

module.exports = mongoose.model('Slot', slotSchema);
