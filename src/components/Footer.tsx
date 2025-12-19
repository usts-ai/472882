import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { name: 'Facebook', icon: '📘' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Instagram', icon: '📷' },
    { name: 'LinkedIn', icon: '💼' }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full bg-gradient-to-r from-[#002D62] to-[#333333] text-white mt-16"
    >
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#98FF98]">PharmaSearch</h3>
            <p className="text-gray-300 text-sm">
              Trouvez rapidement vos médicaments dans les pharmacies près de chez vous.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Liens utiles</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5, color: '#98FF98' }}
                  className="block transition-colors"
                >
                  Mentions légales
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5, color: '#98FF98' }}
                  className="block transition-colors"
                >
                  Politique de confidentialité
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5, color: '#98FF98' }}
                  className="block transition-colors"
                >
                  Conditions d'utilisation
                </motion.a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl hover:bg-[#98FF98] transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2024 PharmaSearch. Tous droits réservés.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
