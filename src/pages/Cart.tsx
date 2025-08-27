import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <ShoppingBag className="h-24 w-24 text-warm-gray mx-auto mb-4" />
            <h2 className="font-heading text-3xl font-light text-charcoal mb-4">
              Your Cart is Empty
            </h2>
            <p className="font-body text-lg text-warm-gray mb-8">
              Discover our curated collections and add items to get started
            </p>
          </motion.div>
          
          <Link to="/women">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-oxblood hover:bg-merlot text-ivory px-8 py-4 rounded-2xl font-body font-medium text-lg transition-colors duration-300 flex items-center gap-2 mx-auto"
            >
              Start Shopping
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-12">
            <h1 className="font-heading text-4xl lg:text-5xl font-light text-charcoal">
              Shopping Cart
            </h1>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearCart}
              className="font-body text-warm-gray hover:text-charcoal transition-colors flex items-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Clear Cart
            </motion.button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {items.map((item, index) => (
                <motion.div
                  key={`${item.id}-${item.size}-${item.color}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <div className="flex gap-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-32 object-cover rounded-xl"
                    />
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-body text-xl font-medium text-charcoal mb-1">
                            {item.name}
                          </h3>
                          <p className="font-body text-warm-gray">
                            {formatPrice(item.price)}
                          </p>
                          {(item.size || item.color) && (
                            <div className="flex gap-4 mt-2 text-sm text-warm-gray">
                              {item.size && <span>Size: {item.size}</span>}
                              {item.color && <span>Color: {item.color}</span>}
                            </div>
                          )}
                        </div>
                        
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-warm-gray hover:text-charcoal transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 border border-warm-gray/30 rounded-lg hover:border-charcoal transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </motion.button>
                          
                          <span className="font-body text-lg font-medium w-12 text-center">
                            {item.quantity}
                          </span>
                          
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 border border-warm-gray/30 rounded-lg hover:border-charcoal transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </motion.button>
                        </div>
                        
                        <p className="font-body text-xl font-medium text-charcoal">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8 h-fit"
            >
              <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between font-body text-lg">
                  <span className="text-warm-gray">Subtotal</span>
                  <span className="text-charcoal">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between font-body text-lg">
                  <span className="text-warm-gray">Shipping</span>
                  <span className="text-charcoal">Free</span>
                </div>
                <div className="flex justify-between font-body text-lg">
                  <span className="text-warm-gray">Tax</span>
                  <span className="text-charcoal">{formatPrice(totalPrice * 0.08)}</span>
                </div>
                <div className="border-t border-warm-gray/20 pt-4">
                  <div className="flex justify-between font-body text-xl font-medium">
                    <span className="text-charcoal">Total</span>
                    <span className="text-charcoal">{formatPrice(totalPrice * 1.08)}</span>
                  </div>
                </div>
              </div>
              
              <Link to="/checkout">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-oxblood hover:bg-merlot text-ivory py-4 rounded-2xl font-body font-medium text-lg transition-colors duration-300 flex items-center justify-center gap-2 mb-4"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </Link>
              
              <Link to="/women">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory py-4 rounded-2xl font-body font-medium text-lg transition-colors duration-300 text-center block"
                >
                  Continue Shopping
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Cart;