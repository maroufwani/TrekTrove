import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { FiSearch, FiMapPin, FiCalendar, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Home = () => {
  const [featuredTrips, setFeaturedTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedTrips();
  }, []);

  const fetchFeaturedTrips = async () => {
    try {
      const response = await api.get('/trips/featured');
      setFeaturedTrips(response.data);
    } catch (error) {
      toast.error('Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Your Adventure Awaits
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Discover amazing destinations and create unforgettable memories
            </p>
            <Link to="/trips" className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
              Explore Trips
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiMapPin className="text-primary-600 text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-2">Amazing Destinations</h3>
            <p className="text-gray-600">Explore handpicked destinations around the world</p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiCalendar className="text-primary-600 text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-2">Flexible Booking</h3>
            <p className="text-gray-600">Book your trips with ease and flexibility</p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiDollarSign className="text-primary-600 text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-2">Best Prices</h3>
            <p className="text-gray-600">Get the best value for your adventure</p>
          </div>
        </div>
      </div>

      {/* Featured Trips */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Trips</h2>
          
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredTrips.map((trip) => (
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
                        On Sale!
                      </div>
                    )}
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

          <div className="text-center mt-12">
            <Link to="/trips" className="btn-primary">
              View All Trips
            </Link>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Travelers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card">
            <p className="text-gray-600 mb-4 italic">
              "Amazing experience! The trip was well-organized and the destinations were breathtaking."
            </p>
            <p className="font-bold">- Sarah Johnson</p>
          </div>
          <div className="card">
            <p className="text-gray-600 mb-4 italic">
              "TrekTrove made booking so easy. Highly recommend for anyone looking for adventure!"
            </p>
            <p className="font-bold">- Michael Chen</p>
          </div>
          <div className="card">
            <p className="text-gray-600 mb-4 italic">
              "Best travel agency I've ever used. Professional service and incredible trips."
            </p>
            <p className="font-bold">- Emma Williams</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
