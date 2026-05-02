import { useState, useEffect } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import api from '../../services/api';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const AdminTrips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    destination: '',
    durationDays: '',
    tripType: 'Adventure',
    description: '',
    basePrice: '',
    whatsIncluded: '',
    whatsNotIncluded: '',
    status: 'active',
    imageUrl: '',
    itinerary: [{ day: 1, title: '', description: '' }],
    availableDates: [{ startDate: '', endDate: '', capacity: '' }]
  });

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const response = await api.get('/trips');
      setTrips(response.data.trips);
    } catch (error) {
      toast.error('Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this trip?')) {
      return;
    }

    try {
      await api.delete(`/admin/trips/${id}`);
      toast.success('Trip deleted successfully');
      fetchTrips();
    } catch (error) {
      toast.error('Failed to delete trip');
    }
  };

  const handleOpenModal = (trip = null) => {
    if (trip) {
      setEditingTrip(trip);
      setFormData({
        title: trip.title,
        destination: trip.destination,
        durationDays: trip.durationDays,
        tripType: trip.tripType,
        description: trip.description,
        basePrice: trip.basePrice,
        whatsIncluded: trip.whatsIncluded.join(', '),
        whatsNotIncluded: trip.whatsNotIncluded.join(', '),
        status: trip.status,
        imageUrl: trip.images?.[0]?.url || '',
        itinerary: trip.itinerary.length > 0 ? trip.itinerary : [{ day: 1, title: '', description: '' }],
        availableDates: trip.availableDates.length > 0 ? trip.availableDates.map(d => ({
          startDate: d.startDate?.split('T')[0],
          endDate: d.endDate?.split('T')[0],
          capacity: d.capacity
        })) : [{ startDate: '', endDate: '', capacity: '' }]
      });
    } else {
      setEditingTrip(null);
      setFormData({
        title: '',
        destination: '',
        durationDays: '',
        tripType: 'Adventure',
        description: '',
        basePrice: '',
        whatsIncluded: '',
        whatsNotIncluded: '',
        status: 'active',
        imageUrl: '',
        itinerary: [{ day: 1, title: '', description: '' }],
        availableDates: [{ startDate: '', endDate: '', capacity: '' }]
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTrip(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleItineraryChange = (index, field, value) => {
    const newItinerary = [...formData.itinerary];
    newItinerary[index][field] = field === 'day' ? parseInt(value) : value;
    setFormData({ ...formData, itinerary: newItinerary });
  };

  const addItineraryDay = () => {
    setFormData({
      ...formData,
      itinerary: [...formData.itinerary, { day: formData.itinerary.length + 1, title: '', description: '' }]
    });
  };

  const removeItineraryDay = (index) => {
    const newItinerary = formData.itinerary.filter((_, i) => i !== index);
    setFormData({ ...formData, itinerary: newItinerary });
  };

  const handleDateChange = (index, field, value) => {
    const newDates = [...formData.availableDates];
    newDates[index][field] = field === 'capacity' ? parseInt(value) : value;
    setFormData({ ...formData, availableDates: newDates });
  };

  const addDate = () => {
    setFormData({
      ...formData,
      availableDates: [...formData.availableDates, { startDate: '', endDate: '', capacity: '' }]
    });
  };

  const removeDate = (index) => {
    const newDates = formData.availableDates.filter((_, i) => i !== index);
    setFormData({ ...formData, availableDates: newDates });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const tripData = {
        ...formData,
        durationDays: parseInt(formData.durationDays),
        basePrice: parseFloat(formData.basePrice),
        whatsIncluded: formData.whatsIncluded.split(',').map(s => s.trim()).filter(Boolean),
        whatsNotIncluded: formData.whatsNotIncluded.split(',').map(s => s.trim()).filter(Boolean),
        images: formData.imageUrl ? [{ url: formData.imageUrl, isPrimary: true }] : []
      };

      if (editingTrip) {
        await api.put(`/admin/trips/${editingTrip._id}`, tripData);
        toast.success('Trip updated successfully');
      } else {
        await api.post('/admin/trips', tripData);
        toast.success('Trip created successfully');
      }

      handleCloseModal();
      fetchTrips();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save trip');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Trips Management</h1>
          <button onClick={() => handleOpenModal()} className="btn-primary flex items-center">
            <FiPlus className="mr-2" />
            Add New Trip
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Destination</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {trips.map((trip) => (
                  <tr key={trip._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{trip.title}</td>
                    <td className="px-6 py-4">{trip.destination}</td>
                    <td className="px-6 py-4">{trip.durationDays} days</td>
                    <td className="px-6 py-4 font-semibold">${trip.basePrice}</td>
                    <td className="px-6 py-4">{trip.tripType}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        trip.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {trip.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleOpenModal(trip)}
                          className="text-yellow-600 hover:text-yellow-800"
                          title="Edit"
                        >
                          <FiEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(trip._id)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Trip Form Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full my-8">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-2xl font-bold">
                  {editingTrip ? 'Edit Trip' : 'Create New Trip'}
                </h2>
                <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
                  <FiX size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Basic Information */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Destination *</label>
                    <input
                      type="text"
                      name="destination"
                      value={formData.destination}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Days) *</label>
                    <input
                      type="number"
                      name="durationDays"
                      value={formData.durationDays}
                      onChange={handleInputChange}
                      required
                      min="1"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Trip Type *</label>
                    <select
                      name="tripType"
                      value={formData.tripType}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                    >
                      <option value="Adventure">Adventure</option>
                      <option value="Leisure">Leisure</option>
                      <option value="Cultural">Cultural</option>
                      <option value="Wildlife">Wildlife</option>
                      <option value="Beach">Beach</option>
                      <option value="Mountain">Mountain</option>
                      <option value="City">City</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Base Price ($) *</label>
                    <input
                      type="number"
                      name="basePrice"
                      value={formData.basePrice}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="input-field"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                    <input
                      type="url"
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={handleInputChange}
                      placeholder="https://example.com/image.jpg"
                      className="input-field"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      className="input-field"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      What's Included (comma-separated)
                    </label>
                    <input
                      type="text"
                      name="whatsIncluded"
                      value={formData.whatsIncluded}
                      onChange={handleInputChange}
                      placeholder="Accommodation, Meals, Transportation"
                      className="input-field"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      What's Not Included (comma-separated)
                    </label>
                    <input
                      type="text"
                      name="whatsNotIncluded"
                      value={formData.whatsNotIncluded}
                      onChange={handleInputChange}
                      placeholder="Flights, Travel Insurance, Personal Expenses"
                      className="input-field"
                    />
                  </div>
                </div>

                {/* Itinerary */}
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Itinerary</h3>
                    <button type="button" onClick={addItineraryDay} className="btn-secondary text-sm">
                      <FiPlus className="inline mr-1" /> Add Day
                    </button>
                  </div>
                  {formData.itinerary.map((day, index) => (
                    <div key={index} className="border rounded-lg p-4 mb-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-semibold">Day {day.day}</h4>
                        {formData.itinerary.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItineraryDay(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <FiX />
                          </button>
                        )}
                      </div>
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={day.title}
                          onChange={(e) => handleItineraryChange(index, 'title', e.target.value)}
                          placeholder="Day title"
                          className="input-field"
                          required
                        />
                        <textarea
                          value={day.description}
                          onChange={(e) => handleItineraryChange(index, 'description', e.target.value)}
                          placeholder="Day description"
                          rows="2"
                          className="input-field"
                          required
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Available Dates */}
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Available Dates</h3>
                    <button type="button" onClick={addDate} className="btn-secondary text-sm">
                      <FiPlus className="inline mr-1" /> Add Date
                    </button>
                  </div>
                  {formData.availableDates.map((date, index) => (
                    <div key={index} className="border rounded-lg p-4 mb-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-semibold">Departure {index + 1}</h4>
                        {formData.availableDates.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeDate(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <FiX />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Start Date</label>
                          <input
                            type="date"
                            value={date.startDate}
                            onChange={(e) => handleDateChange(index, 'startDate', e.target.value)}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">End Date</label>
                          <input
                            type="date"
                            value={date.endDate}
                            onChange={(e) => handleDateChange(index, 'endDate', e.target.value)}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Capacity</label>
                          <input
                            type="number"
                            value={date.capacity}
                            onChange={(e) => handleDateChange(index, 'capacity', e.target.value)}
                            min="1"
                            className="input-field"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
                  <button type="button" onClick={handleCloseModal} className="btn-secondary">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? 'Saving...' : editingTrip ? 'Update Trip' : 'Create Trip'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminTrips;
