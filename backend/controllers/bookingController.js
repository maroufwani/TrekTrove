import Booking from '../models/Booking.js';
import Trip from '../models/Trip.js';
import { sendBookingConfirmation } from '../utils/emailService.js';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// @desc    Create a new booking
// @route   POST /api/v1/bookings
// @access  Private
export const createBooking = async (req, res) => {
  try {
    const { tripId, departureId, travelers, paymentMethodId } = req.body;

    // Validate trip and departure
    const trip = await Trip.findById(tripId);
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    const departure = trip.availableDates.id(departureId);
    if (!departure) {
      return res.status(404).json({ message: 'Departure not found' });
    }

    // Check availability
    const requestedSlots = travelers.length;
    if (departure.bookedSlots + requestedSlots > departure.capacity) {
      return res.status(400).json({ message: 'Not enough slots available' });
    }

    // Calculate total amount
    const totalAmount = trip.basePrice * travelers.length;

    // Process payment with Stripe
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalAmount * 100), // Convert to cents
        currency: 'usd',
        payment_method: paymentMethodId,
        confirm: true,
        automatic_payment_methods: {
          enabled: true,
          allow_redirects: 'never'
        }
      });

      // Create booking
      const booking = await Booking.create({
        userId: req.user._id,
        tripId,
        departureId,
        totalAmount,
        travelers,
        paymentDetails: {
          gateway: 'stripe',
          transactionId: paymentIntent.id,
          paymentStatus: 'completed'
        },
        status: 'confirmed'
      });

      // Update booked slots
      departure.bookedSlots += requestedSlots;
      await trip.save();

      // Populate booking details
      await booking.populate('userId tripId');

      // Send confirmation email
      try {
        await sendBookingConfirmation(booking, req.user, trip);
      } catch (emailError) {
        console.error('Failed to send booking confirmation:', emailError);
      }

      res.status(201).json(booking);
    } catch (paymentError) {
      console.error('Payment error:', paymentError);
      return res.status(400).json({ message: 'Payment failed', error: paymentError.message });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's bookings
// @route   GET /api/v1/bookings/my-bookings
// @access  Private
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('tripId')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get booking by ID
// @route   GET /api/v1/bookings/:id
// @access  Private
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('userId')
      .populate('tripId');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking or is admin
    if (booking.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel booking
// @route   PUT /api/v1/bookings/:id/cancel
// @access  Private
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking
    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    // Update booking status
    booking.status = 'cancelled';
    await booking.save();

    // Release booked slots
    const trip = await Trip.findById(booking.tripId);
    if (trip) {
      const departure = trip.availableDates.id(booking.departureId);
      if (departure) {
        departure.bookedSlots = Math.max(0, departure.bookedSlots - booking.travelers.length);
        await trip.save();
      }
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
