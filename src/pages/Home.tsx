import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProductCarousel from '../components/ProductCarousel';
import ServiceGrid from '../components/ServiceGrid';
import { useProducts } from '../hooks/useProducts';

const Home = () => {
  const { data: products = [] } = useProducts();

  const collections = [
    {
      id: 1,
      title: 'Autumn Essentials',
      subtitle: 'Timeless pieces for the season',
      image: 'https://images.pexels.com/photos/994517/pexels-photo-994517.jpeg?auto=compress&cs=tinysrgb&w=800',
      href: '/collection/autumn-essentials',
    },
    {
      id: 2,
      title: 'Evening Elegance',
      subtitle: 'Sophisticated after-dark attire',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
      href: '/collection/evening-elegance',
    },
    {
      id: 3,
      title: 'Heritage Leather',
      subtitle: 'Handcrafted leather goods',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
      href: '/collection/heritage-leather',
    },
  ];

  const womenProducts = products.filter(p => p.category === 'women').slice(0, 8);
  const menProducts = products.filter(p => p.category === 'men').slice(0, 8);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1566909/pexels-photo-1566909.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="AURELIUS Fashion"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40" />
        </div>
        
        <motion.div
          className="relative z-10 text-center text-white px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1 
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-light mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Elevate Everyday
            <br />
            Moments
          </motion.h1>
          
          <motion.p 
            className="font-body text-xl md:text-2xl mb-12 max-w-2xl mx-auto opacity-90 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Discover curated collections crafted with uncompromising attention to detail and timeless sophistication
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link to="/women">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-oxblood hover:bg-merlot text-ivory px-10 py-5 rounded-2xl font-body font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 min-w-[200px]"
              >
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </Link>
            
            <Link to="/men">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-white hover:bg-white hover:text-charcoal text-white px-10 py-5 rounded-2xl font-body font-medium text-lg transition-all duration-300 backdrop-blur-sm min-w-[200px]"
              >
                Explore Collections
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Curated Collections */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-site mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-5xl lg:text-6xl font-light text-charcoal mb-6">
              Curated Collections
            </h2>
            <p className="font-body text-xl text-warm-gray max-w-3xl mx-auto leading-relaxed">
              Handpicked wardrobes for the season, each piece selected for its exceptional quality and timeless appeal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <Link to={collection.href}>
                  <div className="relative overflow-hidden rounded-2xl mb-6 shadow-lg">
                    <motion.img
                      src={collection.image}
                      alt={collection.title}
                      className="w-full h-96 object-cover"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8 text-white">
                      <h3 className="font-heading text-3xl font-medium mb-2">
                        {collection.title}
                      </h3>
                      <p className="font-body text-lg opacity-90">
                        {collection.subtitle}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ x: 8 }}
                    className="font-body text-charcoal hover:text-oxblood font-medium flex items-center gap-3 transition-colors duration-200 text-lg"
                  >
                    Explore Collection
                    <ArrowRight className="h-5 w-5" />
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New In Sections */}
      <section className="py-24 bg-ivory">
        <div className="max-w-site mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-5xl lg:text-6xl font-light text-charcoal mb-6">
              New Arrivals
            </h2>
            <p className="font-body text-xl text-warm-gray">
              Fresh arrivals, limited quantities
            </p>
          </motion.div>

          <div className="space-y-20">
            <ProductCarousel title="New In Women" products={womenProducts} />
            <ProductCarousel title="New In Men" products={menProducts} />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-site mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-5xl lg:text-6xl font-light text-charcoal mb-6">
              Exceptional Service
            </h2>
            <p className="font-body text-xl text-warm-gray max-w-3xl mx-auto leading-relaxed">
              Experience luxury service tailored to your individual needs and preferences
            </p>
          </motion.div>

          <ServiceGrid />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-4 bg-charcoal text-ivory">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl lg:text-5xl font-light mb-6">
              Stay Informed
            </h2>
            <p className="font-body text-xl text-warm-gray mb-12 leading-relaxed">
              Be the first to discover new collections, exclusive events, and personalized recommendations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-white/10 border border-warm-gray/30 rounded-2xl font-body text-lg focus:outline-none focus:border-ivory transition-colors placeholder-warm-gray"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-oxblood hover:bg-merlot text-ivory font-body font-medium rounded-2xl transition-colors duration-200 text-lg"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;