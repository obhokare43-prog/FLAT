import { useState, useEffect } from 'react';
import api from '../services/api';
import { Booking } from '../types';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Calendar, MapPin, IndianRupee, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function UserDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/user');
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-emerald-600 bg-emerald-50';
      case 'cancelled': return 'text-red-600 bg-red-50';
      default: return 'text-amber-600 bg-amber-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">Welcome back, {user?.name}</h1>
            <p className="text-gray-600 text-lg">Manage your bookings and property visits.</p>
          </div>
          <div className="flex items-center space-x-4 bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
            <div className="bg-indigo-600 w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total</span>
                </div>
                <div className="text-3xl font-black text-gray-900">{bookings.length}</div>
                <div className="text-sm text-gray-500 mt-1">Total Bookings</div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Confirmed</span>
                </div>
                <div className="text-3xl font-black text-gray-900">
                  {bookings.filter(b => b.status === 'confirmed').length}
                </div>
                <div className="text-sm text-gray-500 mt-1">Active Rentals</div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-amber-50 p-3 rounded-2xl text-amber-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Pending</span>
                </div>
                <div className="text-3xl font-black text-gray-900">
                  {bookings.filter(b => b.status === 'pending').length}
                </div>
                <div className="text-sm text-gray-500 mt-1">Awaiting Approval</div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Booking History</h2>
                <div className="text-sm font-medium text-indigo-600 bg-indigo-50 px-4 py-1 rounded-full">
                  Showing {bookings.length} items
                </div>
              </div>
              
              {bookings.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {bookings.map((booking) => (
                    <motion.div 
                      key={booking.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-8 group hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="relative w-full md:w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
                          <div className="absolute inset-0 bg-indigo-600/10 group-hover:bg-transparent transition-colors"></div>
                          <Calendar className="absolute inset-0 m-auto w-10 h-10 text-indigo-600 opacity-20" />
                          <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold text-indigo-600">
                            ID #{booking.id}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-2xl font-black text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">{booking.flatTitle}</h3>
                          <div className="flex flex-wrap gap-y-3 gap-x-6 text-sm text-gray-500">
                            <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-xl">
                              <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
                              {booking.location}
                            </div>
                            <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-xl">
                              <Calendar className="w-4 h-4 mr-2 text-indigo-500" />
                              Move-in: {new Date(booking.bookingDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                            </div>
                            <div className="flex items-center bg-indigo-50 px-3 py-1.5 rounded-xl font-bold text-indigo-600">
                              <IndianRupee className="w-4 h-4 mr-1" />
                              {booking.price?.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between lg:justify-end gap-4 pt-6 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                        <div className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-black capitalize ${getStatusColor(booking.status)}`}>
                          {getStatusIcon(booking.status)}
                          <span>{booking.status}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-32 bg-white rounded-[40px] border-2 border-dashed border-gray-100">
                  <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Calendar className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">No bookings yet</h3>
                  <p className="text-gray-500 max-w-xs mx-auto mb-8">You haven't booked any flats yet. Start exploring our premium collection now!</p>
                  <a href="/flats" className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25">
                    <span>Browse Properties</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
