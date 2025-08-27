import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Plus } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  slug: string;
  description?: string;
}

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

const ProductCard = ({ product, viewMode = 'grid' }: ProductCardProps) => {
  const { addItem } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  };

  if (viewMode === 'list') {
    return (
      <Link to={`/product/${product.slug}`}>
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
        >
          <div className="flex">
            <div className="w-1/3 relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={handleQuickAdd}
                className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <Heart className="h-4 w-4 text-charcoal" />
              </motion.button>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-body text-xl font-medium text-charcoal mb-2 group-hover:text-oxblood transition-colors">
                  {product.name}
                </h3>
                {product.description && (
                  <p className="font-body text-warm-gray mb-4 leading-relaxed">
                    {product.description}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between">
                <p className="font-body text-lg font-medium text-charcoal">
                  {formatPrice(product.price)}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={handleQuickAdd}
                  className="px-4 py-2 bg-charcoal text-ivory rounded-xl font-body font-medium flex items-center gap-2 hover:bg-oxblood transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  Add to Cart
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link to={`/product/${product.slug}`}>
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
      >
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 object-cover"
          />
          
          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <Heart className="h-4 w-4 text-charcoal" />
          </motion.button>

          {/* Quick Add Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleQuickAdd}
              className="w-full bg-white/95 backdrop-blur-sm text-charcoal py-3 rounded-xl font-body font-medium flex items-center justify-center gap-2 shadow-lg hover:bg-white transition-colors"
            >
              <Plus className="h-4 w-4" />
              Quick Add
            </motion.button>
          </motion.div>
        </div>
        
        <div className="p-6">
          <h3 className="font-body text-lg font-medium text-charcoal mb-2 group-hover:text-oxblood transition-colors">
            {product.name}
          </h3>
          <p className="font-body text-warm-gray text-lg">
            {formatPrice(product.price)}
          </p>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;