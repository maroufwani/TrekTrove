import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import api from '../../services/api';
import { FiCalendar, FiMapPin, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings/my-bookings');
      setBookings(response.data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const upcomingBookings = bookings.filter(b => b.status === 'confirmed' && new Date(b.bookingDate) > new Date());
  const pastBookings = bookings.filter(b => b.status === 'confirmed' && new Date(b.bookingDate) <= new Date());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600">Manage your trips and bookings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Bookings</h3>
          <p className="text-3xl font-bold text-primary-600">{bookings.length}</p>
        </div>
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Upcoming Trips</h3>
          <p className="text-3xl font-bold text-green-600">{upcomingBookings.length}</p>
        </div>
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Completed Trips</h3>
          <p className="text-3xl font-bold text-blue-600">{pastBookings.length}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/trips" className="btn-primary text-center">
            Browse Trips
          </Link>
          <Link to="/my-bookings" className="btn-secondary text-center">
            View All Bookings
          </Link>
          <Link to="/profile" className="btn-secondary text-center">
            Edit Profile
          </Link>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Recent Bookings</h2>
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">You haven't made any bookings yet</p>
            <Link to="/trips" className="btn-primary">
              Explore Trips
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.slice(0, 5).map((booking) => (
              <div key={booking._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold mb-2">{booking.tripId?.title}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p className="flex items-center">
                        <FiMapPin className="mr-2" />
                        {booking.tripId?.destination}
                      </p>
                      <p className="flex items-center">
                        <FiCalendar className="mr-2" />
                        {new Date(booking.bookingDate).toLocaleDateString()}
                      </p>
                      <p className="flex items-center">
                        <FiDollarSign className="mr-2" />
                        ${booking.totalAmount}
                      </p>
                    </div>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
