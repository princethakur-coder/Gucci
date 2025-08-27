import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Plus, Minus, Truck, Shield, RotateCcw, Star } from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../contexts/CartContext';
import LoadingSkeleton from '../components/LoadingSkeleton';

const Product = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading, error } = useProduct(slug || '');
  const { addItem } = useCart();
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('Black');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const colors = ['Black', 'Navy', 'Brown', 'Beige'];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <LoadingSkeleton />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-light text-charcoal mb-4">
            Product Not Found
          </h2>
          <Link to="/women">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-oxblood text-ivory px-6 py-3 rounded-2xl font-body font-medium"
            >
              Continue Shopping
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-oxblood transition-colors cursor-pointer">
                  <img
                    src={product.image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h1 className="font-heading text-4xl lg:text-5xl font-light text-charcoal mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <p className="font-body text-3xl font-medium text-charcoal">
                  {formatPrice(product.price)}
                </p>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                  <span className="font-body text-sm text-warm-gray ml-2">(24 reviews)</span>
                </div>
              </div>
              <p className="font-body text-lg text-warm-gray leading-relaxed">
                {product.description || 'Experience the perfect blend of luxury and comfort with this meticulously crafted piece. Made from the finest materials with attention to every detail.'}
              </p>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-body text-lg font-medium text-charcoal mb-4">
                Color: {selectedColor}
              </h3>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <motion.button
                    key={color}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedColor(color)}
                    className={`w-12 h-12 rounded-full border-2 ${
                      selectedColor === color ? 'border-oxblood' : 'border-warm-gray/30'
                    } transition-colors`}
                    style={{
                      backgroundColor: color.toLowerCase() === 'beige' ? '#F5F5DC' : color.toLowerCase()
                    }}
                    aria-label={`Select ${color} color`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-body text-lg font-medium text-charcoal mb-4">
                Size: {selectedSize || 'Please select a size'}
              </h3>
              <div className="flex gap-3">
                {sizes.map((size) => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-3 border rounded-xl font-body font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-oxblood bg-oxblood text-ivory'
                        : 'border-warm-gray/30 text-charcoal hover:border-charcoal'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div>
              <h3 className="font-body text-lg font-medium text-charcoal mb-4">
                Quantity
              </h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border border-warm-gray/30 rounded-lg hover:border-charcoal transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </motion.button>
                  
                  <span className="font-body text-lg font-medium w-12 text-center">
                    {quantity}
                  </span>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 border border-warm-gray/30 rounded-lg hover:border-charcoal transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 bg-oxblood hover:bg-merlot text-ivory py-4 rounded-2xl font-body font-medium text-lg transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <Plus className="h-5 w-5" />
                Add to Cart
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-4 border border-warm-gray/30 rounded-2xl hover:border-oxblood transition-colors"
                aria-label="Add to wishlist"
              >
                <Heart className="h-5 w-5 text-charcoal" />
              </motion.button>
            </div>

            {/* Service Icons */}
            <div className="grid grid-cols-3 gap-6 py-8 border-t border-warm-gray/20">
              <div className="text-center">
                <Truck className="h-8 w-8 text-oxblood mx-auto mb-2" />
                <p className="font-body text-sm text-charcoal font-medium">Free Shipping</p>
                <p className="font-body text-xs text-warm-gray">On orders over $500</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 text-oxblood mx-auto mb-2" />
                <p className="font-body text-sm text-charcoal font-medium">2-Year Warranty</p>
                <p className="font-body text-xs text-warm-gray">Quality guaranteed</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-8 w-8 text-oxblood mx-auto mb-2" />
                <p className="font-body text-sm text-charcoal font-medium">Free Returns</p>
                <p className="font-body text-xs text-warm-gray">Within 30 days</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Information Tabs */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24"
        >
          <div className="border-b border-warm-gray/20 mb-8">
            <nav className="flex space-x-8">
              {['details', 'materials', 'care', 'shipping'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 border-b-2 font-body font-medium transition-colors capitalize ${
                    activeTab === tab
                      ? 'border-oxblood text-oxblood'
                      : 'border-transparent text-warm-gray hover:text-charcoal'
                  }`}
                >
                  {tab === 'details' ? 'Product Details' : tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="prose max-w-4xl">
            {activeTab === 'details' && (
              <div className="font-body text-warm-gray leading-relaxed space-y-4">
                <p>This exceptional piece represents the pinnacle of craftsmanship and design excellence. Every detail has been carefully considered to create an item that transcends trends and embodies timeless sophistication.</p>
                <p>Features include premium materials, expert construction techniques, and finishing touches that reflect our commitment to quality and luxury.</p>
              </div>
            )}
            {activeTab === 'materials' && (
              <div className="font-body text-warm-gray leading-relaxed space-y-4">
                <p>Crafted from the finest materials sourced from trusted suppliers worldwide. Each component is selected for its quality, durability, and sustainable sourcing practices.</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Premium natural fibers</li>
                  <li>Sustainable sourcing practices</li>
                  <li>Expert quality control</li>
                </ul>
              </div>
            )}
            {activeTab === 'care' && (
              <div className="font-body text-warm-gray leading-relaxed space-y-4">
                <p>To maintain the beauty and longevity of your purchase, please follow these care instructions:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Professional cleaning recommended</li>
                  <li>Store in a cool, dry place</li>
                  <li>Avoid direct sunlight for extended periods</li>
                </ul>
              </div>
            )}
            {activeTab === 'shipping' && (
              <div className="font-body text-warm-gray leading-relaxed space-y-4">
                <p>We offer complimentary shipping on all orders over $500. Orders are typically processed within 1-2 business days.</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Free shipping on orders over $500</li>
                  <li>Express shipping available</li>
                  <li>International shipping options</li>
                </ul>
              </div>
            )}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Product;