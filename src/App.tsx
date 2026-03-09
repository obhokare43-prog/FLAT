import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'motion/react'; // for subtle entrance animation
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import ScrollToTop from './components/common/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Flats from './pages/Flats';
import FlatDetails from './pages/FlatDetails';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/common/ProtectedRoute';

// Social icons (using simple SVG paths – you can replace with lucide-react if preferred)
const SocialIcon = ({ path, label }: { path: string; label: string }) => (
  <a
    href="#"
    className="text-gray-400 hover:text-white transition-colors duration-200"
    aria-label={label}
  >
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d={path} />
    </svg>
  </a>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col font-sans">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* All routes remain exactly the same */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/flats" element={<Flats />} />
              <Route path="/flats/:id" element={<FlatDetails />} />
              
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute role="user">
                    <UserDashboard />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute role="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              
              <Route path="*" element={
                <div className="min-h-[60vh] flex flex-col items-center justify-center">
                  <h1 className="text-6xl font-black text-indigo-600 mb-4">404</h1>
                  <p className="text-xl text-gray-600 mb-8">Oops! Page not found.</p>
                  <a href="/" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold">Go Home</a>
                </div>
              } />
            </Routes>
          </main>

          {/* ===== MODERNIZED FOOTER ===== */}
          <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 pt-16 pb-8 overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
            
            {/* Animated gradient orb (optional) */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              {/* Main footer content with fade-up animation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gray-800"
              >
                {/* Brand column */}
                <div className="col-span-1 md:col-span-1">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg shadow-lg">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <span className="text-xl font-bold text-white">FlatStay</span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Find your perfect flat with ease. Trusted by thousands of happy tenants.
                  </p>
                  {/* Social icons */}
                  <div className="flex space-x-4 mt-6">
                    <SocialIcon
                      path="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.99h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.99C18.343 21.128 22 16.991 22 12z"
                      label="Facebook"
                    />
                    <SocialIcon
                      path="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .858.33 1.78.744 2.28.082.1.094.186.069.287-.076.316-.245.995-.28 1.134-.043.183-.143.222-.334.134-1.248-.58-2.03-2.408-2.03-3.874 0-3.154 2.292-6.052 6.61-6.052 3.47 0 6.17 2.473 6.17 5.78 0 3.45-2.175 6.227-5.194 6.227-1.014 0-1.968-.527-2.292-1.15l-.624 2.378c-.225.868-.834 1.957-1.24 2.62.934.29 1.926.446 2.956.446 5.523 0 10-4.477 10-10S17.523 2 12 2z"
                      label="Twitter"
                    />
                    <SocialIcon
                      path="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.66-.34 2.5-.34.85 0 1.7.12 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48C19.14 20.16 22 16.42 22 12c0-5.52-4.48-10-10-10z"
                      label="GitHub"
                    />
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                  <ul className="space-y-2 text-sm">
                    <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                    <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                    <li><Link to="/flats" className="hover:text-white transition-colors">Browse Flats</Link></li>
                     </ul>
                </div>

                {/* Support */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Support</h3>
                  <ul className="space-y-2 text-sm">
                   <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                  <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                    <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                  </ul>
                </div>

                {/* Newsletter / CTA */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
                  <p className="text-sm text-gray-400 mb-3">Get the latest flats and deals.</p>
                  <form className="flex">
                    <input
                      type="email"
                      placeholder="Your email"
                      className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-r-lg text-sm font-medium transition-colors"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>
              </motion.div>

              {/* Bottom bar */}
              <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p>© 2024 FlatStay Inc. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                  <Link to="/privacy" className="hover:text-gray-300 transition">Privacy</Link>
                  <Link to="/terms" className="hover:text-gray-300 transition">Terms</Link>
                  {/* <Link to="/cookies" className="hover:text-gray-300 transition">Cookies</Link> */}
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;