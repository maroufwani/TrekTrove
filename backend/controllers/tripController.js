import Trip from '../models/Trip.js';
import Sale from '../models/Sale.js';

// Helper function to calculate trip price with sale
const calculatePriceWithSale = async (trip) => {
  if (trip.saleId) {
    const sale = await Sale.findById(trip.saleId);
    if (sale && sale.isCurrentlyActive()) {
      let discountedPrice = trip.basePrice;
      if (sale.discountType === 'percentage') {
        discountedPrice = trip.basePrice - (trip.basePrice * sale.discountValue / 100);
      } else {
        discountedPrice = trip.basePrice - sale.discountValue;
      }
      return {
        originalPrice: trip.basePrice,
        currentPrice: Math.max(0, discountedPrice),
        onSale: true,
        saleDetails: {
          name: sale.name,
          discountType: sale.discountType,
          discountValue: sale.discountValue
        }
      };
    }
  }
  return {
    originalPrice: trip.basePrice,
    currentPrice: trip.basePrice,
    onSale: false
  };
};

// @desc    Get all active trips
// @route   GET /api/v1/trips
// @access  Public
export const getAllTrips = async (req, res) => {
  try {
    const { destination, tripType, minPrice, maxPrice, page = 1, limit = 12 } = req.query;

    const query = { status: 'active' };

    if (destination) {
      query.destination = { $regex: destination, $options: 'i' };
    }

    if (tripType) {
      query.tripType = tripType;
    }

    if (minPrice || maxPrice) {
      query.basePrice = {};
      if (minPrice) query.basePrice.$gte = Number(minPrice);
      if (maxPrice) query.basePrice.$lte = Number(maxPrice);
    }

    const trips = await Trip.find(query)
      .populate('saleId')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Trip.countDocuments(query);

    // Calculate prices with sales
    const tripsWithPrices = await Promise.all(
      trips.map(async (trip) => {
        const pricing = await calculatePriceWithSale(trip);
        return {
          ...trip.toObject(),
          ...pricing
        };
      })
    );

    res.json({
      trips: tripsWithPrices,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get trip by ID
// @route   GET /api/v1/trips/:id
// @access  Public
export const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('saleId');

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    const pricing = await calculatePriceWithSale(trip);

    res.json({
      ...trip.toObject(),
      ...pricing
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get featured trips
// @route   GET /api/v1/trips/featured
// @access  Public
export const getFeaturedTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ status: 'active' })
      .populate('saleId')
      .limit(6)
      .sort({ createdAt: -1 });

    const tripsWithPrices = await Promise.all(
      trips.map(async (trip) => {
        const pricing = await calculatePriceWithSale(trip);
        return {
          ...trip.toObject(),
          ...pricing
        };
      })
    );

    res.json(tripsWithPrices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search trips
// @route   GET /api/v1/trips/search
// @access  Public
export const searchTrips = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ message: 'Search query required' });
    }

    const trips = await Trip.find({
      status: 'active',
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { destination: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ]
    }).populate('saleId').limit(20);

    const tripsWithPrices = await Promise.all(
      trips.map(async (trip) => {
        const pricing = await calculatePriceWithSale(trip);
        return {
          ...trip.toObject(),
          ...pricing
        };
      })
    );

    res.json(tripsWithPrices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
