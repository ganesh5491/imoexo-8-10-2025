import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const GlitchText = ({ children, className = '' }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="relative z-10"
        animate={isGlitching ? {
          x: [0, -3, 3, -2, 2, 0],
          textShadow: [
            '0 0 0 transparent',
            '-2px 0 0 #f59e0b, 2px 0 0 #f97316',
            '2px 0 0 #f59e0b, -2px 0 0 #f97316',
            '0 0 0 transparent',
          ],
        } : {}}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
      
      {isGlitching && (
        <>
          <motion.div
            className="absolute inset-0 text-amber-500 opacity-50"
            style={{ transform: 'translate(-2px, 0)' }}
          >
            {children}
          </motion.div>
          <motion.div
            className="absolute inset-0 text-orange-500 opacity-50"
            style={{ transform: 'translate(2px, 0)' }}
          >
            {children}
          </motion.div>
        </>
      )}
    </div>
  );
};

export default GlitchText;
