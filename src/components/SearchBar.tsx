import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';

interface SearchBarProps {
  onSearch: (terme: string) => void;
  isLoading?: boolean;
}

const SearchBar = ({ onSearch, isLoading = false }: SearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full max-w-2xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="relative">
        <motion.div
          whileFocus={{ scale: 1.02 }}
          className="relative"
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Recherchez un médicament..."
            className="w-full px-6 py-4 md:py-5 text-lg md:text-xl rounded-full border-2 border-[#ADD8E6] focus:border-[#00AEEF] focus:outline-none shadow-lg focus:shadow-xl transition-all duration-300 bg-white text-[#002D62] placeholder-gray-400"
          />
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#00AEEF] to-[#98FF98] text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '⏳' : '🔍'}
          </motion.button>
        </motion.div>
      </form>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center mt-4 text-gray-600 text-sm md:text-base"
      >
        Trouvez le meilleur prix et la disponibilité en temps réel
      </motion.p>
    </motion.div>
  );
};

export default SearchBar;
