import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Calendar,
  Navigation,
  Store,
  Mail,
  ExternalLink
} from 'lucide-react';

const StoreLocator = () => {
  const [selectedStore, setSelectedStore] = useState<number | null>(null);
  const [searchLocation, setSearchLocation] = useState('');

  const stores = [
    {
      id: 1,
      name: 'New York Fifth Avenue',
      address: '123 Fifth Avenue, New York, NY 10001',
      phone: '+1 (212) 555-0123',
      email: 'fifthavenue@aurelius.com',
      hours: {
        'Monday - Friday': '10:00 AM - 8:00 PM',
        'Saturday': '10:00 AM - 9:00 PM',
        'Sunday': '11:00 AM - 7:00 PM',
      },
      services: ['Personal Styling', 'Alterations', 'Private Appointments', 'Gift Services'],
      image: 'https://images.pexels.com/photos/1153213/pexels-photo-1153213.jpeg?auto=compress&cs=tinysrgb&w=800',
      coordinates: { lat: 40.7614, lng: -73.9776 },
    },
    {
      id: 2,
      name: 'Los Angeles Beverly Hills',
      address: '456 Rodeo Drive, Beverly Hills, CA 90210',
      phone: '+1 (310) 555-0456',
      email: 'beverlyhills@aurelius.com',
      hours: {
        'Monday - Saturday': '10:00 AM - 8:00 PM',
        'Sunday': '12:00 PM - 6:00 PM',
      },
      services: ['Personal Styling', 'VIP Services', 'Private Appointments', 'Personalization'],
      image: 'https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=800',
      coordinates: { lat: 34.0696, lng: -118.4005 },
    },
    {
      id: 3,
      name: 'Chicago Magnificent Mile',
      address: '789 Michigan Avenue, Chicago, IL 60611',
      phone: '+1 (312) 555-0789',
      email: 'chicago@aurelius.com',
      hours: {
        'Monday - Friday': '10:00 AM - 8:00 PM',
        'Saturday': '10:00 AM - 9:00 PM',
        'Sunday': '11:00 AM - 6:00 PM',
      },
      services: ['Personal Styling', 'Alterations', 'Gift Services', 'Corporate Services'],
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
      coordinates: { lat: 41.8976, lng: -87.6256 },
    },
    {
      id: 4,
      name: 'London Bond Street',
      address: '123 Bond Street, London, W1S 2UE, United Kingdom',
      phone: '+44 20 7555 0123',
      email: 'london@aurelius.com',
      hours: {
        'Monday - Saturday': '10:00 AM - 7:00 PM',
        'Sunday': '12:00 PM - 5:00 PM',
      },
      services: ['Personal Styling', 'Bespoke Services', 'Private Appointments', 'International Shipping'],
      image: 'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?auto=compress&cs=tinysrgb&w=800',
      coordinates: { lat: 51.5143, lng: -0.1447 },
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
            <Store className="h-16 w-16 text-oxblood mx-auto mb-6" />
            <h1 className="font-heading text-5xl lg:text-6xl font-light text-charcoal mb-6">
              Store Locator
            </h1>
            <p className="font-body text-xl text-warm-gray max-w-3xl mx-auto leading-relaxed">
              Visit our boutiques worldwide for an immersive luxury experience with personalized service and exclusive collections
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="relative">
            <input
              type="text"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              placeholder="Enter city, state, or postal code..."
              className="w-full px-6 py-4 pl-12 border border-warm-gray/30 rounded-2xl focus:outline-none focus:border-oxblood transition-colors font-body text-lg"
            />
            <Navigation className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-warm-gray" />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-oxblood hover:bg-merlot text-ivory px-6 py-2 rounded-xl font-body font-medium transition-colors"
            >
              Search
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Store List */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                Our Boutiques
              </h2>
              
              {stores.map((store, index) => (
                <motion.div
                  key={store.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`bg-white border rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedStore === store.id ? 'border-oxblood' : 'border-warm-gray/20'
                  }`}
                  onClick={() => setSelectedStore(selectedStore === store.id ? null : store.id)}
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={store.image}
                        alt={store.name}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    
                    <div className="md:w-2/3 p-8">
                      <h3 className="font-heading text-2xl font-medium text-charcoal mb-3">
                        {store.name}
                      </h3>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-oxblood mt-0.5 flex-shrink-0" />
                          <span className="font-body text-warm-gray">{store.address}</span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-oxblood flex-shrink-0" />
                          <span className="font-body text-warm-gray">{store.phone}</span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-oxblood flex-shrink-0" />
                          <span className="font-body text-warm-gray">{store.email}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-6">
                        {store.services.slice(0, 3).map((service) => (
                          <span
                            key={service}
                            className="bg-oxblood/10 text-oxblood px-3 py-1 rounded-full font-body text-sm"
                          >
                            {service}
                          </span>
                        ))}
                        {store.services.length > 3 && (
                          <span className="text-warm-gray font-body text-sm px-3 py-1">
                            +{store.services.length - 3} more
                          </span>
                        )}
                      </div>
                      
                      <div className="flex gap-4">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-oxblood hover:bg-merlot text-ivory px-4 py-2 rounded-xl font-body font-medium transition-colors flex items-center gap-2"
                        >
                          <Calendar className="h-4 w-4" />
                          Book Appointment
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="border border-oxblood text-oxblood hover:bg-oxblood hover:text-ivory px-4 py-2 rounded-xl font-body font-medium transition-colors flex items-center gap-2"
                        >
                          <Navigation className="h-4 w-4" />
                          Directions
                        </motion.button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Expandable Details */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: selectedStore === store.id ? 'auto' : 0,
                      opacity: selectedStore === store.id ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-warm-gray/20 p-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="font-body text-lg font-medium text-charcoal mb-4 flex items-center gap-2">
                            <Clock className="h-5 w-5 text-oxblood" />
                            Store Hours
                          </h4>
                          <div className="space-y-2">
                            {Object.entries(store.hours).map(([day, hours]) => (
                              <div key={day} className="flex justify-between">
                                <span className="font-body text-warm-gray">{day}</span>
                                <span className="font-body text-charcoal font-medium">{hours}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-body text-lg font-medium text-charcoal mb-4">
                            Available Services
                          </h4>
                          <ul className="space-y-2">
                            {store.services.map((service) => (
                              <li key={service} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-oxblood rounded-full" />
                                <span className="font-body text-warm-gray">{service}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 h-fit sticky top-24">
              <h3 className="font-heading text-xl font-medium text-charcoal mb-6">
                Store Locations
              </h3>
              
              <div className="aspect-square bg-gradient-to-br from-warm-gray/10 to-warm-gray/20 rounded-xl flex items-center justify-center mb-6">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-warm-gray mx-auto mb-4" />
                  <p className="font-body text-warm-gray">Interactive Map</p>
                  <p className="font-body text-sm text-warm-gray">Would integrate with Google Maps</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-body text-lg font-medium text-charcoal">
                  Quick Contact
                </h4>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-oxblood" />
                    <span className="font-body text-sm text-warm-gray">
                      Global: +1 (800) AURELIUS
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-oxblood" />
                    <span className="font-body text-sm text-warm-gray">
                      stores@aurelius.com
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <ExternalLink className="h-4 w-4 text-oxblood" />
                    <span className="font-body text-sm text-warm-gray">
                      Virtual Appointments Available
                    </span>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-oxblood hover:bg-merlot text-ivory py-3 rounded-xl font-body font-medium transition-colors mt-6"
                >
                  Schedule Virtual Visit
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Services Overview */}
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
              In-Store Experience
            </h2>
            <p className="font-body text-xl text-warm-gray max-w-3xl mx-auto">
              Each boutique offers a unique blend of luxury service and personalized attention
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Calendar,
                title: 'Personal Styling',
                description: 'One-on-one consultations with expert stylists',
              },
              {
                icon: Store,
                title: 'Private Shopping',
                description: 'Exclusive after-hours shopping experiences',
              },
              {
                icon: Clock,
                title: 'Alterations',
                description: 'In-house tailoring for perfect fit',
              },
              {
                icon: ExternalLink,
                title: 'Concierge',
                description: 'Full-service assistance and recommendations',
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Icon className="h-8 w-8 text-oxblood" />
                  </div>
                  <h3 className="font-heading text-xl font-medium text-charcoal mb-3">
                    {service.title}
                  </h3>
                  <p className="font-body text-warm-gray">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StoreLocator;