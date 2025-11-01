'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Plus, Camera, Upload, Search, Grid, List, Filter, SortAsc, CreditCard } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { AuthService } from '@/lib/auth';
import { CardService, Card } from '@/lib/cards';

export default function Dashboard() {
  const router = useRouter();
  const [cards, setCards] = useState<Card[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'name' | 'companyName' | 'createdAt'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const auth = AuthService.getInstance();
    if (!auth.isAuthenticated()) {
      router.push('/auth/login');
      return;
    }
    loadCards();
  }, [page, sortBy, sortOrder]);

  const loadCards = async () => {
    setLoading(true);
    const auth = AuthService.getInstance();
    const user = auth.getUser();
    if (!user) return;

    const cardService = CardService.getInstance();
    const result = await cardService.getCards(user.id, { sortBy, sortOrder }, page, 12);
    setCards(result.cards);
    setTotal(result.total);
    setLoading(false);
  };

  const totalPages = Math.ceil(total / 12);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold gradient-text mb-2"
          >
            Your Card Collection
          </motion.h1>
          <p className="text-gray-600">Manage and organize all your business cards</p>
        </div>

        {/* Action Bar */}
        <div className="glass-card rounded-2xl p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/cards/new?method=camera')}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all shimmer-button"
              >
                <Camera className="w-5 h-5" />
                <span>Scan Card</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/cards/new?method=upload')}
                className="flex items-center space-x-2 px-6 py-3 glass-card border border-blue-200 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
              >
                <Upload className="w-5 h-5" />
                <span>Upload Images</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/cards/new?method=manual')}
                className="flex items-center space-x-2 px-6 py-3 glass-card border border-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
              >
                <Plus className="w-5 h-5" />
                <span>Add Manually</span>
              </motion.button>
            </div>

            <div className="flex items-center space-x-3">
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 glass-card border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="createdAt">Date Added</option>
                <option value="name">Name</option>
                <option value="companyName">Company</option>
              </select>

              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="p-2 glass-card border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <SortAsc className={`w-5 h-5 ${sortOrder === 'desc' ? 'rotate-180' : ''} transition-transform`} />
              </button>

              {/* View Mode */}
              <div className="flex glass-card border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Grid/List */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-600 mt-4">Loading cards...</p>
          </div>
        ) : cards.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No cards yet</h3>
            <p className="text-gray-600 mb-6">Start by scanning or uploading your first business card</p>
            <button
              onClick={() => router.push('/cards/new?method=camera')}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all shimmer-button"
            >
              Add Your First Card
            </button>
          </motion.div>
        ) : (
          <>
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
              {cards.map((card, index) => (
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
                  <p className="text-blue-600 font-medium mb-2">{card.companyName}</p>
                  {card.position && (
                    <p className="text-sm text-gray-600 mb-2">{card.position}</p>
                  )}
                  {card.email && (
                    <p className="text-sm text-gray-500">{card.email}</p>
                  )}
                  {card.phone && (
                    <p className="text-sm text-gray-500">{card.phone}</p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2 mt-8">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 glass-card rounded-lg disabled:opacity-50"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-4 py-2 rounded-lg ${
                      p === page
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                        : 'glass-card'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 glass-card rounded-lg disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
