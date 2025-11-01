'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CreditCard, Sparkles, Zap, Shield, Camera, Search } from 'lucide-react';
import { AuthService } from '@/lib/auth';

export default function Home() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = AuthService.getInstance();
    if (auth.isAuthenticated()) {
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 animated-gradient opacity-20"></div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl floating-element"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl floating-element" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-pink-500/20 rounded-full blur-xl floating-element" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center"
          >
            <div className="flex items-center space-x-2">
              <CreditCard className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold gradient-text">CardVault</h1>
            </div>
            <div className="space-x-4">
              <button
                onClick={() => router.push('/auth/login')}
                className="px-6 py-2 text-blue-600 hover:text-blue-700 transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => router.push('/auth/register')}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all shimmer-button"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-6xl font-bold mb-6 gradient-text">
                Your Business Cards,
                <br />
                Beautifully Organized
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Scan, store, and manage all your business cards in one stunning digital vault.
                Never lose a contact again.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/auth/register')}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-full text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all shimmer-button"
              >
                Start Managing Cards
              </motion.button>
            </motion.div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-8 mt-20">
              {[
                {
                  icon: <Camera className="w-8 h-8" />,
                  title: 'Smart Scanning',
                  description: 'Capture cards with your camera and extract info automatically',
                  color: 'from-blue-500 to-cyan-500',
                },
                {
                  icon: <Search className="w-8 h-8" />,
                  title: 'Powerful Search',
                  description: 'Find any card instantly with advanced search and filters',
                  color: 'from-purple-500 to-pink-500',
                },
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: 'Secure Storage',
                  description: 'Your contacts are safe with enterprise-grade security',
                  color: 'from-pink-500 to-rose-500',
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="glass-card rounded-2xl p-8 card-hover"
                >
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mx-auto mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="glass-card rounded-3xl p-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              {[
                { number: '10K+', label: 'Cards Managed' },
                { number: '99.9%', label: 'Accuracy Rate' },
                { number: '5★', label: 'User Rating' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="text-5xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
