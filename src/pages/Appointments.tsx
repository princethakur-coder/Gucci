import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, Phone, Mail, Check } from 'lucide-react';

const Appointments = () => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedStore, setSelectedStore] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: '',
  });

  const services = [
    {
      id: 'styling',
      name: 'Personal Styling Consultation',
      duration: '90 minutes',
      description: 'Work with our expert stylists to curate pieces that reflect your personal style.',
    },
    {
      id: 'fitting',
      name: 'Private Fitting Session',
      duration: '60 minutes',
      description: 'Ensure perfect fit with our tailoring specialists in a private setting.',
    },
    {
      id: 'wardrobe',
      name: 'Wardrobe Planning',
      duration: '120 minutes',
      description: 'Comprehensive wardrobe assessment and seasonal planning service.',
    },
    {
      id: 'virtual',
      name: 'Virtual Consultation',
      duration: '45 minutes',
      description: 'Connect with our stylists remotely for personalized advice and recommendations.',
    },
  ];

  const stores = [
    {
      id: 'nyc',
      name: 'New York Fifth Avenue',
      address: '123 Fifth Avenue, New York, NY 10001',
      phone: '+1 (212) 555-0123',
    },
    {
      id: 'la',
      name: 'Los Angeles Beverly Hills',
      address: '456 Rodeo Drive, Beverly Hills, CA 90210',
      phone: '+1 (310) 555-0456',
    },
    {
      id: 'chicago',
      name: 'Chicago Magnificent Mile',
      address: '789 Michigan Avenue, Chicago, IL 60611',
      phone: '+1 (312) 555-0789',
    },
  ];

  const availableTimes = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      });
    }
    return dates;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const steps = [
    { id: 1, name: 'Service', icon: '1' },
    { id: 2, name: 'Location', icon: '2' },
    { id: 3, name: 'Date & Time', icon: '3' },
    { id: 4, name: 'Details', icon: '4' },
    { id: 5, name: 'Confirmation', icon: '5' },
  ];

  return (
    <div className="min-h-screen bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl lg:text-5xl font-light text-charcoal mb-6">
              Book an Appointment
            </h1>
            <p className="font-body text-xl text-warm-gray max-w-3xl mx-auto">
              Enjoy priority access at your chosen boutique with personalized service from our expert client advisors
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-16 overflow-x-auto">
            {steps.map((stepItem, index) => (
              <div key={stepItem.id} className="flex items-center flex-shrink-0">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                  step >= stepItem.id 
                    ? 'bg-oxblood border-oxblood text-ivory' 
                    : 'border-warm-gray/30 text-warm-gray'
                }`}>
                  {step > stepItem.id ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span className="font-body text-sm font-medium">{stepItem.icon}</span>
                  )}
                </div>
                <span className={`ml-2 font-body text-sm font-medium ${
                  step >= stepItem.id ? 'text-charcoal' : 'text-warm-gray'
                }`}>
                  {stepItem.name}
                </span>
                {index < steps.length - 1 && (
                  <div className={`mx-4 h-px w-12 ${
                    step > stepItem.id ? 'bg-oxblood' : 'bg-warm-gray/30'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                  Select Your Service
                </h2>
                <div className="grid gap-4">
                  {services.map((service) => (
                    <motion.button
                      key={service.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedService(service.id)}
                      className={`p-6 border rounded-xl text-left transition-colors ${
                        selectedService === service.id
                          ? 'border-oxblood bg-oxblood/5'
                          : 'border-warm-gray/30 hover:border-charcoal'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-body text-lg font-medium text-charcoal">
                          {service.name}
                        </h3>
                        <span className="font-body text-sm text-warm-gray bg-warm-gray/10 px-2 py-1 rounded">
                          {service.duration}
                        </span>
                      </div>
                      <p className="font-body text-warm-gray">
                        {service.description}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Location Selection */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                  Choose Location
                </h2>
                <div className="grid gap-4">
                  {stores.map((store) => (
                    <motion.button
                      key={store.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedStore(store.id)}
                      className={`p-6 border rounded-xl text-left transition-colors ${
                        selectedStore === store.id
                          ? 'border-oxblood bg-oxblood/5'
                          : 'border-warm-gray/30 hover:border-charcoal'
                      }`}
                    >
                      <h3 className="font-body text-lg font-medium text-charcoal mb-2">
                        {store.name}
                      </h3>
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="h-4 w-4 text-warm-gray" />
                        <span className="font-body text-warm-gray">{store.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-warm-gray" />
                        <span className="font-body text-warm-gray">{store.phone}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Date & Time Selection */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                  Select Date & Time
                </h2>
                
                <div>
                  <h3 className="font-body text-lg font-medium text-charcoal mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Choose Date
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {generateDates().map((date) => (
                      <motion.button
                        key={date.value}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedDate(date.value)}
                        className={`p-4 border rounded-xl text-center transition-colors ${
                          selectedDate === date.value
                            ? 'border-oxblood bg-oxblood text-ivory'
                            : 'border-warm-gray/30 text-charcoal hover:border-charcoal'
                        }`}
                      >
                        <span className="font-body font-medium">{date.display}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {selectedDate && (
                  <div>
                    <h3 className="font-body text-lg font-medium text-charcoal mb-4 flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Choose Time
                    </h3>
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                      {availableTimes.map((time) => (
                        <motion.button
                          key={time}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedTime(time)}
                          className={`p-3 border rounded-xl text-center transition-colors ${
                            selectedTime === time
                              ? 'border-oxblood bg-oxblood text-ivory'
                              : 'border-warm-gray/30 text-charcoal hover:border-charcoal'
                          }`}
                        >
                          <span className="font-body font-medium">{time}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 4: Contact Details */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-body text-sm font-medium text-charcoal mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm font-medium text-charcoal mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm font-medium text-charcoal mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm font-medium text-charcoal mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-body text-sm font-medium text-charcoal mb-2">
                      Special Requests or Notes (Optional)
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body resize-none"
                      placeholder="Let us know if you have any specific requests or preferences..."
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 5: Confirmation */}
            {step === 5 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-center space-y-6"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="h-10 w-10 text-green-600" />
                </div>
                
                <h2 className="font-heading text-3xl font-medium text-charcoal mb-4">
                  Appointment Confirmed!
                </h2>
                
                <div className="bg-ivory rounded-xl p-6 text-left max-w-lg mx-auto">
                  <h3 className="font-body text-lg font-medium text-charcoal mb-4">
                    Appointment Details:
                  </h3>
                  <div className="space-y-2 font-body text-warm-gray">
                    <p><strong>Service:</strong> {services.find(s => s.id === selectedService)?.name}</p>
                    <p><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString()}</p>
                    <p><strong>Time:</strong> {selectedTime}</p>
                    <p><strong>Location:</strong> {stores.find(s => s.id === selectedStore)?.name}</p>
                  </div>
                </div>
                
                <p className="font-body text-warm-gray">
                  A confirmation email has been sent to <strong>{formData.email}</strong>
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-oxblood hover:bg-merlot text-ivory rounded-xl font-body font-medium transition-colors"
                  >
                    Add to Calendar
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setStep(1);
                      setSelectedService('');
                      setSelectedDate('');
                      setSelectedTime('');
                      setSelectedStore('');
                      setFormData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                        notes: '',
                      });
                    }}
                    className="px-6 py-3 border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory rounded-xl font-body font-medium transition-colors"
                  >
                    Book Another
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            {step < 5 && (
              <div className="flex justify-between mt-8">
                {step > 1 && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(step - 1)}
                    className="px-6 py-3 border border-warm-gray/30 text-charcoal rounded-xl font-body font-medium hover:border-charcoal transition-colors"
                  >
                    Previous
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (
                      (step === 1 && selectedService) ||
                      (step === 2 && selectedStore) ||
                      (step === 3 && selectedDate && selectedTime) ||
                      (step === 4 && formData.firstName && formData.lastName && formData.email && formData.phone)
                    ) {
                      setStep(step + 1);
                    }
                  }}
                  disabled={
                    (step === 1 && !selectedService) ||
                    (step === 2 && !selectedStore) ||
                    (step === 3 && (!selectedDate || !selectedTime)) ||
                    (step === 4 && (!formData.firstName || !formData.lastName || !formData.email || !formData.phone))
                  }
                  className="px-6 py-3 bg-oxblood hover:bg-merlot text-ivory rounded-xl font-body font-medium transition-colors ml-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {step === 4 ? 'Confirm Appointment' : 'Continue'}
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Appointments;