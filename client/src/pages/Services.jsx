import { motion } from 'framer-motion';
import BackgroundEffects from '../components/BackgroundEffects';
import GlitchText from '../components/GlitchText';

const Services = () => {
  const services = [
    {
      icon: 'fa-search',
      title: 'Sourcing & Procurement',
      description: 'We connect you to the right suppliers globally — ensuring quality, cost-effectiveness, and reliability.',
      details: [
        'Market analysis & supplier identification',
        'Product sampling & quality audit',
        'Price negotiation & contract management',
        'Integrated logistics & order tracking'
      ],
      color: 'from-amber-500 to-orange-600',
      cta: 'Request a Sourcing Consultation'
    },
    {
      icon: 'fa-shipping-fast',
      title: 'Logistics & Shipping',
      description: 'We manage all modes of transport — sea, air, and road — with complete visibility and accountability.',
      details: [
        'Freight forwarding & cargo consolidation',
        'Warehousing & packaging',
        'Real-time tracking & updates',
        'Multi-modal shipping options'
      ],
      color: 'from-yellow-500 to-orange-600',
      cta: 'Get a Logistics Quote'
    },
    {
      icon: 'fa-file-contract',
      title: 'Customs & Compliance',
      description: 'Navigating customs regulations can be complex — we simplify it with end-to-end compliance management.',
      details: [
        'IEC registration & documentation',
        'HS code classification & tariff management',
        'Import/export licensing & clearance',
        'Regulatory compliance across jurisdictions'
      ],
      color: 'from-amber-600 to-orange-700',
      cta: 'Talk to Our Compliance Expert'
    },
    {
      icon: 'fa-chart-line',
      title: 'Consultation & Trade Strategy',
      description: 'We advise clients on global trade strategy, market entry, and supply chain transformation.',
      details: [
        'Feasibility studies & cost forecasting',
        'Risk assessment & mitigation',
        'Trade finance planning',
        'Digital transformation for trade'
      ],
      color: 'from-orange-500 to-amber-600',
      cta: 'Book a Strategic Consultation'
    },
  ];

  const industries = [
    { name: 'Textiles & Apparel', icon: 'fa-tshirt' },
    { name: 'Automotive & Manufacturing', icon: 'fa-car' },
    { name: 'Electronics & IT Hardware', icon: 'fa-microchip' },
    { name: 'Consumer Goods & Retail', icon: 'fa-shopping-cart' },
    { name: 'Food Processing & Agriculture', icon: 'fa-seedling' },
    { name: 'Industrial Components', icon: 'fa-cogs' },
  ];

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
            Comprehensive Solutions
          </motion.div>
          
          <GlitchText>
            <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Services</span>
            </h1>
          </GlitchText>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            From identifying suppliers to managing customs clearance and delivery, we handle every stage of your global trade process with precision
          </p>
        </motion.div>

        {/* Main Services */}
        <div className="space-y-16 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
            >
              <motion.div 
                className="flex-1"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="bg-gradient-to-br from-white to-gray-50 p-10 rounded-3xl shadow-xl border border-gray-100">
                  <motion.div 
                    className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <i className={`fas ${service.icon} text-white text-3xl`}></i>
                  </motion.div>
                  <h3 className="font-display text-3xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-4">Key Capabilities:</h4>
                    <ul className="space-y-3">
                      {service.details.map((detail, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start text-gray-700"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                          {detail}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    {service.cta}
                    <i className="fas fa-arrow-right ml-2"></i>
                  </motion.button>
                </div>
              </motion.div>

              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="relative h-80 rounded-3xl overflow-hidden shadow-2xl">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.i 
                      className={`fas ${service.icon} text-9xl text-gray-200`}
                      animate={{ 
                        rotateY: [0, 360],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 10, repeat: Infinity }}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Industries We Serve */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12">
            Industries We <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Serve</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <i className={`fas ${industry.icon} text-white text-2xl`}></i>
                </motion.div>
                <h3 className="font-display text-xl font-bold text-gray-900">{industry.name}</h3>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              <span className="font-semibold text-amber-600">Case Study:</span> An automotive client reduced sourcing cost by 18% using our multi-supplier evaluation model and consolidated logistics.
            </p>
          </motion.div>
        </motion.div>

        {/* Why Choose Our Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12">
            Why Choose Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl text-center border border-amber-100 shadow-lg"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-check-double text-white text-2xl"></i>
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-3">Verified Quality</h3>
              <p className="text-gray-700">Strict quality control, packaging, and compliance checks at every stage</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-yellow-50 to-amber-50 p-8 rounded-2xl text-center border border-yellow-100 shadow-lg"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-dollar-sign text-white text-2xl"></i>
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-3">Competitive Pricing</h3>
              <p className="text-gray-700">Negotiated rates and optimized routes for maximum cost savings</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl text-center border border-orange-100 shadow-lg"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-headset text-white text-2xl"></i>
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-3">24/7 Support</h3>
              <p className="text-gray-700">Dedicated account managers and round-the-clock customer service</p>
            </motion.div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200"
        >
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready to Elevate Your Trade Operations?
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our experts and discover how we can transform your business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -5, boxShadow: '0 20px 40px rgba(237, 125, 58, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-xl hover:from-amber-600 hover:to-orange-700 transition-all"
              >
                Get Started Today
                <i className="fas fa-arrow-right ml-2"></i>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white border-2 border-amber-500 text-gray-900 font-semibold rounded-xl hover:bg-amber-50 transition-all shadow-lg"
              >
                Download Brochure
                <i className="fas fa-download ml-2"></i>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
