import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Truck, Shield, Check } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Checkout = () => {
  const { items, totalPrice } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    phone: '',
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const steps = [
    { id: 1, name: 'Contact', icon: '1' },
    { id: 2, name: 'Shipping', icon: '2' },
    { id: 3, name: 'Payment', icon: '3' },
    { id: 4, name: 'Review', icon: '4' },
  ];

  return (
    <div className="min-h-screen bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-heading text-4xl lg:text-5xl font-light text-charcoal mb-12 text-center">
            Checkout
          </h1>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-16">
            {steps.map((stepItem, index) => (
              <div key={stepItem.id} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors ${
                  step >= stepItem.id 
                    ? 'bg-oxblood border-oxblood text-ivory' 
                    : 'border-warm-gray/30 text-warm-gray'
                }`}>
                  {step > stepItem.id ? (
                    <Check className="h-6 w-6" />
                  ) : (
                    <span className="font-body font-medium">{stepItem.icon}</span>
                  )}
                </div>
                <span className={`ml-2 font-body font-medium ${
                  step >= stepItem.id ? 'text-charcoal' : 'text-warm-gray'
                }`}>
                  {stepItem.name}
                </span>
                {index < steps.length - 1 && (
                  <div className={`mx-8 h-px w-16 ${
                    step > stepItem.id ? 'bg-oxblood' : 'bg-warm-gray/30'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                    Contact Information
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block font-body text-sm font-medium text-charcoal mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                    Shipping Address
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block font-body text-sm font-medium text-charcoal mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                        placeholder="123 Main Street"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-body text-sm font-medium text-charcoal mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                        />
                      </div>
                      <div>
                        <label className="block font-body text-sm font-medium text-charcoal mb-2">
                          State
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-body text-sm font-medium text-charcoal mb-2">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                        />
                      </div>
                      <div>
                        <label className="block font-body text-sm font-medium text-charcoal mb-2">
                          Country
                        </label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-body"
                        >
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="UK">United Kingdom</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                    Payment Information
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 border border-warm-gray/30 rounded-xl">
                      <CreditCard className="h-6 w-6 text-oxblood" />
                      <span className="font-body text-charcoal">Credit Card</span>
                    </div>
                    <div className="text-center py-8 text-warm-gray">
                      <Shield className="h-16 w-16 mx-auto mb-4" />
                      <p className="font-body">Payment processing would be integrated here</p>
                      <p className="font-body text-sm">This is a demo checkout</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                    Review Your Order
                  </h2>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4 py-4 border-b border-warm-gray/20">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-body font-medium text-charcoal">{item.name}</h3>
                          <p className="font-body text-sm text-warm-gray">
                            Qty: {item.quantity} • {formatPrice(item.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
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
                  onClick={() => step < 4 ? setStep(step + 1) : console.log('Order completed')}
                  className="px-6 py-3 bg-oxblood hover:bg-merlot text-ivory rounded-xl font-body font-medium transition-colors ml-auto"
                >
                  {step === 4 ? 'Complete Order' : 'Continue'}
                </motion.button>
              </div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8 h-fit"
            >
              <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-body font-medium text-charcoal text-sm mb-1">
                        {item.name}
                      </h3>
                      <p className="font-body text-xs text-warm-gray mb-2">
                        Qty: {item.quantity}
                      </p>
                      <p className="font-body text-sm font-medium text-charcoal">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 pt-6 border-t border-warm-gray/20">
                <div className="flex justify-between font-body">
                  <span className="text-warm-gray">Subtotal</span>
                  <span className="text-charcoal">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between font-body">
                  <span className="text-warm-gray">Shipping</span>
                  <span className="text-charcoal">Free</span>
                </div>
                <div className="flex justify-between font-body">
                  <span className="text-warm-gray">Tax</span>
                  <span className="text-charcoal">{formatPrice(totalPrice * 0.08)}</span>
                </div>
                <div className="border-t border-warm-gray/20 pt-3">
                  <div className="flex justify-between font-body text-lg font-medium">
                    <span className="text-charcoal">Total</span>
                    <span className="text-charcoal">{formatPrice(totalPrice * 1.08)}</span>
                  </div>
                </div>
              </div>

              {/* Security Features */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-warm-gray/20">
                <div className="text-center">
                  <Shield className="h-6 w-6 text-oxblood mx-auto mb-2" />
                  <p className="font-body text-xs text-warm-gray">Secure Payment</p>
                </div>
                <div className="text-center">
                  <Truck className="h-6 w-6 text-oxblood mx-auto mb-2" />
                  <p className="font-body text-xs text-warm-gray">Free Shipping</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;