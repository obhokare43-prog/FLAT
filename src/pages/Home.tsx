import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Flat } from '../types';
import FlatCard from '../components/flats/FlatCard';
import { motion } from 'motion/react';
import { Search, MapPin, Building2, ArrowRight } from 'lucide-react';

export default function Home() {
  const [featuredFlats, setFeaturedFlats] = useState<Flat[]>([]);

  useEffect(() => {
    const fetchFlats = async () => {
      try {
        const res = await api.get('/flats');
        setFeaturedFlats(res.data.slice(0, 3));
      } catch (err) {
        console.error(err);
      }
    };
    fetchFlats();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero" 
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
              Find Your <span className="text-indigo-400">Perfect</span> Space to Live.
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Discover a wide range of premium flats across the most sought-after locations. Simple, secure, and seamless booking experience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/flats" 
                className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center space-x-2"
              >
                <span>Browse All Flats</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/register" 
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center"
              >
                Join Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Verified Flats', value: '500+' },
              { label: 'Happy Tenants', value: '2k+' },
              { label: 'Cities Covered', value: '25+' },
              { label: 'Support', value: '24/7' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Flats */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Properties</h2>
              <p className="text-gray-600">Handpicked flats that offer the best value and comfort.</p>
            </div>
            <Link to="/flats" className="text-indigo-600 font-bold hover:text-indigo-700 flex items-center space-x-1">
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredFlats.map((flat) => (
              <FlatCard key={flat.id} flat={flat} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose FlatStay?</h2>
            <p className="text-indigo-200 max-w-2xl mx-auto">We redefine the rental experience with transparency and technology.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Verified Listings', desc: 'Every flat on our platform is physically verified for quality and accuracy.', icon: <Building2 /> },
              { title: 'Zero Brokerage', desc: 'Connect directly with owners and save thousands on brokerage fees.', icon: <Search /> },
              { title: 'Secure Payments', desc: 'Our platform ensures your booking amount and rent payments are always safe.', icon: <MapPin /> },
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="bg-indigo-500 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-indigo-100/70 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
