import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import ResultsList from '../components/ResultsList';
import { rechercherMedicament, Medicament } from '../data/mockData';

const HomePage = () => {
  const [results, setResults] = useState<Medicament[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState<'prix' | 'distance' | 'stock'>('prix');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (terme: string) => {
    setIsLoading(true);
    setHasSearched(true);
    
    setTimeout(() => {
      const foundResults = rechercherMedicament(terme);
      setResults(foundResults);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] via-[#E6E6FA] to-[#ADD8E6] flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#002D62] mb-4"
          >
            Recherchez vos médicaments
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto"
          >
            Comparez les prix et trouvez la pharmacie la plus proche avec le stock disponible
          </motion.p>
        </motion.div>

        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="inline-block text-6xl"
            >
              💊
            </motion.div>
            <p className="mt-4 text-lg text-gray-600">Recherche en cours...</p>
          </motion.div>
        )}

        {!isLoading && hasSearched && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-12"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-[#002D62] mb-2">
              Aucun résultat trouvé
            </h3>
            <p className="text-gray-600">
              Essayez avec un autre nom de médicament
            </p>
          </motion.div>
        )}

        {!isLoading && results.length > 0 && (
          <ResultsList results={results} sortBy={sortBy} onSortChange={setSortBy} />
        )}

        {!hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {[
              {
                icon: '💰',
                title: 'Prix compétitifs',
                description: 'Comparez les prix entre différentes pharmacies'
              },
              {
                icon: '📍',
                title: 'Proximité',
                description: 'Trouvez la pharmacie la plus proche de chez vous'
              },
              {
                icon: '📦',
                title: 'Disponibilité',
                description: 'Vérifiez le stock en temps réel'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-[#002D62] mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
