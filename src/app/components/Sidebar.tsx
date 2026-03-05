import { motion, AnimatePresence } from 'motion/react';
import { Home, FileText, Bell } from 'lucide-react';

interface SidebarProps {
  isDarkMode: boolean;
  activeItem: string;
  onActiveItemChange: (id: string) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ isDarkMode, activeItem, onActiveItemChange, mobileOpen, onMobileClose }: SidebarProps) {

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, badge: null },
    { id: 'missing', label: 'Missing Entry Request', icon: FileText, badge: '3' },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: '12' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={onMobileClose}
          />
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside
        className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-64 backdrop-blur-xl border-r z-40 hidden lg:block transition-colors duration-500 ${
          isDarkMode 
            ? 'bg-slate-950/50 border-blue-500/20' 
            : 'bg-white/50 border-gray-200'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Menu Items */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;

              return (
                <motion.div
                  key={item.id}
                  layout
                  className="relative"
                >
                  <motion.button
                    onClick={() => onActiveItemChange(item.id)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 relative overflow-hidden ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-500/30 to-indigo-500/30 text-blue-100 shadow-lg shadow-blue-500/20'
                        : isDarkMode
                          ? 'text-blue-300/70 hover:bg-blue-900/20 hover:text-blue-200'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    {/* Animated Active Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-indigo-500 rounded-r-full"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}

                    <div className="relative flex-shrink-0">
                      <Icon size={20} />
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full shadow-lg shadow-blue-400/50"
                        />
                      )}
                    </div>

                    <span className="text-sm flex-1 text-left whitespace-nowrap overflow-hidden">
                      {item.label}
                    </span>

                    {item.badge && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-2 py-0.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full shadow-lg shadow-red-500/30"
                      >
                        {item.badge}
                      </motion.span>
                    )}
                  </motion.button>
                </motion.div>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <motion.aside
        initial={{ x: -256 }}
        animate={{ x: mobileOpen ? 0 : -256 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-64 backdrop-blur-xl border-r z-50 lg:hidden transition-colors duration-500 ${
          isDarkMode 
            ? 'bg-slate-950/95 border-blue-500/20' 
            : 'bg-white/95 border-gray-200'
        }`}
      >
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <motion.button
                key={item.id}
                onClick={() => {
                  onActiveItemChange(item.id);
                  onMobileClose();
                }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500/30 to-indigo-500/30 text-blue-100 shadow-lg shadow-blue-500/20'
                    : isDarkMode
                      ? 'text-blue-300/70 hover:bg-blue-900/20'
                      : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full">
                    {item.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </nav>
      </motion.aside>
    </>
  );
}