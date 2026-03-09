import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { Flat } from '../types';
import { useAuth } from '../context/AuthContext';
import { MapPin, IndianRupee, BedDouble, CheckCircle2, ArrowLeft, Calendar, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function FlatDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [flat, setFlat] = useState<Flat | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFlat = async () => {
      try {
        const res = await api.get(`/flats/${id}`);
        setFlat(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFlat();
  }, [id]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (!bookingDate) {
      setError('Please select a booking date');
      return;
    }

    setBookingLoading(true);
    try {
      await api.post('/bookings', { flatId: id, bookingDate });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to book flat');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  if (!flat) return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">Flat not found</h2>
      <Link to="/flats" className="text-indigo-600 font-bold hover:underline">Back to listings</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/flats" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Explore
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100"
            >
              <img 
                src={flat.imageUrl} 
                alt={flat.title} 
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="bg-indigo-50 text-indigo-600 px-4 py-1 rounded-full text-sm font-bold">
                    {flat.bhk} BHK
                  </span>
                  <div className="flex items-center text-gray-500 text-sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    {flat.location}
                  </div>
                </div>
                
                <h1 className="text-4xl font-bold text-gray-900 mb-6">{flat.title}</h1>
                
                <div className="prose prose-indigo max-w-none text-gray-600 mb-10">
                  <p className="text-lg leading-relaxed">{flat.description}</p>
                </div>

                <div className="border-t border-gray-100 pt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Amenities</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {flat.amenities?.split(',').map((item, i) => (
                      <div key={i} className="flex items-center space-x-3 text-gray-700 bg-gray-50 p-4 rounded-2xl">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        <span className="font-medium">{item.trim()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar - Booking Form */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 sticky top-24"
            >
              <div className="mb-8">
                <span className="text-sm text-gray-500 uppercase tracking-wider font-bold">Price per month</span>
                <div className="flex items-baseline text-indigo-600 mt-1">
                  <IndianRupee className="w-6 h-6" />
                  <span className="text-4xl font-black">{flat.price.toLocaleString()}</span>
                  <span className="text-gray-400 ml-2">/ month</span>
                </div>
              </div>

              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Select Move-in Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="date" 
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

                <button 
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25 disabled:opacity-50"
                >
                  {bookingLoading ? 'Processing...' : user ? 'Book This Flat' : 'Login to Book'}
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                <div className="flex items-center space-x-3 text-sm text-gray-500">
                  <ShieldCheck className="w-5 h-5 text-indigo-500" />
                  <span>Secure booking process</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-500">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                  <span>Verified property & owner</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
