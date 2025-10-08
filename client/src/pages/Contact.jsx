import { useState } from 'react';
import { motion } from 'framer-motion';
import BackgroundEffects from '../components/BackgroundEffects';
import GlitchText from '../components/GlitchText';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    country: '',
    category: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('sending');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', company: '', phone: '', country: '', category: '', message: '' });
      
      setTimeout(() => setSubmitStatus(''), 3000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(''), 3000);
    }
  };
  
  const contactInfo = [
    { 
      icon: 'fa-map-marker-alt', 
      title: 'Office', 
      info: 'Imoexo International Pvt. Ltd.\nPune, Maharashtra, India',
      color: 'from-amber-500 to-orange-600'
    },
    { 
      icon: 'fa-phone', 
      title: 'Phone', 
      info: '+91-XXX-XXX-XXXX',
      color: 'from-yellow-500 to-orange-600'
    },
    { 
      icon: 'fa-envelope', 
      title: 'Email', 
      info: 'info@t-imoexo.com',
      color: 'from-amber-600 to-orange-700'
    },
    { 
      icon: 'fa-globe', 
      title: 'Website', 
      info: 'www.t-imoexo.com',
      color: 'from-orange-500 to-amber-600'
    },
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
            Let's Connect
          </motion.div>
          
          <GlitchText>
            <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
              Get in <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Touch</span>
            </h1>
          </GlitchText>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Let's build your global trade success — we're ready to support your import-export requirements with customized, data-driven solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <motion.div 
                className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <i className={`fas ${item.icon} text-white text-2xl`}></i>
              </motion.div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-2 text-center">{item.title}</h3>
              <p className="text-gray-700 text-center whitespace-pre-line text-sm">{item.info}</p>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white to-gray-50 p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100"
          >
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-8 text-center">
              Send Us a Message
            </h2>
            
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-center"
              >
                <i className="fas fa-check-circle mr-2"></i>
                Message sent successfully! We'll get back to you soon.
              </motion.div>
            )}
            
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-center"
              >
                <i className="fas fa-exclamation-circle mr-2"></i>
                Something went wrong. Please try again.
              </motion.div>
            )}
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                    placeholder="Your Company"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                    placeholder="+91-XXX-XXX-XXXX"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                    placeholder="Your Country"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Product Category</label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  >
                    <option value="">Select a category</option>
                    <option value="electronics">Electronics & Electrical</option>
                    <option value="machinery">Machinery & Spare Parts</option>
                    <option value="consumer">Consumer Products</option>
                    <option value="food">Food & Agro Commodities</option>
                    <option value="industrial">Industrial Raw Materials</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Brief Description of Requirement *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2, boxShadow: '0 20px 40px rgba(237, 125, 58, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={submitStatus === 'sending'}
                className="w-full px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl shadow-xl hover:from-amber-600 hover:to-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus === 'sending' ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <i className="fas fa-paper-plane ml-2"></i>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid md:grid-cols-2 gap-8"
        >
          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl text-center border border-amber-100 shadow-lg"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-calendar-alt text-white text-2xl"></i>
            </div>
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-4">
              Schedule a Consultation
            </h3>
            <p className="text-gray-700 mb-6">Book a free consultation with our trade experts</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white border-2 border-amber-500 text-gray-900 font-medium rounded-xl hover:bg-amber-50 transition-all shadow-md"
            >
              Book Now
            </motion.button>
          </motion.div>

          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-br from-yellow-50 to-amber-50 p-8 rounded-2xl text-center border border-yellow-100 shadow-lg"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-file-invoice text-white text-2xl"></i>
            </div>
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-4">
              Request a Quote
            </h3>
            <p className="text-gray-700 mb-6">Get a detailed quote for your trade requirements</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white border-2 border-orange-500 text-gray-900 font-medium rounded-xl hover:bg-orange-50 transition-all shadow-md"
            >
              Get Quote
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
