import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { items } = useCart();

  const navItems = [
    { name: 'Women', href: '/women' },
    { name: 'Men', href: '/men' },
    { name: 'Bags', href: '/bags' },
    { name: 'Shoes', href: '/shoes' },
    { name: 'Accessories', href: '/accessories' },
    { name: 'Gifts', href: '/gifts' },
  ];

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <motion.header 
      className="bg-ivory border-b border-warm-gray/20 sticky top-0 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <motion.h1 
              className="font-heading text-2xl lg:text-3xl font-medium text-charcoal"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              AURELIUS
            </motion.h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="font-body text-sm font-medium text-charcoal hover:text-oxblood transition-colors duration-200 relative group"
              >
                {item.name}
                <motion.span 
                  className="absolute -bottom-1 left-0 w-0 h-px bg-oxblood group-hover:w-full transition-all duration-300"
                  layoutId="underline"
                />
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-charcoal hover:text-oxblood transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </motion.button>
            
            <Link to="/account">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 text-charcoal hover:text-oxblood transition-colors"
                aria-label="Account"
              >
                <User className="h-5 w-5" />
              </motion.button>
            </Link>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-charcoal hover:text-oxblood transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
            </motion.button>
            
            <Link to="/cart">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 text-charcoal hover:text-oxblood transition-colors relative"
                aria-label="Shopping bag"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-oxblood text-ivory text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </motion.button>
            </Link>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-charcoal"
              aria-label="Menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isSearchOpen ? 1 : 0, 
            height: isSearchOpen ? 'auto' : 0 
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden border-t border-warm-gray/20"
        >
          <div className="py-4">
            <input
              type="text"
              placeholder="Search products, collections, or brands..."
              className="w-full px-4 py-3 bg-white rounded-2xl border border-warm-gray/20 focus:outline-none focus:border-oxblood transition-colors font-body"
            />
          </div>
        </motion.div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isMenuOpen ? 1 : 0, 
            height: isMenuOpen ? 'auto' : 0 
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden border-t border-warm-gray/20"
        >
          <nav className="py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block font-body text-base font-medium text-charcoal hover:text-oxblood transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
            <div className="border-t border-warm-gray/20 pt-4 space-y-3">
              <Link to="/services" className="block font-body text-sm text-warm-gray hover:text-charcoal transition-colors">
                Services
              </Link>
              <Link to="/appointments" className="block font-body text-sm text-warm-gray hover:text-charcoal transition-colors">
                Book Appointment
              </Link>
              <Link to="/stores" className="block font-body text-sm text-warm-gray hover:text-charcoal transition-colors">
                Store Locator
              </Link>
            </div>
          </nav>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;