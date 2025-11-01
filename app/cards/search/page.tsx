'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Filter, X, Briefcase, Mail, Phone, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { AuthService } from '@/lib/auth';
import { CardService, Card } from '@/lib/cards';

export default function CardSearch() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<Card[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    position: '',
  });

  useEffect(() => {
    const auth = AuthService.getInstance();
    if (!auth.isAuthenticated()) {
      router.push('/auth/login');
    }
  }, []);

  const handleSearch = async () => {
    const auth = AuthService.getInstance();
    const user = auth.getUser();
    if (!user) return;

    setLoading(true);
    const cardService = CardService.getInstance();

    if (showAdvanced) {
      // Advanced search - filter by specific fields
      const allCards = await cardService.getCards(user.id, {}, 1, 1000);
      const filtered = allCards.cards.filter(card => {
        return (
          (!advancedFilters.name || card.name.toLowerCase().includes(advancedFilters.name.toLowerCase())) &&
          (!advancedFilters.companyName || card.companyName.toLowerCase().includes(advancedFilters.companyName.toLowerCase())) &&
          (!advancedFilters.email || card.email?.toLowerCase().includes(advancedFilters.email.toLowerCase())) &&
          (!advancedFilters.phone || card.phone?.includes(advancedFilters.phone)) &&
          (!advancedFilters.position || card.position?.toLowerCase().includes(advancedFilters.position.toLowerCase()))
        );
      });
      setResults(filtered);
    } else {
      // Free text search
      const searchResults = await cardService.searchCards(user.id, searchQuery);
      setResults(searchResults);
    }

    setLoading(false);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setAdvancedFilters({
      name: '',
      companyName: '',
      email: '',
      phone: '',
      position: '',
    });
    setResults([]);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Search Cards</h1>
          <p className="text-gray-600">Find any card in your collection</p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center space-x-4 mb-4">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                showAdvanced
                  ? 'bg-blue-100 text-blue-600'
                  : 'glass-card border border-gray-200 text-gray-700'
              }`}
            >
              <Filter className="w-5 h-5" />
              <span>Advanced Search</span>
            </button>

            {(searchQuery || Object.values(advancedFilters).some(v => v)) && (
              <button
                onClick={clearFilters}
                className="flex items-center space-x-2 px-4 py-2 glass-card border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                <X className="w-5 h-5" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {!showAdvanced ? (
            <div className="flex space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Search by name, company, email, phone, or notes..."
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSearch}
                disabled={!searchQuery}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all shimmer-button disabled:opacity-50"
              >
                Search
              </motion.button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={advancedFilters.name}
                    onChange={(e) => setAdvancedFilters({ ...advancedFilters, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                  <input
                    type="text"
                    value={advancedFilters.companyName}
                    onChange={(e) => setAdvancedFilters({ ...advancedFilters, companyName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Acme Corp"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={advancedFilters.email}
                    onChange={(e) => setAdvancedFilters({ ...advancedFilters, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={advancedFilters.phone}
                    onChange={(e) => setAdvancedFilters({ ...advancedFilters, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="555-0123"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                  <input
                    type="text"
                    value={advancedFilters.position}
                    onChange={(e) => setAdvancedFilters({ ...advancedFilters, position: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="CEO"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSearch}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all shimmer-button"
              >
                Search with Filters
              </motion.button>
            </div>
          )}
        </motion.div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-600 mt-4">Searching...</p>
          </div>
        ) : results.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Found {results.length} {results.length === 1 ? 'card' : 'cards'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => router.push(`/cards/${card.id}`)}
                  className="glass-card rounded-xl p-6 cursor-pointer card-hover"
                >
                  {card.images.length > 0 && (
                    <div className="mb-4 rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={card.images[0]}
                        alt={card.name}
                        className="w-full h-32 object-cover"
                      />
                    </div>
                  )}

                  <h3 className="text-lg font-bold text-gray-900 mb-1">{card.name}</h3>
                  <div className="flex items-center space-x-2 mb-3">
                    <Briefcase className="w-4 h-4 text-blue-600" />
                    <p className="text-blue-600 font-medium">{card.companyName}</p>
                  </div>

                  {card.position && (
                    <p className="text-sm text-gray-600 mb-2">{card.position}</p>
                  )}

                  <div className="space-y-1 text-sm text-gray-500">
                    {card.email && (
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span className="truncate">{card.email}</span>
                      </div>
                    )}
                    {card.phone && (
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>{card.phone}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : searchQuery || Object.values(advancedFilters).some(v => v) ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No cards found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl text-gray-600">Enter a search query to find cards</h3>
          </motion.div>
        )}
      </div>
    </div>
  );
}
