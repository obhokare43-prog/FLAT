import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Flat, Booking } from '../types';
import { motion } from 'motion/react';
import { Plus, Trash2, Edit2, Check, X, Users, Building2, Calendar as CalendarIcon, Clock, IndianRupee, MapPin } from 'lucide-react';

export default function AdminDashboard() {
  const [flats, setFlats] = useState<Flat[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'flats' | 'bookings'>('flats');

  // Flat Form State
  const [showFlatForm, setShowFlatForm] = useState(false);
  const [editingFlat, setEditingFlat] = useState<Flat | null>(null);
  const [flatForm, setFlatForm] = useState({
    title: '', description: '', price: '', location: '', bhk: '', imageUrl: '', amenities: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [flatsRes, bookingsRes] = await Promise.all([
        api.get('/flats'),
        api.get('/bookings/admin')
      ]);
      setFlats(flatsRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFlatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingFlat) {
        await api.put(`/flats/${editingFlat.id}`, flatForm);
      } else {
        await api.post('/flats', flatForm);
      }
      setShowFlatForm(false);
      setEditingFlat(null);
      setFlatForm({ title: '', description: '', price: '', location: '', bhk: '', imageUrl: '', amenities: '' });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteFlat = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this flat?')) {
      try {
        await api.delete(`/flats/${id}`);
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const updateBookingStatus = async (id: number, status: string) => {
    try {
      await api.patch(`/bookings/${id}`, { status });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">Admin Control Panel</h1>
            <p className="text-gray-600">Manage your properties and customer bookings.</p>
          </div>
          
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100">
            <button 
              onClick={() => setActiveTab('flats')}
              className={`px-8 py-2.5 rounded-xl text-sm font-black transition-all ${activeTab === 'flats' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Properties
            </button>
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`px-8 py-2.5 rounded-xl text-sm font-black transition-all ${activeTab === 'bookings' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Bookings
            </button>
          </div>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Properties</p>
                <p className="text-2xl font-black text-gray-900">{flats.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
                <CalendarIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Confirmed Bookings</p>
                <p className="text-2xl font-black text-gray-900">{bookings.filter(b => b.status === 'confirmed').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="bg-amber-50 p-3 rounded-2xl text-amber-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Pending Requests</p>
                <p className="text-2xl font-black text-gray-900">{bookings.filter(b => b.status === 'pending').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="bg-indigo-600 p-3 rounded-2xl text-white">
                <IndianRupee className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Revenue</p>
                <p className="text-2xl font-black text-gray-900">
                  ₹{bookings.filter(b => b.status === 'confirmed').reduce((acc, b) => acc + (b.price || 0), 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {activeTab === 'flats' ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Property Listings</h2>
              <button 
                onClick={() => {setShowFlatForm(true); setEditingFlat(null);}}
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center space-x-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Flat</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {flats.map((flat) => (
                <div key={flat.id} className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-all">
                  <div className="relative h-48">
                    <img src={flat.imageUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <button 
                        onClick={() => {
                          setEditingFlat(flat);
                          setFlatForm({
                            title: flat.title, description: flat.description, price: flat.price.toString(),
                            location: flat.location, bhk: flat.bhk.toString(), imageUrl: flat.imageUrl, amenities: flat.amenities
                          });
                          setShowFlatForm(true);
                        }}
                        className="bg-white/90 backdrop-blur-sm p-2 rounded-xl text-gray-600 hover:text-indigo-600 transition-colors shadow-sm"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteFlat(flat.id)}
                        className="bg-white/90 backdrop-blur-sm p-2 rounded-xl text-gray-600 hover:text-red-600 transition-colors shadow-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-bold">
                      {flat.bhk} BHK
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-black text-gray-900 text-lg mb-1 line-clamp-1">{flat.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 flex items-center">
                      <MapPin className="w-3 h-3 mr-1" /> {flat.location}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="text-indigo-600 font-black text-xl">
                        ₹{flat.price.toLocaleString()}
                      </div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        ID #{flat.id}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Bookings</h2>
            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Customer</th>
                      <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Property</th>
                      <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Date</th>
                      <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-5">
                          <div className="flex items-center space-x-3">
                            <div className="bg-indigo-50 w-10 h-10 rounded-xl flex items-center justify-center text-indigo-600 font-bold">
                              {booking.userName.charAt(0)}
                            </div>
                            <div>
                              <div className="text-sm font-black text-gray-900">{booking.userName}</div>
                              <div className="text-xs text-gray-500">{booking.userEmail}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="text-sm text-gray-900 font-bold">{booking.flatTitle}</div>
                          <div className="text-xs text-indigo-500 font-medium">₹{booking.price?.toLocaleString()}</div>
                        </td>
                        <td className="px-8 py-5 text-sm text-gray-500 font-medium">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                        <td className="px-8 py-5">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            booking.status === 'confirmed' ? 'text-emerald-600 bg-emerald-50' : 
                            booking.status === 'cancelled' ? 'text-red-600 bg-red-50' : 'text-amber-600 bg-amber-50'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            {booking.status === 'pending' && (
                              <>
                                <button 
                                  onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                  className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
                                  title="Confirm Booking"
                                >
                                  <Check className="w-5 h-5" />
                                </button>
                                <button 
                                  onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                                  className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                                  title="Cancel Booking"
                                >
                                  <X className="w-5 h-5" />
                                </button>
                              </>
                            )}
                            {booking.status !== 'pending' && (
                              <span className="text-xs text-gray-400 font-medium italic">No actions</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}


        {/* Flat Form Modal */}
        {showFlatForm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">{editingFlat ? 'Edit Flat' : 'Add New Flat'}</h3>
                <button onClick={() => setShowFlatForm(false)} className="text-gray-400 hover:text-gray-900">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleFlatSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Title</label>
                    <input 
                      type="text" required
                      className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                      value={flatForm.title}
                      onChange={(e) => setFlatForm({...flatForm, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Location</label>
                    <input 
                      type="text" required
                      className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                      value={flatForm.location}
                      onChange={(e) => setFlatForm({...flatForm, location: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Price</label>
                    <input 
                      type="number" required
                      className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                      value={flatForm.price}
                      onChange={(e) => setFlatForm({...flatForm, price: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">BHK</label>
                    <input 
                      type="number" required
                      className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                      value={flatForm.bhk}
                      onChange={(e) => setFlatForm({...flatForm, bhk: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Image URL</label>
                  <input 
                    type="text" required
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                    value={flatForm.imageUrl}
                    onChange={(e) => setFlatForm({...flatForm, imageUrl: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Amenities (comma separated)</label>
                  <input 
                    type="text" required
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                    value={flatForm.amenities}
                    onChange={(e) => setFlatForm({...flatForm, amenities: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                  <textarea 
                    required rows={4}
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                    value={flatForm.description}
                    onChange={(e) => setFlatForm({...flatForm, description: e.target.value})}
                  />
                </div>
                
                <div className="flex justify-end space-x-4 pt-6">
                  <button 
                    type="button"
                    onClick={() => setShowFlatForm(false)}
                    className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25"
                  >
                    {editingFlat ? 'Update Flat' : 'Create Flat'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
