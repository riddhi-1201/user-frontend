import { useState } from 'react';
import { Bell, LogOut, Menu, X, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { FloatingOrbs } from './components/FloatingOrbs';
import { MissingEntryPage } from './components/MissingEntryPage';
import { NotificationsPage } from './components/NotificationsPage';
import { HomeDashboard } from './home/HomeDashboard';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeItem, setActiveItem] = useState('home');

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-500 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50'
    }`}>
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: isDarkMode 
            ? `linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px),
               linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)`
            : `linear-gradient(rgba(100, 116, 139, 0.05) 1px, transparent 1px),
               linear-gradient(90deg, rgba(100, 116, 139, 0.05) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Minimal Gradient Orbs */}
      {isDarkMode ? (
        <>
          <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-br from-teal-900/20 to-emerald-900/20 rounded-full blur-3xl" />
          <div className="fixed bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-full blur-3xl" />
        </>
      ) : (
        <>
          <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-indigo-200/30 rounded-full blur-3xl" />
          <div className="fixed bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-teal-200/30 to-emerald-200/30 rounded-full blur-3xl" />
        </>
      )}

      {/* Floating orbs background when Home is active */}
      {activeItem === 'home' && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <FloatingOrbs />
        </div>
      )}

      {/* Top Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 border-b shadow-sm transition-colors duration-500 ${
        isDarkMode
          ? 'border-slate-700 bg-slate-900/80 backdrop-blur-lg'
          : 'border-gray-200 bg-white/80 backdrop-blur-lg'
      }`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-all duration-300 ${
                isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
              }`}
            >
              {mobileMenuOpen ? (
                <X size={24} className={isDarkMode ? 'text-slate-400' : 'text-gray-500'} />
              ) : (
                <Menu size={24} className={isDarkMode ? 'text-slate-400' : 'text-gray-500'} />
              )}
            </button>
            
            {/* Logo with Glow */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/50">
                <span className="text-white text-lg">W</span>
              </div>
              <div>
                <h1 className={`text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  WorkLog Dashboard
                </h1>
                <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                  Enterprise Edition
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-slate-700 hover:bg-slate-600 text-yellow-400' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
              }`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            {/* Notification Bell */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative p-2.5 rounded-xl transition-all duration-300 group ${
                isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
              }`}
            >
              <Bell size={20} className={`transition-colors ${
                isDarkMode 
                  ? 'text-slate-400 group-hover:text-slate-200' 
                  : 'text-gray-500 group-hover:text-gray-900'
              }`} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-r from-red-400 to-pink-500 rounded-full" />
            </motion.button>

            {/* Profile Dropdown */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300"
              >
                <span className="text-sm">JD</span>
              </motion.button>

              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute right-0 mt-2 w-48 backdrop-blur-xl rounded-xl shadow-2xl overflow-hidden ${
                    isDarkMode 
                      ? 'bg-slate-800/95 border border-slate-700' 
                      : 'bg-white/95 border border-gray-200'
                  }`}
                >
                  <div className={`p-4 border-b ${isDarkMode ? 'border-slate-700' : 'border-gray-200'}`}>
                    <p className={`text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>John Doe</p>
                    <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-gray-500'}`}>john@company.com</p>
                  </div>
                  <button className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                    isDarkMode 
                      ? 'text-slate-300 hover:bg-slate-700' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}>
                    Profile Settings
                  </button>
                  <button className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                    isDarkMode 
                      ? 'text-slate-300 hover:bg-slate-700' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}>
                    Preferences
                  </button>
                </motion.div>
              )}
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 border ${
                isDarkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
                  : 'bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-900 border-gray-200'
              }`}
            >
              <LogOut size={18} />
              <span className="text-sm hidden sm:inline">Logout</span>
            </motion.button>
          </div>
        </div>
      </nav>

      <div className="flex relative z-10 pt-16">
        {/* Sidebar */}
        <Sidebar isDarkMode={isDarkMode} activeItem={activeItem} onActiveItemChange={setActiveItem} mobileOpen={mobileMenuOpen} onMobileClose={() => setMobileMenuOpen(false)} />

        {/* Main Content Area */}
        <main className="flex-1 transition-all duration-300 ml-0 lg:ml-64 overflow-y-auto h-[calc(100vh-64px)]">
          <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
            {activeItem === 'missing' ? (
              <MissingEntryPage />
            ) : activeItem === 'notifications' ? (
              <NotificationsPage />
            ) : (
              <HomeDashboard />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
