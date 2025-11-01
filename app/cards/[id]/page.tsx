'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Edit, Trash2, Mail, Phone, MapPin, Globe, Briefcase, Save, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { AuthService } from '@/lib/auth';
import { CardService, Card } from '@/lib/cards';

export default function CardDetail() {
  const router = useRouter();
  const params = useParams();
  const cardId = params.id as string;

  const [card, setCard] = useState<Card | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    position: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    notes: '',
  });

  useEffect(() => {
    loadCard();
  }, [cardId]);

  const loadCard = async () => {
    const auth = AuthService.getInstance();
    const user = auth.getUser();
    if (!user) {
      router.push('/auth/login');
      return;
    }

    const cardService = CardService.getInstance();
    const loadedCard = await cardService.getCard(cardId, user.id);

    if (loadedCard) {
      setCard(loadedCard);
      setFormData({
        name: loadedCard.name,
        companyName: loadedCard.companyName,
        position: loadedCard.position || '',
        email: loadedCard.email || '',
        phone: loadedCard.phone || '',
        address: loadedCard.address || '',
        website: loadedCard.website || '',
        notes: loadedCard.notes || '',
      });
    } else {
      router.push('/dashboard');
    }
    setLoading(false);
  };

  const handleSave = async () => {
    const auth = AuthService.getInstance();
    const user = auth.getUser();
    if (!user) return;

    const cardService = CardService.getInstance();
    const updated = await cardService.updateCard(cardId, user.id, formData);

    if (updated) {
      setCard(updated);
      setEditing(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this card?')) return;

    const auth = AuthService.getInstance();
    const user = auth.getUser();
    if (!user) return;

    const cardService = CardService.getInstance();
    const success = await cardService.deleteCard(cardId, user.id);

    if (success) {
      router.push('/dashboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-6 py-8 text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 mt-4">Loading card...</p>
        </div>
      </div>
    );
  }

  if (!card) return null;

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-6 py-8">
        <button
          onClick={() => router.push('/dashboard')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Card Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {card.images.map((image, index) => (
              <div key={index} className="glass-card rounded-2xl overflow-hidden">
                <img
                  src={image}
                  alt={`${card.name} - Image ${index + 1}`}
                  className="w-full h-auto"
                />
              </div>
            ))}
          </motion.div>

          {/* Card Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-8"
          >
            <div className="flex justify-between items-start mb-6">
              <h1 className="text-3xl font-bold gradient-text">Card Details</h1>
              <div className="flex space-x-2">
                {!editing ? (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setEditing(true)}
                      className="p-2 glass-card border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50"
                    >
                      <Edit className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDelete}
                      className="p-2 glass-card border border-red-200 text-red-600 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </motion.button>
                  </>
                ) : (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSave}
                      className="p-2 glass-card border border-green-200 text-green-600 rounded-lg hover:bg-green-50"
                    >
                      <Save className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setEditing(false);
                        loadCard();
                      }}
                      className="p-2 glass-card border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  </>
                )}
              </div>
            </div>

            {!editing ? (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{card.name}</h2>
                  <p className="text-lg text-blue-600 font-medium">{card.companyName}</p>
                  {card.position && (
                    <p className="text-gray-600 mt-1">{card.position}</p>
                  )}
                </div>

                <div className="space-y-4 pt-4 border-t">
                  {card.email && (
                    <div className="flex items-start space-x-3">
                      <Mail className="w-5 h-5 text-gray-400 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <a href={`mailto:${card.email}`} className="text-blue-600 hover:underline">
                          {card.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {card.phone && (
                    <div className="flex items-start space-x-3">
                      <Phone className="w-5 h-5 text-gray-400 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <a href={`tel:${card.phone}`} className="text-blue-600 hover:underline">
                          {card.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {card.website && (
                    <div className="flex items-start space-x-3">
                      <Globe className="w-5 h-5 text-gray-400 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500">Website</p>
                        <a
                          href={card.website.startsWith('http') ? card.website : `https://${card.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {card.website}
                        </a>
                      </div>
                    </div>
                  )}

                  {card.address && (
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="text-gray-700">{card.address}</p>
                      </div>
                    </div>
                  )}

                  {card.notes && (
                    <div className="flex items-start space-x-3">
                      <Briefcase className="w-5 h-5 text-gray-400 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500">Notes</p>
                        <p className="text-gray-700">{card.notes}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t">
                  <p className="text-xs text-gray-400">
                    Added {new Date(card.createdAt).toLocaleDateString()}
                  </p>
                  {card.updatedAt !== card.createdAt && (
                    <p className="text-xs text-gray-400">
                      Updated {new Date(card.updatedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company *</label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                  <input
                    type="text"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
