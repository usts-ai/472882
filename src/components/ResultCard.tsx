import { motion } from 'framer-motion';
import { Medicament } from '../data/mockData';

interface ResultCardProps {
  medicament: Medicament;
  index: number;
}

const ResultCard = ({ medicament, index }: ResultCardProps) => {
  const stockColor = medicament.stock > 20 ? 'text-green-600' : medicament.stock > 10 ? 'text-yellow-600' : 'text-red-600';
  const stockBg = medicament.stock > 20 ? 'bg-green-100' : medicament.stock > 10 ? 'bg-yellow-100' : 'bg-red-100';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl p-6 border border-gray-100 transition-all duration-300"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-bold text-[#002D62] mb-2">
            {medicament.nom}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-lg">🏥</span>
              <span className="font-semibold">{medicament.pharmacie}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">📍</span>
              <span>{medicament.distance} km</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">📍</span>
              <span className="text-xs md:text-sm">{medicament.adresse}</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className={`${stockBg} ${stockColor} px-4 py-2 rounded-lg font-semibold`}>
              <span className="text-xs md:text-sm">Stock: </span>
              <span className="text-base md:text-lg">{medicament.stock}</span>
            </div>
          </div>
          
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="bg-gradient-to-r from-[#00AEEF] to-[#98FF98] text-white px-6 py-3 rounded-lg font-bold text-xl md:text-2xl shadow-md"
          >
            {medicament.prix.toFixed(2)} €
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
