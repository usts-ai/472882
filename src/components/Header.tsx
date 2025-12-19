import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] shadow-lg"
    >
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-md">
              <span className="text-2xl md:text-3xl">💊</span>
            </div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#002D62]">
              PharmaSearch
            </h1>
          </motion.div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <motion.a
              href="#"
              whileHover={{ y: -2 }}
              className="text-[#002D62] font-medium hover:text-[#00AEEF] transition-colors"
            >
              Accueil
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ y: -2 }}
              className="text-[#002D62] font-medium hover:text-[#00AEEF] transition-colors"
            >
              À propos
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ y: -2 }}
              className="text-[#002D62] font-medium hover:text-[#00AEEF] transition-colors"
            >
              Contact
            </motion.a>
          </nav>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
