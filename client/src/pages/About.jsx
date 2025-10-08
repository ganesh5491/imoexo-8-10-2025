import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import BackgroundEffects from '../components/BackgroundEffects';
import GlitchText from '../components/GlitchText';

const About = () => {
  const values = [
    { 
      icon: 'fa-handshake', 
      title: 'Integrity', 
      description: 'We operate with honesty, fairness, and accountability in every transaction',
      color: 'from-amber-500 to-orange-600'
    },
    { 
      icon: 'fa-lightbulb', 
      title: 'Innovation', 
      description: 'Leveraging technology to make trade smarter and more efficient',
      color: 'from-yellow-500 to-orange-600'
    },
    { 
      icon: 'fa-users', 
      title: 'Customer Focus', 
      description: 'Tailoring every solution to client goals and specific needs',
      color: 'from-amber-600 to-orange-700'
    },
    { 
      icon: 'fa-leaf', 
      title: 'Sustainability', 
      description: 'Promoting responsible global trade practices for a better tomorrow',
      color: 'from-orange-500 to-amber-600'
    },
  ];

  const differentiators = [
    {
      title: 'Technology-First Approach',
      description: 'Proprietary analytics tools to identify market trends and optimize supply chain routes',
      icon: 'fa-microchip'
    },
    {
      title: 'Tailored Trade Solutions',
      description: 'Custom trade strategies aligned with your industry, geography, and growth objectives',
      icon: 'fa-cogs'
    },
    {
      title: 'Global Network with Local Expertise',
      description: 'Worldwide reach combined with deep understanding of the Indian trade ecosystem',
      icon: 'fa-globe-asia'
    },
    {
      title: 'Quality & Compliance Assurance',
      description: 'Strict inspection, documentation, and regulatory adherence for risk-free operations',
      icon: 'fa-shield-alt'
    },
  ];

  const team = [
    { 
      name: 'YASH BHALEKAR', 
      role: 'Founder', 
      icon: 'fa-user-tie',
      phone: '+91 8237439036',
      email: 'yash@t-imoexo.com'
    },
    { 
      name: 'Rohan Bhosale', 
      role: 'Director', 
      icon: 'fa-user-cog',
      phone: '+91 8530171515',
      email: 'rohan@t-imoexo.com'
    },
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 relative">
      <BackgroundEffects />
      <div className="container mx-auto px-4 relative z-10">
        {/* Hero Section */}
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
            Our Story
          </motion.div>

          <GlitchText>
            <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
              About <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">T-Imoexo</span>
            </h1>
          </GlitchText>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Your trusted partner in global trade and supply chain solutions
          </p>
        </motion.div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-24"
        >
          <motion.div 
            className="bg-gradient-to-br from-white to-gray-50 p-12 rounded-3xl shadow-xl border border-gray-100"
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                Founded in Pune, <span className="text-amber-600 font-semibold">T-Imoexo International</span> emerged with a mission to simplify cross-border trade for Indian businesses. What began as a regional import-export facilitator has grown into a global trade management company serving clients across continents.
              </p>
              <p>
                We connect businesses across borders with intelligent sourcing, seamless logistics, and transparent trade management — from Pune to the world. Our trusted network of verified suppliers, freight partners, and distribution agents spans across Asia, Europe, Africa, and the Americas — giving you access to world-class sourcing.
              </p>
              <p>
                We believe in ethical business, clear communication, and dependable partnerships that deliver measurable results. Leveraging advanced analytics, real-time data, and market intelligence to minimize cost, optimize supply chains, and improve decision accuracy.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 p-10 rounded-3xl shadow-xl border border-amber-100"
          >
            <div className="flex items-center mb-6">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mr-4 shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <i className="fas fa-bullseye text-white text-2xl"></i>
              </motion.div>
              <h3 className="font-display text-3xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              To empower enterprises with seamless, data-driven, and compliant import-export solutions that accelerate growth and reduce global trade complexity.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="bg-gradient-to-br from-yellow-50 to-amber-50 p-10 rounded-3xl shadow-xl border border-yellow-100"
          >
            <div className="flex items-center mb-6">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mr-4 shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <i className="fas fa-eye text-white text-2xl"></i>
              </motion.div>
              <h3 className="font-display text-3xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              To become India's most trusted name in international sourcing, logistics, and trade intelligence — connecting businesses through innovation and reliability.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <motion.h2 
            className="font-display text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16"
            whileInView={{ scale: [0.9, 1] }}
            viewport={{ once: true }}
          >
            Our Core Values
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -15, scale: 1.05 }}
                className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6 shadow-lg mx-auto`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <i className={`fas ${value.icon} text-white text-2xl`}></i>
                </motion.div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-3 text-center">{value.title}</h3>
                <p className="text-gray-700 text-center">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* What Makes Us Different */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            What Makes Us <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Different</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {differentiators.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <i className={`fas ${item.icon} text-white text-xl`}></i>
                </motion.div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Our Leadership Team
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl shadow-xl border border-amber-100"
              >
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <i className={`fas ${member.icon} text-white text-2xl`}></i>
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-amber-600 font-medium mb-4">{member.role}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-gray-700">
                        <i className="fas fa-phone w-5 text-amber-500"></i>
                        <a href={`tel:${member.phone}`} className="hover:text-amber-600 transition-colors">{member.phone}</a>
                      </div>
                      <div className="flex items-center text-gray-700">
                        <i className="fas fa-envelope w-5 text-amber-500"></i>
                        <a href={`mailto:${member.email}`} className="hover:text-amber-600 transition-colors">{member.email}</a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Office Location */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12">
            Our <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Office</span>
          </h2>

          <motion.div
            whileHover={{ y: -10, scale: 1.02 }}
            className="max-w-3xl mx-auto bg-gradient-to-br from-white to-gray-50 p-10 rounded-3xl shadow-xl border border-gray-100 text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <i className="fas fa-map-marker-alt text-white text-2xl"></i>
            </div>
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-4">Head Office</h3>
            <p className="text-xl text-gray-700">
              Gat No. 171, Talawade, Tal Haveli,<br />
              PCMC, Pune 411062, Maharashtra, India
            </p>
          </motion.div>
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
              Ready to Partner with Us?
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Let's build your global trade success together
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -5, boxShadow: '0 20px 40px rgba(237, 125, 58, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-xl hover:from-amber-600 hover:to-orange-700 transition-all"
            >
              Contact Us Today
              <i className="fas fa-arrow-right ml-2"></i>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
