import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import GlassCard from '../components/GlassCard';
import StatsCounter from '../components/StatsCounter';
import Testimonial from '../components/Testimonial';
import BackgroundEffects from '../components/BackgroundEffects';
import GlitchText from '../components/GlitchText';

const Home = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  const services = [
    {
      icon: 'fa-search',
      title: 'Sourcing & Procurement',
      description: 'Connect with verified suppliers globally. Quality inspection, sampling, and order management.',
      features: ['Supplier verification', 'Quality audit', 'Price negotiation'],
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: 'fa-shipping-fast',
      title: 'Logistics & Shipping',
      description: 'Comprehensive freight management by air, sea, or land with real-time tracking.',
      features: ['Freight forwarding', 'Warehousing', 'Shipment tracking'],
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: 'fa-file-contract',
      title: 'Customs & Compliance',
      description: 'Expert guidance on import/export formalities and international regulations.',
      features: ['IEC registration', 'Customs clearance', 'Documentation'],
      color: 'from-amber-600 to-orange-700'
    },
    {
      icon: 'fa-chart-line',
      title: 'Consultation & Strategy',
      description: 'Empowering your business with insights and strategy for global market entry.',
      features: ['Market research', 'Risk management', 'Supply chain optimization'],
      color: 'from-orange-500 to-amber-600'
    },
  ];

  const stats = [
    { value: 500, suffix: '+', label: 'Global Businesses' },
    { value: 50, suffix: '+', label: 'Countries Served' },
    { value: 10000, suffix: '+', label: 'Shipments Completed' },
    { value: 99, suffix: '%', label: 'Satisfaction Rate' },
  ];

  const values = [
    { icon: 'fa-handshake', title: 'Integrity', description: 'Honesty, fairness, and accountability' },
    { icon: 'fa-lightbulb', title: 'Innovation', description: 'Leveraging technology for smarter trade' },
    { icon: 'fa-users', title: 'Customer Focus', description: 'Tailored solutions for your goals' },
    { icon: 'fa-leaf', title: 'Sustainability', description: 'Responsible global trade practices' },
  ];

  const categories = [
    { name: 'Electronics & Electrical', icon: 'fa-microchip', image: '/categories/electronics.jpg' },
    { name: 'Consumer Products', icon: 'fa-shopping-bag', image: '/categories/apparel.jpg' },
    { name: 'Industrial Components', icon: 'fa-cogs', image: '/categories/h&g.webp' },
  ];

  return (
    <div className="bg-white">
      <BackgroundEffects />
      {/* Hero Section with Enhanced Animations */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background with Better Visibility */}
        <motion.div 
          style={{ y }}
          className="absolute inset-0 bg-[url('/img/bg/bg2.jpg')] bg-cover bg-center opacity-15"
        />
        
        {/* 3D Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              y: [0, -30, 0],
              rotateZ: [0, 5, 0],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-amber-200/30 to-orange-200/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, 40, 0],
              rotateZ: [0, -5, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-yellow-200/30 to-amber-200/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-br from-orange-200/20 to-amber-200/20 rounded-full blur-2xl"
          />
        </div>

        <motion.div 
          style={{ opacity, scale }}
          className="relative z-10 container mx-auto px-4 py-32 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300 rounded-full text-amber-700 font-medium shadow-lg"
            >
              Trusted by 500+ Global Businesses
            </motion.div>

            <GlitchText>
              <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-gray-900 mb-8 leading-tight">
                Your Trusted Partner in
                <br />
                <motion.span 
                  className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0%', '100%', '0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% auto' }}
                >
                  Global Trade & Supply Chain Solutions
                </motion.span>
              </h1>
            </GlitchText>

            <motion.p 
              className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Connecting businesses across borders with intelligent sourcing, seamless logistics, and transparent trade management — from Pune to the world.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -5, boxShadow: '0 20px 40px rgba(237, 125, 58, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-xl shadow-amber-500/30 hover:from-amber-600 hover:to-orange-700 transition-all duration-300"
              >
                Get a Free Consultation
                <i className="fas fa-arrow-right ml-2"></i>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-900 font-semibold rounded-xl hover:bg-gray-50 hover:border-amber-400 transition-all duration-300 shadow-lg"
              >
                Request a Quote
                <i className="fas fa-file-alt ml-2"></i>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="text-gray-600">
            <i className="fas fa-chevron-down text-2xl"></i>
          </div>
        </motion.div>
      </section>

      {/* Stats Section with 3D Effect */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500 via-transparent to-transparent" />
        </motion.div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, rotateX: -30 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 rounded-2xl bg-white/50 backdrop-blur-sm shadow-lg"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent mb-2">
                  <StatsCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 relative overflow-hidden bg-white">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="font-display text-4xl md:text-6xl font-bold text-gray-900 mb-6"
              whileInView={{ scale: [0.9, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Why Choose <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">T-Imoexo</span>
            </motion.h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Full-cycle trade services with data-driven decision making and global network reach
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <i className={`fas ${value.icon} text-white text-2xl`}></i>
                </motion.div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-700">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Section with Enhanced Animations */}
      <section className="py-32 relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Comprehensive solutions for your global trade needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, type: "spring" }}
                whileHover={{ y: -15, rotateY: 5 }}
                className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <i className={`fas ${service.icon} text-white text-2xl`}></i>
                </motion.div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mr-2" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="text-amber-600 font-medium flex items-center cursor-pointer"
                >
                  Learn More <i className="fas fa-arrow-right ml-2"></i>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Featured Product Categories
            </h2>
            <p className="text-xl text-gray-700">
              Globally sourced, quality-certified products
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative overflow-hidden rounded-2xl shadow-xl cursor-pointer group"
              >
                <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                </div>
                <motion.div 
                  className="absolute bottom-0 left-0 right-0 p-6 text-white"
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <div className="flex items-center">
                    <i className={`fas ${category.icon} text-3xl mr-4 text-amber-400`}></i>
                    <h3 className="font-display text-xl font-bold">{category.name}</h3>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              View Complete Catalog
              <i className="fas fa-arrow-right ml-2"></i>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-700">
              Success stories from businesses worldwide
            </p>
          </motion.div>
          
          <Testimonial />
        </div>
      </section>

      {/* CTA Section with 3D Effects */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50" />
        
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(249, 115, 22, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.3) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 relative z-10"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              className="font-display text-4xl md:text-6xl font-bold text-gray-900 mb-8"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Ready to Transform Your Global Trade?
            </motion.h2>
            <p className="text-xl text-gray-700 mb-12">
              Join hundreds of businesses already succeeding with T-Imoexo International
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -5, boxShadow: '0 25px 50px rgba(237, 125, 58, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-lg font-bold rounded-xl shadow-2xl shadow-amber-500/40 hover:from-amber-600 hover:to-orange-700 transition-all duration-300"
            >
              Get Started Today
              <i className="fas fa-arrow-right ml-3"></i>
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
