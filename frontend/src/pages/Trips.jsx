import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { FiSearch, FiFilter, FiMapPin } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Trips = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    destination: searchParams.get('destination') || '',
    tripType: searchParams.get('type') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || ''
  });

  useEffect(() => {
    fetchTrips();
  }, [filters]);

  const fetchTrips = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.destination) params.append('destination', filters.destination);
      if (filters.tripType) params.append('tripType', filters.tripType);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);

      const response = await api.get(`/trips?${params.toString()}`);
      setTrips(response.data.trips);
    } catch (error) {
      toast.error('Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const clearFilters = () => {
    setFilters({
      destination: '',
      tripType: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Explore Our Trips</h1>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Destination
            </label>
            <input
              type="text"
              name="destination"
              value={filters.destination}
              onChange={handleFilterChange}
              placeholder="Search destination..."
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Trip Type
            </label>
            <select
              name="tripType"
              value={filters.tripType}
              onChange={handleFilterChange}
              className="input-field"
            >
              <option value="">All Types</option>
              <option value="Adventure">Adventure</option>
              <option value="Leisure">Leisure</option>
              <option value="Cultural">Cultural</option>
              <option value="Wildlife">Wildlife</option>
              <option value="Beach">Beach</option>
              <option value="Mountain">Mountain</option>
              <option value="City">City</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Min Price
            </label>
            <input
              type="number"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleFilterChange}
              placeholder="Min"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Price
            </label>
            <input
              type="number"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              placeholder="Max"
              className="input-field"
            />
          </div>
        </div>
        <div className="mt-4">
          <button onClick={clearFilters} className="btn-secondary">
            Clear Filters
          </button>
        </div>
      </div>

      {/* Trips Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No trips found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trips.map((trip) => (
            <Link
              key={trip._id}
              to={`/trips/${trip._id}`}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 relative">
                {trip.images && trip.images.length > 0 && (
                  <img
                    src={trip.images[0].url}
                    alt={trip.title}
                    className="w-full h-full object-cover"
                  />
                )}
                {trip.onSale && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Sale!
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-gray-800">
                  {trip.tripType}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{trip.title}</h3>
                <p className="text-gray-600 mb-2 flex items-center">
                  <FiMapPin className="mr-1" />
                  {trip.destination}
                </p>
                <p className="text-gray-600 mb-4">{trip.durationDays} Days</p>
                <div className="flex items-center justify-between">
                  <div>
                    {trip.onSale ? (
                      <>
                        <span className="text-gray-400 line-through text-sm mr-2">
                          ${trip.originalPrice}
                        </span>
                        <span className="text-2xl font-bold text-primary-600">
                          ${trip.currentPrice}
                        </span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold text-primary-600">
                        ${trip.currentPrice}
                      </span>
                    )}
                    <span className="text-gray-600 text-sm ml-1">/ person</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trips;
