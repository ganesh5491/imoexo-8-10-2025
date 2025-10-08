import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

const Estore = () => {
  const categories = [
    { name: 'Electronics', count: 1250, icon: 'fa-microchip', color: 'from-amber-500 to-orange-600' },
    { name: 'Textiles', count: 890, icon: 'fa-tshirt', color: 'from-yellow-500 to-orange-600' },
    { name: 'Industrial', count: 640, icon: 'fa-industry', color: 'from-navy-500 to-navy-600' },
    { name: 'Consumer Goods', count: 1580, icon: 'fa-shopping-bag', color: 'from-amber-600 to-orange-600' },
  ];

  const products = [
    { id: 1, name: 'Premium Electronics', category: 'Electronics', price: '$2,499', rating: 4.8, image: '/img/products/pro1.jpg' },
    { id: 2, name: 'Quality Textiles', category: 'Textiles', price: '$899', rating: 4.6, image: '/img/products/pro2.jpg' },
    { id: 3, name: 'Industrial Equipment', category: 'Industrial', price: '$5,999', rating: 4.9, image: '/img/products/pro3.jpg' },
    { id: 4, name: 'Consumer Products', category: 'Consumer Goods', price: '$1,299', rating: 4.7, image: '/img/products/pro4.jpg' },
    { id: 5, name: 'Advanced Tech', category: 'Electronics', price: '$3,499', rating: 4.8, image: '/img/products/Media (1).jpg' },
    { id: 6, name: 'Premium Goods', category: 'Consumer Goods', price: '$1,799', rating: 4.9, image: '/img/products/Media (2).jpg' },
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full text-amber-400 font-medium"
          >
            Global Marketplace
          </motion.div>
          
          <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
            Trade <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">Solutions</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Discover premium products from verified suppliers across the globe
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((category, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <GlassCard className="text-center cursor-pointer">
                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <i className={`fas ${category.icon} text-gray-900 text-2xl`}></i>
                </div>
                <h3 className="font-display text-lg font-bold text-gray-900 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-700">{category.count} Products</p>
              </GlassCard>
            </motion.button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <GlassCard key={product.id} delay={index * 0.1} className="group cursor-pointer overflow-hidden">
              <div className="relative overflow-hidden rounded-xl mb-6">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <div className="px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-gray-900 text-sm font-medium">
                    {product.category}
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-2 bg-white text-navy-950 font-semibold rounded-lg"
                  >
                    Quick View
                  </motion.button>
                </div>
              </div>
              
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={`fas fa-star text-sm ${
                      i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-600'
                    }`}
                  ></i>
                ))}
                <span className="ml-2 text-gray-700 text-sm">({product.rating})</span>
              </div>
              
              <h3 className="font-display text-xl font-bold text-gray-900 mb-3">{product.name}</h3>
              
              <div className="flex justify-between items-center">
                <span className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  {product.price}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center text-gray-900 shadow-lg hover:shadow-amber-500/40 transition-all"
                >
                  <i className="fas fa-shopping-cart"></i>
                </motion.button>
              </div>
            </GlassCard>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-gray-900 font-semibold rounded-xl shadow-xl hover:from-amber-600 hover:to-orange-700 transition-all"
          >
            View All Products
            <i className="fas fa-arrow-right ml-2"></i>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Estore;
