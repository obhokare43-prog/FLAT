import React from 'react';
import { motion } from 'motion/react';
import { Scale, Gavel, AlertCircle, CheckCircle, HelpCircle, Mail } from 'lucide-react';

export default function Terms() {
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
            <Scale className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl font-black mb-4">Terms of Service</h1>
            <p className="text-indigo-100 text-lg">Last updated: March 5, 2026</p>
          </div>

          {/* Content */}
          <div className="p-12 space-y-12">
            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <Gavel className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">1. Agreement to Terms</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and FlatStay (“we,” “us” or “our”), concerning your access to and use of the FlatStay website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.
              </p>
            </section>

            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">2. User Representations</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                By using the Site, you represent and warrant that:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>All registration information you submit will be true, accurate, current, and complete.</li>
                <li>You will maintain the accuracy of such information and promptly update such registration information as necessary.</li>
                <li>You have the legal capacity and you agree to comply with these Terms of Service.</li>
                <li>You are not a minor in the jurisdiction in which you reside.</li>
                <li>You will not access the Site through automated or non-human means, whether through a bot, script, or otherwise.</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">3. Prohibited Activities</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Systematically retrieve data or other content from the Site to create or compile, directly or indirectly, a collection, compilation, database, or directory without written permission from us.</li>
                <li>Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information such as user passwords.</li>
                <li>Circumvent, disable, or otherwise interfere with security-related features of the Site.</li>
                <li>Harass, annoy, intimidate, or threaten any of our employees or agents engaged in providing any portion of the Site to you.</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">4. Booking and Cancellation</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                All bookings made through the Site are subject to availability. We reserve the right to refuse any booking request. Cancellation policies vary by property and will be clearly communicated at the time of booking. Users are responsible for reviewing these policies before confirming a booking.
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
                In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
              </p>
              <div className="font-bold text-gray-900">
                FlatStay Legal Department<br />
                123 Rental Way, Suite 100<br />
                San Francisco, CA 94103<br />
                legal@flatstay.com
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
