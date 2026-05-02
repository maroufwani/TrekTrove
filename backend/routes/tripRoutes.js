import express from 'express';
import { getAllTrips, getTripById, getFeaturedTrips, searchTrips } from '../controllers/tripController.js';

const router = express.Router();

router.get('/', getAllTrips);
router.get('/featured', getFeaturedTrips);
router.get('/search', searchTrips);
router.get('/:id', getTripById);

export default router;
