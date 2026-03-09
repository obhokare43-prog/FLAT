import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Users, Globe, Award, CheckCircle2, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-indigo-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920" 
            alt="Architecture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-white mb-6"
          >
            Redefining the Way You <span className="text-indigo-400">Rent</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-indigo-100 max-w-3xl mx-auto leading-relaxed"
          >
            FlatStay is more than just a booking platform. We are a technology-driven community dedicated to making urban living accessible, transparent, and delightful.
          </motion.p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Founded in 2024, FlatStay was born out of a simple observation: finding a flat is often a stressful, opaque, and expensive process. We set out to change that by building a platform that puts the power back in the hands of the tenant and the owner.
              </p>
              <div className="space-y-4">
                {[
                  "Eliminate unnecessary brokerage fees",
                  "Provide 100% verified property listings",
                  "Ensure secure and transparent financial transactions",
                  "Build a community based on trust and mutual respect"
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-indigo-600 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                alt="Team working" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hidden md:block">
                <div className="text-4xl font-black text-indigo-600 mb-1">10k+</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Successful Bookings</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Values That Drive Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our culture is built on a foundation of integrity, innovation, and empathy.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Transparency First', 
                desc: 'No hidden costs, no fine print. We believe in clear communication at every step of the journey.',
                icon: <ShieldCheck className="w-8 h-8" />
              },
              { 
                title: 'User Obsessed', 
                desc: 'Every feature we build is designed to solve a real problem for our tenants and owners.',
                icon: <Heart className="w-8 h-8" />
              },
              { 
                title: 'Global Vision', 
                desc: 'While we start local, our goal is to standardize the rental experience across the globe.',
                icon: <Globe className="w-8 h-8" />
              },
            ].map((value, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet the Visionaries</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A diverse team of engineers, designers, and real estate experts.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Sarah Jenkins', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
              { name: 'David Chen', role: 'CTO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
              { name: 'Elena Rodriguez', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400' },
              { name: 'Marcus Thorne', role: 'Operations Director', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
            ].map((member, i) => (
              <div key={i} className="text-center group">
                <div className="relative mb-6 inline-block">
                  <div className="absolute inset-0 bg-indigo-600 rounded-3xl rotate-6 group-hover:rotate-12 transition-transform"></div>
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="relative w-48 h-48 object-cover rounded-3xl shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-xl font-bold text-gray-900">{member.name}</h4>
                <p className="text-indigo-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Ready to find your next home?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/flats" className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl">
              Start Browsing
            </a>
            <a href="/contact" className="bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-400 transition-all border border-indigo-400">
              Contact Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
