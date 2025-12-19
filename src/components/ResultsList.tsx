import { motion } from 'framer-motion';
import { Medicament } from '../data/mockData';
import ResultCard from './ResultCard';

interface ResultsListProps {
  results: Medicament[];
  sortBy: 'prix' | 'distance' | 'stock';
  onSortChange: (sort: 'prix' | 'distance' | 'stock') => void;
}

const ResultsList = ({ results, sortBy, onSortChange }: ResultsListProps) => {
  if (results.length === 0) {
    return null;
  }

  const sortedResults = [...results].sort((a, b) => {
    switch (sortBy) {
      case 'prix':
        return a.prix - b.prix;
      case 'distance':
        return a.distance - b.distance;
      case 'stock':
        return b.stock - a.stock;
      default:
        return 0;
    }
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-5xl mx-auto mt-8"
    >
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#002D62]">
          {results.length} résultat{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
        </h2>
        
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-gray-600 font-medium">Trier par :</span>
          {(['prix', 'distance', 'stock'] as const).map((sort) => (
            <motion.button
              key={sort}
              onClick={() => onSortChange(sort)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                sortBy === sort
                  ? 'bg-gradient-to-r from-[#00AEEF] to-[#98FF98] text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {sort === 'prix' ? '💰 Prix' : sort === 'distance' ? '📍 Distance' : '📦 Stock'}
            </motion.button>
          ))}
        </div>
      </div>
      
      <div className="space-y-4">
        {sortedResults.map((medicament, index) => (
          <ResultCard key={medicament.id} medicament={medicament} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

export default ResultsList;
