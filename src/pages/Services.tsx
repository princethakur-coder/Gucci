import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HeadphonesIcon, 
  Mail, 
  Phone, 
  MessageCircle,
  Clock,
  MapPin,
  Truck,
  RotateCcw,
  Shield,
  Sparkles
} from 'lucide-react';

const Services = () => {
  const serviceFeatures = [
    {
      icon: HeadphonesIcon,
      title: 'Dedicated Client Services',
      description: 'Our expert team is available to assist with styling advice, sizing guidance, and personalized recommendations.',
      details: ['Personal styling consultations', 'Size and fit guidance', 'Product care advice', 'Order assistance'],
    },
    {
      icon: Truck,
      title: 'Complimentary Shipping',
      description: 'Enjoy free shipping on all orders over $500, with express options available for urgent deliveries.',
      details: ['Free shipping over $500', 'Express delivery available', 'International shipping', 'Order tracking'],
    },
    {
      icon: RotateCcw,
      title: 'Flexible Returns',
      description: 'Shop with confidence knowing you have 30 days to return or exchange any item in perfect condition.',
      details: ['30-day return policy', 'Easy return process', 'Free return shipping', 'Store credit or refund'],
    },
    {
      icon: Shield,
      title: 'Authenticity Guarantee',
      description: 'Every piece is guaranteed authentic and comes with our quality assurance and warranty coverage.',
      details: ['Authenticity certified', '2-year warranty', 'Quality guarantee', 'Repair services'],
    },
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak directly with our client services team',
      info: '+1 (555) 123-4567',
      hours: 'Mon-Fri: 9AM-7PM EST',
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us a detailed message and we\'ll respond within 24 hours',
      info: 'support@aurelius.com',
      hours: '24/7 Response',
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Get instant help with our live chat feature',
      info: 'Available on website',
      hours: 'Mon-Fri: 9AM-7PM EST',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-ivory py-20">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl lg:text-6xl font-light text-charcoal mb-6">
              Client Services
            </h1>
            <p className="font-body text-xl text-warm-gray max-w-3xl mx-auto leading-relaxed">
              Experience unparalleled service designed to exceed your expectations at every touchpoint
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-24">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-charcoal mb-6">
              Exceptional Service Standards
            </h2>
            <p className="font-body text-lg text-warm-gray max-w-2xl mx-auto">
              Our commitment to excellence extends beyond our products to every aspect of your experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {serviceFeatures.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-white border border-warm-gray/10 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="bg-oxblood w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-merlot transition-colors">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    
                    <h3 className="font-heading text-2xl font-medium text-charcoal mb-4">
                      {service.title}
                    </h3>
                    
                    <p className="font-body text-warm-gray mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {service.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-center gap-3 font-body text-charcoal">
                          <div className="w-1.5 h-1.5 bg-oxblood rounded-full" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-24 bg-ivory">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-charcoal mb-6">
              Get In Touch
            </h2>
            <p className="font-body text-lg text-warm-gray max-w-2xl mx-auto">
              Our client services team is here to assist you with any questions or concerns
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="bg-charcoal w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="font-heading text-xl font-medium text-charcoal mb-3">
                      {method.title}
                    </h3>
                    
                    <p className="font-body text-warm-gray mb-4 leading-relaxed">
                      {method.description}
                    </p>
                    
                    <p className="font-body font-medium text-charcoal mb-2">
                      {method.info}
                    </p>
                    
                    <p className="font-body text-sm text-warm-gray">
                      {method.hours}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-charcoal mb-6">
              Premium Services
            </h2>
            <p className="font-body text-lg text-warm-gray max-w-2xl mx-auto">
              Discover our exclusive services designed to enhance your luxury shopping experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link to="/personalization">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="bg-gradient-to-br from-oxblood to-merlot p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-white"
                >
                  <Sparkles className="h-10 w-10 mb-6" />
                  <h3 className="font-heading text-xl font-medium mb-4">
                    Personalization
                  </h3>
                  <p className="font-body opacity-90 mb-6">
                    Make it uniquely yours with custom monogramming and embossing services
                  </p>
                  <span className="font-body font-medium">Learn More →</span>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Link to="/appointments">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="bg-gradient-to-br from-charcoal to-warm-gray p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-white"
                >
                  <Clock className="h-10 w-10 mb-6" />
                  <h3 className="font-heading text-xl font-medium mb-4">
                    Private Appointments
                  </h3>
                  <p className="font-body opacity-90 mb-6">
                    Book exclusive one-on-one sessions with our styling consultants
                  </p>
                  <span className="font-body font-medium">Book Now →</span>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Link to="/stores">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="bg-gradient-to-br from-merlot to-oxblood p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-white"
                >
                  <MapPin className="h-10 w-10 mb-6" />
                  <h3 className="font-heading text-xl font-medium mb-4">
                    Store Locator
                  </h3>
                  <p className="font-body opacity-90 mb-6">
                    Find your nearest boutique and discover in-store exclusive services
                  </p>
                  <span className="font-body font-medium">Find Stores →</span>
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;