import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'About AURELIUS',
      links: [
        { name: 'Our Story', href: '/about' },
        { name: 'Craftsmanship', href: '/craftsmanship' },
        { name: 'Sustainability', href: '/sustainability' },
        { name: 'Careers', href: '/careers' },
      ],
    },
    {
      title: 'Client Services',
      links: [
        { name: 'Contact Us', href: '/contact' },
        { name: 'Size Guide', href: '/size-guide' },
        { name: 'Care Instructions', href: '/care' },
        { name: 'Repairs', href: '/repairs' },
      ],
    },
    {
      title: 'Orders & Returns',
      links: [
        { name: 'Shipping Information', href: '/shipping' },
        { name: 'Returns & Exchanges', href: '/returns' },
        { name: 'Track Your Order', href: '/tracking' },
        { name: 'FAQ', href: '/faq' },
      ],
    },
    {
      title: 'Services',
      links: [
        { name: 'Personalization', href: '/personalization' },
        { name: 'Book Appointment', href: '/appointments' },
        { name: 'Store Locator', href: '/stores' },
        { name: 'Virtual Consultation', href: '/virtual' },
      ],
    },
  ];

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-6">
                <motion.h2 
                  className="font-heading text-2xl font-medium"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  AURELIUS
                </motion.h2>
              </Link>
              <p className="font-body text-sm text-warm-gray leading-relaxed mb-6">
                Crafting timeless luxury with uncompromising attention to detail. Each piece is a testament to exceptional artistry and refined elegance.
              </p>
              
              {/* Newsletter Signup */}
              <div className="space-y-4">
                <h3 className="font-body text-sm font-medium uppercase tracking-wide">
                  Stay Connected
                </h3>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 bg-ivory/10 border border-warm-gray/30 rounded-l-2xl font-body text-sm focus:outline-none focus:border-ivory transition-colors"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-2 bg-oxblood hover:bg-merlot text-ivory font-body text-sm font-medium rounded-r-2xl transition-colors duration-200"
                  >
                    Subscribe
                  </motion.button>
                </div>
                
                {/* Social Links */}
                <div className="flex space-x-4 pt-4">
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    className="text-warm-gray hover:text-ivory transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    className="text-warm-gray hover:text-ivory transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    className="text-warm-gray hover:text-ivory transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-body text-sm font-medium uppercase tracking-wide mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="font-body text-sm text-warm-gray hover:text-ivory transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-warm-gray/20 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/privacy"
                className="font-body text-sm text-warm-gray hover:text-ivory transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="font-body text-sm text-warm-gray hover:text-ivory transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/cookies"
                className="font-body text-sm text-warm-gray hover:text-ivory transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
            
            <div className="flex items-center space-x-6">
              <select className="bg-transparent font-body text-sm text-warm-gray border border-warm-gray/30 rounded-xl px-3 py-1 focus:outline-none focus:border-ivory">
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="CA">Canada</option>
                <option value="EU">European Union</option>
              </select>
              
              <p className="font-body text-sm text-warm-gray">
                © 2025 AURELIUS. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;