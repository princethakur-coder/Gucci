import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  User, 
  MapPin, 
  Package, 
  Heart, 
  Settings, 
  Calendar,
  CreditCard,
  Bell
} from 'lucide-react';

const Account = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('profile');

  const navigationItems = [
    { id: 'profile', name: 'Profile', icon: User, path: '/account' },
    { id: 'orders', name: 'Orders', icon: Package, path: '/account/orders' },
    { id: 'addresses', name: 'Addresses', icon: MapPin, path: '/account/addresses' },
    { id: 'wishlist', name: 'Wishlist', icon: Heart, path: '/account/wishlist' },
    { id: 'appointments', name: 'Appointments', icon: Calendar, path: '/account/appointments' },
    { id: 'payment', name: 'Payment Methods', icon: CreditCard, path: '/account/payment' },
    { id: 'notifications', name: 'Notifications', icon: Bell, path: '/account/notifications' },
    { id: 'settings', name: 'Settings', icon: Settings, path: '/account/settings' },
  ];

  const ProfileView = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-8"
    >
      <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
        Personal Information
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block font-body text-sm font-medium text-charcoal mb-2">
            First Name
          </label>
          <input
            type="text"
            defaultValue="Alexandra"
            className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
          />
        </div>
        <div>
          <label className="block font-body text-sm font-medium text-charcoal mb-2">
            Last Name
          </label>
          <input
            type="text"
            defaultValue="Chen"
            className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block font-body text-sm font-medium text-charcoal mb-2">
            Email
          </label>
          <input
            type="email"
            defaultValue="alexandra@example.com"
            className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block font-body text-sm font-medium text-charcoal mb-2">
            Phone
          </label>
          <input
            type="tel"
            defaultValue="+1 (555) 123-4567"
            className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
          />
        </div>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-8 bg-oxblood hover:bg-merlot text-ivory px-8 py-3 rounded-xl font-body font-medium transition-colors"
      >
        Save Changes
      </motion.button>
    </motion.div>
  );

  const OrdersView = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
          Order History
        </h2>
        <div className="space-y-4">
          {[1, 2, 3].map((order) => (
            <div key={order} className="border border-warm-gray/20 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="font-body font-medium text-charcoal">Order #AU{order.toString().padStart(6, '0')}</p>
                  <p className="font-body text-sm text-warm-gray">Placed on March {order * 5}, 2025</p>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-body text-sm">
                  Delivered
                </span>
              </div>
              <div className="flex items-center gap-4">
                <img
                  src={`https://images.pexels.com/photos/${1043474 + order}/pexels-photo-${1043474 + order}.jpeg?auto=compress&cs=tinysrgb&w=100`}
                  alt="Product"
                  className="w-16 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-body font-medium text-charcoal">Cashmere Overcoat</p>
                  <p className="font-body text-sm text-warm-gray">Size: M • Color: Navy</p>
                  <p className="font-body text-lg font-medium text-charcoal mt-1">$2,850.00</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-heading text-4xl lg:text-5xl font-light text-charcoal mb-12">
            My Account
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <nav className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <div className="space-y-2">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.id}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                          location.pathname === item.path
                            ? 'bg-oxblood text-ivory'
                            : 'text-charcoal hover:bg-warm-gray/10'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-body font-medium">{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </nav>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Routes>
                <Route path="/" element={<ProfileView />} />
                <Route path="/orders" element={<OrdersView />} />
                <Route path="/addresses" element={<div className="bg-white rounded-2xl shadow-lg p-8"><h2 className="font-heading text-2xl">Addresses</h2></div>} />
                <Route path="/wishlist" element={<div className="bg-white rounded-2xl shadow-lg p-8"><h2 className="font-heading text-2xl">Wishlist</h2></div>} />
                <Route path="/appointments" element={<div className="bg-white rounded-2xl shadow-lg p-8"><h2 className="font-heading text-2xl">Appointments</h2></div>} />
                <Route path="/payment" element={<div className="bg-white rounded-2xl shadow-lg p-8"><h2 className="font-heading text-2xl">Payment Methods</h2></div>} />
                <Route path="/notifications" element={<div className="bg-white rounded-2xl shadow-lg p-8"><h2 className="font-heading text-2xl">Notifications</h2></div>} />
                <Route path="/settings" element={<div className="bg-white rounded-2xl shadow-lg p-8"><h2 className="font-heading text-2xl">Settings</h2></div>} />
              </Routes>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Account;