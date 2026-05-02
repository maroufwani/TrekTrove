import Sale from '../models/Sale.js';

// @desc    Get all sales
// @route   GET /api/v1/sales
// @access  Public
export const getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find().sort({ createdAt: -1 });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get active sales
// @route   GET /api/v1/sales/active
// @access  Public
export const getActiveSales = async (req, res) => {
  try {
    const now = new Date();
    const sales = await Sale.find({
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
