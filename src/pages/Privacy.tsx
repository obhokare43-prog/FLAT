import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileText, Bell, Mail } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50 py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-indigo-600 p-12 text-center text-white">
            <Shield className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl font-black mb-4">Privacy Policy</h1>
            <p className="text-indigo-100 text-lg">Last updated: March 5, 2026</p>
          </div>

          {/* Content */}
          <div className="p-12 space-y-12">
            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <FileText className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">1. Introduction</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                At FlatStay, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our flat booking services. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
              </p>
            </section>

            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <Eye className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">2. Collection of Your Information</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may collect information about you in a variety of ways. The information we may collect on the Site includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information, such as your age, gender, hometown, and interests, that you voluntarily give to us when you register with the Site.</li>
                <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.</li>
                <li><strong>Financial Data:</strong> Financial information, such as data related to your payment method (e.g. valid credit card number, card brand, expiration date) that we may collect when you book a flat.</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <Lock className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">3. Use of Your Information</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Create and manage your account.</li>
                <li>Process your bookings and transactions.</li>
                <li>Email you regarding your account or booking.</li>
                <li>Fulfill and manage bookings, payments, and other transactions related to the Site.</li>
                <li>Generate a personal profile about you to make future visits to the Site more personalized.</li>
                <li>Increase the efficiency and operation of the Site.</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <Bell className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">4. Disclosure of Your Information</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                We may share information we have collected about you in certain situations. Your information may be disclosed as follows:
                By Law or to Protect Rights, Business Transfers, Third-Party Service Providers, and Marketing Communications.
              </p>
            </section>

            <section className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                  <Mail className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have questions or comments about this Privacy Policy, please contact us at:
              </p>
              <div className="font-bold text-gray-900">
                FlatStay Privacy Team<br />
                123 Rental Way, Suite 100<br />
                San Francisco, CA 94103<br />
                privacy@flatstay.com
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
