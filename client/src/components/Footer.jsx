import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerLinks = {
    Solutions: ['Global Sourcing', 'Logistics', 'Analytics', 'Compliance'],
    Company: ['About Us', 'Careers', 'Partners', 'News'],
    Resources: ['Blog', 'Case Studies', 'Documentation', 'Support'],
  };
  
  const legalLinks = ['Privacy Policy', 'Terms of Service', 'Cookie Policy'];

  return (
    <footer className="bg-white border-t border-amber-500/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-400 rounded-lg flex items-center justify-center font-bold text-gray-900 text-xl shadow-lg">
                I
              </div>
              <div>
                <div className="font-display font-bold text-gray-900 text-xl">IMOEXO</div>
                <div className="text-xs text-gray-700 tracking-widest">INTERNATIONAL</div>
              </div>
            </div>
            <p className="text-gray-700 mb-6 max-w-md">
              Empowering global trade with innovative solutions, data-driven insights, and seamless logistics since 2010.
            </p>
            <div className="flex space-x-4">
              {['linkedin-in', 'twitter', 'facebook-f', 'instagram'].map((icon) => (
                <motion.a
                  key={icon}
                  href={`https://${icon}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-white/5 hover:bg-gradient-to-br hover:from-amber-500 hover:to-orange-500 border border-white/10 rounded-lg flex items-center justify-center text-gray-700 hover:text-gray-900 transition-all duration-300"
                >
                  <i className={`fab fa-${icon}`}></i>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-display font-semibold text-gray-900 mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      whileHover={{ x: 3 }}
                      href="#"
                      className="text-gray-700 hover:text-amber-400 transition-colors text-sm"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          <div>
            <h3 className="font-display font-semibold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link}>
                  <motion.a
                    whileHover={{ x: 3 }}
                    href="#"
                    className="text-gray-700 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 Imoexo International. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Designed by <a href="https://cybaemtech.com/" className="text-amber-400 hover:underline">Cybaem Tech</a></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
