import express from 'express';
import { getAllSales, getActiveSales } from '../controllers/saleController.js';

const router = express.Router();

router.get('/', getAllSales);
router.get('/active', getActiveSales);

export default router;
