import React from 'react';
import { Link } from 'react-router-dom';
import { Flat } from '../../types';
import { MapPin, IndianRupee, BedDouble, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface FlatCardProps {
  flat: Flat;
  key?: React.Key;
}

export default function FlatCard({ flat }: FlatCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all group"
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={flat.imageUrl} 
          alt={flat.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm">
          {flat.bhk} BHK
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center text-gray-400 text-xs mb-2">
          <MapPin className="w-3 h-3 mr-1" />
          <span>{flat.location}</span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{flat.title}</h3>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Price</span>
            <div className="flex items-center text-indigo-600 font-bold text-xl">
              <IndianRupee className="w-4 h-4" />
              <span>{flat.price.toLocaleString()}</span>
              <span className="text-xs text-gray-400 font-normal ml-1">/ month</span>
            </div>
          </div>
          
          <Link 
            to={`/flats/${flat.id}`}
            className="bg-gray-50 p-3 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
