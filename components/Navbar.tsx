'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CreditCard, LogOut, User, Search } from 'lucide-react';
import { AuthService } from '@/lib/auth';

export default function Navbar() {
  const router = useRouter();
  const auth = AuthService.getInstance();
  const user = auth.getUser();

  const handleLogout = async () => {
    await auth.logout();
    router.push('/');
  };

  return (
    <nav className="glass-card border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => router.push('/dashboard')}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold gradient-text">CardVault</h1>
          </motion.div>

          <div className="flex items-center space-x-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/cards/search')}
              className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <Search className="w-5 h-5" />
              <span>Search</span>
            </motion.button>

            <div className="flex items-center space-x-3 px-4 py-2 glass-card rounded-lg">
              <User className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">{user?.name}</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  );
}
