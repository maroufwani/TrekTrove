import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import AuthContext from '../context/AuthContext';
import { FiMapPin, FiCalendar, FiUsers, FiCheck, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

const TripDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDeparture, setSelectedDeparture] = useState('');
  const [numTravelers, setNumTravelers] = useState(1);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [travelers, setTravelers] = useState([{ fullName: '', dateOfBirth: '' }]);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchTripDetails();
  }, [id]);

  useEffect(() => {
    setTravelers(Array(numTravelers).fill(null).map(() => ({ fullName: '', dateOfBirth: '' })));
  }, [numTravelers]);

  const fetchTripDetails = async () => {
    try {
      const response = await api.get(`/trips/${id}`);
      setTrip(response.data);
    } catch (error) {
      toast.error('Failed to load trip details');
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = () => {
    if (!isAuthenticated) {
      toast.error('Please login to book a trip');
      navigate('/login');
      return;
    }
    if (!selectedDeparture) {
      toast.error('Please select a departure date');
      return;
    }
    setShowBookingForm(true);
  };

  const handleTravelerChange = (index, field, value) => {
    const newTravelers = [...travelers];
    newTravelers[index][field] = value;
    setTravelers(newTravelers);
  };

  const handleBooking = async () => {
    // Validate travelers
    for (let i = 0; i < travelers.length; i++) {
      if (!travelers[i].fullName || !travelers[i].dateOfBirth) {
        toast.error(`Please fill in all details for traveler ${i + 1}`);
        return;
      }
    }

    setProcessing(true);
    try {
      // In a real implementation, you would collect payment details using Stripe Elements
      // For this demo, we'll simulate a payment
      const bookingData = {
        tripId: trip._id,
        departureId: selectedDeparture,
        travelers,
        paymentMethodId: 'pm_demo_' + Date.now() // Demo payment method
      };

      const response = await api.post('/bookings', bookingData);
      toast.success('Booking successful!');
      navigate(`/booking-confirmation/${response.data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Trip not found</p>
      </div>
    );
  }

  const totalPrice = trip.currentPrice * numTravelers;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Image */}
      <div className="h-96 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl overflow-hidden mb-8 relative">
        {trip.images && trip.images.length > 0 && (
          <img
            src={trip.images[0].url}
            alt={trip.title}
            className="w-full h-full object-cover"
          />
        )}
        {trip.onSale && (
          <div className="absolute top-6 right-6 bg-red-500 text-white px-4 py-2 rounded-full text-lg font-semibold">
            {trip.saleDetails?.discountType === 'percentage' 
              ? `${trip.saleDetails.discountValue}% OFF` 
              : `$${trip.saleDetails.discountValue} OFF`}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{trip.title}</h1>
          <div className="flex items-center space-x-6 text-gray-600 mb-6">
            <span className="flex items-center">
              <FiMapPin className="mr-2" />
              {trip.destination}
            </span>
            <span className="flex items-center">
              <FiCalendar className="mr-2" />
              {trip.durationDays} Days
            </span>
            <span className="bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-semibold">
              {trip.tripType}
            </span>
          </div>

          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed">{trip.description}</p>
          </div>

          {/* Itinerary */}
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-4">Day-by-Day Itinerary</h2>
            <div className="space-y-4">
              {trip.itinerary.map((day) => (
                <div key={day.day} className="border-l-4 border-primary-600 pl-4">
                  <h3 className="font-bold text-lg mb-2">Day {day.day}: {day.title}</h3>
                  <p className="text-gray-700">{day.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Included/Not Included */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-xl font-bold mb-4 text-green-600">What's Included</h3>
              <ul className="space-y-2">
                {trip.whatsIncluded.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <FiCheck className="text-green-600 mt-1 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-4 text-red-600">What's Not Included</h3>
              <ul className="space-y-2">
                {trip.whatsNotIncluded.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <FiX className="text-red-600 mt-1 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <div className="mb-6">
              <div className="text-center mb-4">
                {trip.onSale ? (
                  <>
                    <span className="text-gray-400 line-through text-xl">
                      ${trip.originalPrice}
                    </span>
                    <div className="text-4xl font-bold text-primary-600">
                      ${trip.currentPrice}
                    </div>
                  </>
                ) : (
                  <div className="text-4xl font-bold text-primary-600">
                    ${trip.currentPrice}
                  </div>
                )}
                <p className="text-gray-600">per person</p>
              </div>

              {!showBookingForm ? (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Departure Date
                    </label>
                    <select
                      value={selectedDeparture}
                      onChange={(e) => setSelectedDeparture(e.target.value)}
                      className="input-field"
                    >
                      <option value="">Choose a date</option>
                      {trip.availableDates.map((date) => (
                        <option key={date._id} value={date._id}>
                          {new Date(date.startDate).toLocaleDateString()} - {' '}
                          {new Date(date.endDate).toLocaleDateString()}
                          {date.capacity - date.bookedSlots > 0 
                            ? ` (${date.capacity - date.bookedSlots} spots left)`
                            : ' (Sold out)'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={numTravelers}
                      onChange={(e) => setNumTravelers(parseInt(e.target.value))}
                      className="input-field"
                    />
                  </div>

                  <div className="border-t pt-4 mb-4">
                    <div className="flex justify-between mb-2">
                      <span>Price per person:</span>
                      <span className="font-semibold">${trip.currentPrice}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Number of travelers:</span>
                      <span className="font-semibold">{numTravelers}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-primary-600">${totalPrice}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleBookNow}
                    className="w-full btn-primary"
                  >
                    Book Now
                  </button>
                </>
              ) : (
                <div>
                  <h3 className="text-xl font-bold mb-4">Traveler Details</h3>
                  {travelers.map((traveler, index) => (
                    <div key={index} className="mb-4 pb-4 border-b">
                      <h4 className="font-semibold mb-2">Traveler {index + 1}</h4>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={traveler.fullName}
                        onChange={(e) => handleTravelerChange(index, 'fullName', e.target.value)}
                        className="input-field mb-2"
                      />
                      <input
                        type="date"
                        placeholder="Date of Birth"
                        value={traveler.dateOfBirth}
                        onChange={(e) => handleTravelerChange(index, 'dateOfBirth', e.target.value)}
                        className="input-field"
                      />
                    </div>
                  ))}
                  
                  <div className="border-t pt-4 mb-4">
                    <div className="text-lg font-bold flex justify-between mb-4">
                      <span>Total Amount:</span>
                      <span className="text-primary-600">${totalPrice}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleBooking}
                    disabled={processing}
                    className="w-full btn-primary mb-2"
                  >
                    {processing ? 'Processing...' : 'Confirm & Pay'}
                  </button>
                  <button
                    onClick={() => setShowBookingForm(false)}
                    className="w-full btn-secondary"
                  >
                    Back
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetail;
