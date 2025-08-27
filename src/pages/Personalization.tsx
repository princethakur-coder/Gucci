import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Type, Palette, MapPin } from 'lucide-react';

const Personalization = () => {
  const [selectedFont, setSelectedFont] = useState('serif');
  const [selectedColor, setSelectedColor] = useState('gold');
  const [text, setText] = useState('');
  const [placement, setPlacement] = useState('bottom-right');

  const fonts = [
    { id: 'serif', name: 'Classic Serif', style: 'font-serif' },
    { id: 'sans', name: 'Modern Sans', style: 'font-sans' },
    { id: 'script', name: 'Elegant Script', style: 'font-cursive' },
  ];

  const foilColors = [
    { id: 'gold', name: 'Gold', color: '#FFD700' },
    { id: 'silver', name: 'Silver', color: '#C0C0C0' },
    { id: 'rose-gold', name: 'Rose Gold', color: '#E8B4B8' },
    { id: 'blind', name: 'Blind (No Color)', color: '#F5F5F5' },
  ];

  const placements = [
    { id: 'center', name: 'Center', icon: '⊙' },
    { id: 'bottom-right', name: 'Bottom Right', icon: '⊡' },
    { id: 'top-left', name: 'Top Left', icon: '⊟' },
  ];

  const eligibleProducts = [
    {
      id: 1,
      name: 'Heritage Leather Briefcase',
      image: 'https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 1250,
    },
    {
      id: 2,
      name: 'Luxury Handbag',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 1450,
    },
    {
      id: 3,
      name: 'Premium Wallet',
      image: 'https://images.pexels.com/photos/5560019/pexels-photo-5560019.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 385,
    },
  ];

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^A-Za-z]/g, '').slice(0, 3);
    setText(value.toUpperCase());
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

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
            <Sparkles className="h-16 w-16 text-oxblood mx-auto mb-6" />
            <h1 className="font-heading text-5xl lg:text-6xl font-light text-charcoal mb-6">
              Personalization
            </h1>
            <p className="font-body text-xl text-warm-gray max-w-3xl mx-auto leading-relaxed">
              Make it uniquely yours with custom monogram embossing on select leather pieces. 
              Each personalized item becomes a reflection of your individual style.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Customization Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-warm-gray/10">
              <h2 className="font-heading text-2xl font-medium text-charcoal mb-6">
                Customize Your Piece
              </h2>

              {/* Text Input */}
              <div className="mb-8">
                <label className="block font-body text-lg font-medium text-charcoal mb-4">
                  Monogram Text (Up to 3 letters)
                </label>
                <input
                  type="text"
                  value={text}
                  onChange={handleTextChange}
                  placeholder="Enter initials"
                  className="w-full px-6 py-4 text-2xl text-center border border-warm-gray/30 rounded-xl focus:outline-none focus:border-oxblood transition-colors font-heading tracking-widest"
                />
                <p className="font-body text-sm text-warm-gray mt-2">
                  Only letters allowed • Automatically converted to uppercase
                </p>
              </div>

              {/* Font Selection */}
              <div className="mb-8">
                <label className="block font-body text-lg font-medium text-charcoal mb-4">
                  <Type className="inline h-5 w-5 mr-2" />
                  Font Style
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {fonts.map((font) => (
                    <motion.button
                      key={font.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedFont(font.id)}
                      className={`p-4 border rounded-xl text-left transition-colors ${
                        selectedFont === font.id
                          ? 'border-oxblood bg-oxblood/5'
                          : 'border-warm-gray/30 hover:border-charcoal'
                      }`}
                    >
                      <span className={`font-body font-medium text-lg ${font.style}`}>
                        {font.name}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-8">
                <label className="block font-body text-lg font-medium text-charcoal mb-4">
                  <Palette className="inline h-5 w-5 mr-2" />
                  Foil Color
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {foilColors.map((color) => (
                    <motion.button
                      key={color.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedColor(color.id)}
                      className={`p-4 border rounded-xl flex items-center gap-3 transition-colors ${
                        selectedColor === color.id
                          ? 'border-oxblood bg-oxblood/5'
                          : 'border-warm-gray/30 hover:border-charcoal'
                      }`}
                    >
                      <div
                        className="w-6 h-6 rounded-full border-2 border-warm-gray/30"
                        style={{ backgroundColor: color.color }}
                      />
                      <span className="font-body font-medium">{color.name}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Placement Selection */}
              <div className="mb-8">
                <label className="block font-body text-lg font-medium text-charcoal mb-4">
                  <MapPin className="inline h-5 w-5 mr-2" />
                  Placement
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {placements.map((place) => (
                    <motion.button
                      key={place.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setPlacement(place.id)}
                      className={`p-4 border rounded-xl text-center transition-colors ${
                        placement === place.id
                          ? 'border-oxblood bg-oxblood/5'
                          : 'border-warm-gray/30 hover:border-charcoal'
                      }`}
                    >
                      <div className="text-2xl mb-2">{place.icon}</div>
                      <span className="font-body text-sm font-medium">{place.name}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="bg-warm-gray/10 rounded-xl p-4">
                <p className="font-body text-sm text-warm-gray">
                  <strong>Processing Time:</strong> Personalized items require an additional 7-10 business days
                </p>
              </div>
            </div>
          </motion.div>

          {/* Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-warm-gray/10">
              <h3 className="font-heading text-2xl font-medium text-charcoal mb-6">
                Preview
              </h3>
              
              <div className="relative bg-gradient-to-br from-warm-gray/5 to-warm-gray/10 rounded-xl p-8 mb-6">
                <div className="aspect-square bg-gradient-to-br from-amber-900 to-amber-800 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-4 border border-amber-600/30 rounded-lg">
                    {text && (
                      <div
                        className={`absolute text-2xl font-bold tracking-widest ${
                          placement === 'center' ? 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' :
                          placement === 'bottom-right' ? 'bottom-4 right-4' :
                          'top-4 left-4'
                        }`}
                        style={{ 
                          color: foilColors.find(c => c.id === selectedColor)?.color,
                          textShadow: '0 0 10px rgba(0,0,0,0.3)',
                          fontFamily: selectedFont === 'serif' ? 'serif' : 
                                    selectedFont === 'sans' ? 'sans-serif' : 'cursive'
                        }}
                      >
                        {text}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {text ? (
                <div className="text-center space-y-2">
                  <p className="font-body text-lg font-medium text-charcoal">
                    "{text}"
                  </p>
                  <p className="font-body text-sm text-warm-gray">
                    {foilColors.find(c => c.id === selectedColor)?.name} • {fonts.find(f => f.id === selectedFont)?.name}
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <p className="font-body text-warm-gray">
                    Enter your initials to see preview
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Eligible Products */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-light text-charcoal mb-12 text-center">
            Personalization-Eligible Products
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {eligibleProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-oxblood text-ivory px-3 py-1 rounded-full">
                    <span className="font-body text-sm font-medium flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      Personalizable
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-body text-xl font-medium text-charcoal mb-2">
                    {product.name}
                  </h3>
                  <p className="font-body text-lg text-warm-gray mb-4">
                    {formatPrice(product.price)}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-oxblood hover:bg-merlot text-ivory py-3 rounded-xl font-body font-medium transition-colors"
                  >
                    Customize & Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Information Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-24 bg-ivory rounded-2xl p-12"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-heading text-3xl font-light text-charcoal mb-8">
              The Art of Personalization
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="bg-oxblood w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Type className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-body text-lg font-medium text-charcoal mb-2">
                  Expert Craftsmanship
                </h4>
                <p className="font-body text-warm-gray">
                  Each monogram is carefully embossed by skilled artisans using traditional techniques
                </p>
              </div>
              <div>
                <div className="bg-oxblood w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-body text-lg font-medium text-charcoal mb-2">
                  Premium Materials
                </h4>
                <p className="font-body text-warm-gray">
                  Only the finest foils and embossing materials are used for lasting beauty
                </p>
              </div>
              <div>
                <div className="bg-oxblood w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-body text-lg font-medium text-charcoal mb-2">
                  Thoughtful Placement
                </h4>
                <p className="font-body text-warm-gray">
                  Strategic positioning ensures your monogram enhances the piece's natural beauty
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Personalization;