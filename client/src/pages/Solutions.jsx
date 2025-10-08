import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import BackgroundEffects from '../components/BackgroundEffects';
import GlitchText from '../components/GlitchText';

const Solutions = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const products = [
    {
      id: 1,
      name: 'Industrial Machinery',
      category: 'Machinery & Tools',
      price: 25000,
      image: '/img/products/Media (1).jpg',
      description: 'High-performance industrial machinery for manufacturing and production facilities.',
      features: ['Heavy-duty construction', 'Energy efficient', 'Low maintenance', '5-year warranty'],
    },
    {
      id: 2,
      name: 'Electronic Components',
      category: 'Electronics & Electrical',
      price: 150,
      image: '/img/products/Media (2).jpg',
      description: 'Premium quality electronic components for various applications.',
      features: ['ISO certified', 'Global standards', 'Bulk quantities', 'Fast delivery'],
    },
    {
      id: 3,
      name: 'Consumer Electronics',
      category: 'Consumer Products',
      price: 450,
      image: '/img/products/Media (3).jpg',
      description: 'Latest consumer electronics with international quality standards.',
      features: ['Latest technology', 'Warranty included', 'After-sales support', 'Competitive pricing'],
    },
    {
      id: 4,
      name: 'Food & Agro Products',
      category: 'Food & Commodities',
      price: 80,
      image: '/img/products/Media (4).jpg',
      description: 'Fresh and processed food products with global certifications.',
      features: ['Quality certified', 'Fresh supply', 'Competitive rates', 'Bulk orders'],
    },
    {
      id: 5,
      name: 'Spare Parts',
      category: 'Machinery & Tools',
      price: 200,
      image: '/img/products/Media (5).jpg',
      description: 'Genuine spare parts for various machinery and equipment.',
      features: ['OEM quality', 'Wide compatibility', 'Fast shipping', 'Bulk discounts'],
    },
    {
      id: 6,
      name: 'Industrial Raw Materials',
      category: 'Industrial Components',
      price: 500,
      image: '/img/products/Media (7).jpg',
      description: 'High-grade industrial raw materials for manufacturing.',
      features: ['Premium quality', 'Certified suppliers', 'Bulk availability', 'Custom grades'],
    },
    {
      id: 7,
      name: 'Protein Bars',
      category: 'Food & Commodities',
      price: 25,
      image: '/img/products/proteinbar1.png',
      description: 'Nutritious protein bars for health-conscious consumers.',
      features: ['High protein', 'Natural ingredients', 'Multiple flavors', 'Export quality'],
    },
    {
      id: 8,
      name: 'Electrical Equipment',
      category: 'Electronics & Electrical',
      price: 1200,
      image: '/img/products/Media (8).jpg',
      description: 'Professional electrical equipment for industrial use.',
      features: ['Safety certified', 'Durable design', 'Energy efficient', 'Technical support'],
    },
  ];

  const displayedProducts = showAll ? products : products.slice(0, 6);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 relative">
      <BackgroundEffects />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300 rounded-full text-amber-700 font-medium shadow-lg"
          >
            Explore Our Offerings
          </motion.div>
          
          <GlitchText className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
            Product <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Catalog</span>
          </GlitchText>
          
          <motion.p 
            className="text-xl text-gray-700 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            "High-quality, competitively priced, and globally compliant — that's the T-Imoexo promise."
          </motion.p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl overflow-hidden border border-gray-100 cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 px-3 py-1 bg-amber-500 text-white text-sm font-semibold rounded-full">
                  ${product.price}
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-sm text-amber-600 font-medium mb-2">{product.category}</div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-700 mb-4 text-sm line-clamp-2">{product.description}</p>
                
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-lg hover:from-amber-600 hover:to-orange-700 transition-all text-sm"
                  >
                    <i className="fas fa-cart-plus mr-2"></i>
                    Add to Cart
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-white border-2 border-amber-500 text-gray-900 font-semibold rounded-lg hover:bg-amber-50 transition-all text-sm"
                  >
                    Buy Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        {!showAll && products.length > 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAll(true)}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              View All Products
              <i className="fas fa-arrow-down ml-2"></i>
            </motion.button>
          </motion.div>
        )}

        {/* Why Buy Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Why Buy from <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Us</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: 'fa-check-circle', title: 'Verified Suppliers', desc: 'International suppliers with proven track records' },
              { icon: 'fa-shield-alt', title: 'Quality Control', desc: 'Strict quality control and packaging standards' },
              { icon: 'fa-tags', title: 'Competitive Pricing', desc: 'Best pricing and flexible payment terms' },
              { icon: 'fa-truck', title: 'Delivery Support', desc: 'Complete delivery and customs support' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl text-center shadow-lg border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <i className={`fas ${item.icon} text-white text-xl`}></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg z-10 hover:bg-gray-100 transition-all"
                >
                  <i className="fas fa-times text-gray-700"></i>
                </button>
                
                <div className="grid md:grid-cols-2 gap-8 p-8">
                  <div className="relative h-96 rounded-2xl overflow-hidden bg-gray-100">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div>
                    <div className="text-sm text-amber-600 font-medium mb-2">{selectedProduct.category}</div>
                    <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">{selectedProduct.name}</h2>
                    <div className="text-4xl font-bold text-amber-600 mb-6">${selectedProduct.price}</div>
                    
                    <p className="text-gray-700 mb-6">{selectedProduct.description}</p>
                    
                    <div className="mb-6">
                      <h3 className="font-bold text-gray-900 mb-3">Key Features:</h3>
                      <ul className="space-y-2">
                        {selectedProduct.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-gray-700">
                            <div className="w-2 h-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mr-3" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          handleAddToCart(selectedProduct);
                          setSelectedProduct(null);
                        }}
                        className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all"
                      >
                        <i className="fas fa-cart-plus mr-2"></i>
                        Add to Cart
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 px-6 py-3 bg-white border-2 border-amber-500 text-gray-900 font-semibold rounded-xl hover:bg-amber-50 transition-all"
                      >
                        Buy Now
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Solutions;
