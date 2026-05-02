import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { FiCheckCircle, FiMapPin, FiCalendar, FiUsers, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';

const BookingConfirmation = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookingDetails();
  }, [id]);

  const fetchBookingDetails = async () => {
    try {
      const response = await api.get(`/bookings/${id}`);
      setBooking(response.data);
    } catch (error) {
      toast.error('Failed to load booking details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Booking not found</p>
          <Link to="/dashboard" className="btn-primary">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
        <h1 className="text-4xl font-bold mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600">Thank you for booking with TrekTrove</p>
      </div>

      <div className="card mb-6">
        <h2 className="text-2xl font-bold mb-6">Booking Details</h2>
        
        <div className="space-y-4">
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-600">Booking ID:</span>
            <span className="font-mono font-semibold">{booking._id}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-600">Trip:</span>
            <span className="font-semibold">{booking.tripId?.title}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-600 flex items-center">
              <FiMapPin className="mr-1" />
              Destination:
            </span>
            <span className="font-semibold">{booking.tripId?.destination}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-600 flex items-center">
              <FiCalendar className="mr-1" />
              Booking Date:
            </span>
            <span className="font-semibold">{new Date(booking.bookingDate).toLocaleDateString()}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-600 flex items-center">
              <FiUsers className="mr-1" />
              Number of Travelers:
            </span>
            <span className="font-semibold">{booking.travelers?.length || 0}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-600 flex items-center">
              <FiDollarSign className="mr-1" />
              Total Amount Paid:
            </span>
            <span className="font-semibold text-primary-600 text-xl">${booking.totalAmount}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Status:</span>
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

      {booking.travelers && booking.travelers.length > 0 && (
        <div className="card mb-6">
          <h3 className="text-xl font-bold mb-4">Travelers</h3>
          <div className="space-y-3">
            {booking.travelers.map((traveler, index) => (
              <div key={index} className="border-l-4 border-primary-600 pl-4">
                <p className="font-semibold">Traveler {index + 1}</p>
                <p className="text-gray-600">{traveler.fullName}</p>
                <p className="text-sm text-gray-500">
                  DOB: {new Date(traveler.dateOfBirth).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card bg-blue-50 border-blue-200">
        <h3 className="text-lg font-bold mb-2">What's Next?</h3>
        <ul className="space-y-2 text-gray-700">
          <li>✓ A confirmation email has been sent to your registered email address</li>
          <li>✓ You can view this booking anytime in your dashboard</li>
          <li>✓ Our team will contact you 7 days before your trip departure</li>
        </ul>
      </div>

      <div className="mt-8 flex justify-center space-x-4">
        <Link to="/dashboard" className="btn-primary">
          Go to Dashboard
        </Link>
        <Link to="/trips" className="btn-secondary">
          Browse More Trips
        </Link>
      </div>
    </div>
  );
};

export default BookingConfirmation;
