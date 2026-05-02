import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import {
  getDashboardStats,
  getAllBookings,
  updateBookingStatus,
  getAllClients,
  disableUser,
  createTrip,
  updateTrip,
  deleteTrip,
  createSale,
  updateSale,
  deleteSale
} from '../controllers/adminController.js';

const router = express.Router();

// All routes require admin authentication
router.use(protect);
router.use(admin);

// Dashboard
router.get('/dashboard', getDashboardStats);

// Booking Management
router.get('/bookings', getAllBookings);
router.put('/bookings/:id', updateBookingStatus);

// Client Management
router.get('/clients', getAllClients);
router.put('/clients/:id/disable', disableUser);

// Trip Management
router.post('/trips', createTrip);
router.put('/trips/:id', updateTrip);
router.delete('/trips/:id', deleteTrip);

// Sale Management
router.post('/sales', createSale);
router.put('/sales/:id', updateSale);
router.delete('/sales/:id', deleteSale);

export default router;
