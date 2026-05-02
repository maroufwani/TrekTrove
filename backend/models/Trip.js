import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a trip title'],
    trim: true
  },
  destination: {
    type: String,
    required: [true, 'Please provide a destination'],
    trim: true
  },
  durationDays: {
    type: Number,
    required: [true, 'Please provide duration in days'],
    min: 1
  },
  tripType: {
    type: String,
    required: [true, 'Please provide a trip type'],
    enum: ['Adventure', 'Leisure', 'Cultural', 'Wildlife', 'Beach', 'Mountain', 'City', 'Other']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description']
  },
  basePrice: {
    type: Number,
    required: [true, 'Please provide a base price'],
    min: 0
  },
  whatsIncluded: [{
    type: String
  }],
  whatsNotIncluded: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  itinerary: [{
    day: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    }
  }],
  availableDates: [{
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    capacity: {
      type: Number,
      required: true,
      min: 1
    },
    bookedSlots: {
      type: Number,
      default: 0,
      min: 0
    }
  }],
  saleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Sale',
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Virtual for current price (considering active sales)
tripSchema.virtual('currentPrice').get(function() {
  return this.basePrice; // Will be calculated with sale in controller
});

const Trip = mongoose.model('Trip', tripSchema);

export default Trip;
