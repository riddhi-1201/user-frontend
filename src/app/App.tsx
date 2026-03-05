import { useState } from 'react';
import { Bell, LogOut, ChevronLeft, ChevronRight, Menu, X, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { WorkEntryWithAnalysis } from './components/WorkEntryWithAnalysis';
import { PastEntriesCard } from './components/PastEntriesCard';
import { FloatingOrbs } from './components/FloatingOrbs';
import { MissingEntryPage } from './components/MissingEntryPage';
import { NotificationsPage } from './components/NotificationsPage';

interface PastEntry {
  id: number;
  date: string;
  workMode: string;
  project: string;
  task: string;
  element: string;
  subElement: string;
  units: number;
  hours: number;
  status: string;
  notes: string;
  productivity: number;
}

const initialPastEntries: PastEntry[] = [
  {
    id: 1,
    date: '2026-02-12',
    workMode: 'Office',
    project: 'Dashboard Redesign',
    task: 'Development',
    element: 'Frontend',
    subElement: 'UI Components',
    units: 45,
    hours: 6.5,
    status: 'Completed',
    notes: 'Implemented new card components with glassmorphic design. Added animations and hover effects.',
    productivity: 92,
  },
  {
    id: 2,
    date: '2026-02-11',
    workMode: 'Remote',
    project: 'API Integration',
    task: 'Development',
    element: 'Backend',
    subElement: 'API Integration',
    units: 38,
    hours: 7.0,
    status: 'Completed',
    notes: 'Connected third-party payment gateway. Implemented error handling and retry logic.',
    productivity: 88,
  },
  {
    id: 3,
    date: '2026-02-10',
    workMode: 'Hybrid',
    project: 'Mobile App',
    task: 'Testing',
    element: 'Frontend',
    subElement: 'Optimization',
    units: 52,
    hours: 8.0,
    status: 'Completed',
    notes: 'Performed comprehensive testing on iOS and Android. Fixed 12 critical bugs.',
    productivity: 95,
  },
  {
    id: 4,
    date: '2026-02-09',
    workMode: 'Office',
    project: 'Dashboard Redesign',
    task: 'Design',
    element: 'Frontend',
    subElement: 'UI Components',
    units: 40,
    hours: 7.5,
    status: 'Completed',
    notes: 'Created high-fidelity mockups for new dashboard. Received stakeholder approval.',
    productivity: 85,
  },
  {
    id: 5,
    date: '2026-02-08',
    workMode: 'Remote',
    project: 'API Integration',
    task: 'Development',
    element: 'Backend',
    subElement: 'Database',
    units: 35,
    hours: 6.0,
    status: 'In Progress',
    notes: 'Optimizing database queries for better performance. Migration in progress.',
    productivity: 78,
  },
  {
    id: 6,
    date: '2026-02-07',
    workMode: 'Office',
    project: 'Documentation',
    task: 'Meeting',
    element: 'Backend',
    subElement: 'API Integration',
    units: 20,
    hours: 4.5,
    status: 'Completed',
    notes: 'Team sync meeting. Discussed Q1 roadmap and resource allocation.',
    productivity: 70,
  },
  {
    id: 7,
    date: '2026-02-06',
    workMode: 'Remote',
    project: 'Mobile App',
    task: 'Development',
    element: 'Frontend',
    subElement: 'UI Components',
    units: 48,
    hours: 8.0,
    status: 'Completed',
    notes: 'Built new onboarding flow with interactive animations. User testing scheduled.',
    productivity: 90,
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeItem, setActiveItem] = useState('home');
  const [pastEntries, setPastEntries] = useState<PastEntry[]>(initialPastEntries);
  const [newEntryIds, setNewEntryIds] = useState<number[]>([]);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe && currentCardIndex < 1) {
      setCurrentCardIndex(1);
    }
    if (isRightSwipe && currentCardIndex > 0) {
      setCurrentCardIndex(0);
    }
  };

  const nextCard = () => {
    if (currentCardIndex < 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const prevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };

  const handleEntriesSubmit = (submittedEntries: any[]) => {
    const today = new Date().toISOString().split('T')[0];
    const newEntries: PastEntry[] = submittedEntries.map((entry, index) => ({
      id: Math.max(...pastEntries.map(e => e.id), 0) + index + 1,
      date: today,
      workMode: entry.workMode.charAt(0).toUpperCase() + entry.workMode.slice(1),
      project: entry.project,
      task: entry.task,
      element: entry.element,
      subElement: entry.subElement,
      units: parseFloat(entry.units) || 0,
      hours: parseFloat(entry.hours) + parseFloat(entry.minutes) / 60,
      status: entry.status.charAt(0).toUpperCase() + entry.status.slice(1).toLowerCase(),
      notes: entry.notes,
      productivity: 85,
    }));

    const newIds = newEntries.map(e => e.id);
    setPastEntries([...newEntries, ...pastEntries]);
    setNewEntryIds(newIds);

    // Remove highlight after 5 seconds
    setTimeout(() => {
      setNewEntryIds([]);
    }, 5000);
  };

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
              <>
                {/* Header */}
                <div className="mb-8">
                  <h2 className={`text-4xl mb-2 bg-clip-text text-transparent transition-all duration-500 ${
                    isDarkMode
                      ? 'bg-gradient-to-r from-white to-slate-400'
                      : 'bg-gradient-to-r from-gray-900 to-gray-300'
                  }`}>
                    New Entry
                  </h2>
                  <p className={isDarkMode ? 'text-slate-400' : 'text-gray-500'}>
                    Log your work and track your daily performance
                  </p>
                </div>

                {/* Carousel Container */}
                <div className="relative mb-12">
                  <div className="flex items-center justify-center gap-6">
                    {/* Left Arrow */}
                    <motion.button
                      onClick={prevCard}
                      disabled={currentCardIndex === 0}
                      whileHover={{ scale: 1.1, x: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`hidden lg:flex items-center justify-center w-14 h-14 rounded-xl backdrop-blur-xl shadow-xl transition-all duration-300 ${
                        isDarkMode 
                          ? 'bg-slate-800/50 border border-white/10' 
                          : 'bg-white/50 border border-gray-200'
                      } ${
                        currentCardIndex === 0 
                          ? 'opacity-30 cursor-not-allowed' 
                          : isDarkMode
                            ? 'hover:bg-slate-700/50 hover:border-teal-500/50 hover:shadow-teal-500/20'
                            : 'hover:bg-white/80 hover:border-teal-500/50 hover:shadow-teal-500/20'
                      }`}
                    >
                      <ChevronLeft size={28} className="text-teal-400" />
                    </motion.button>

                    {/* Carousel Track */}
                    <div 
                      className="overflow-hidden w-full"
                      onTouchStart={onTouchStart}
                      onTouchMove={onTouchMove}
                      onTouchEnd={onTouchEnd}
                    >
                      <motion.div
                        className="flex"
                        animate={{ x: `-${currentCardIndex * 100}%` }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      >
                        {/* Card 1 - Work Entry + Today's Analysis */}
                        <div className="min-w-full px-2">
                          <motion.div
                            animate={{ scale: currentCardIndex === 0 ? 1 : 0.95, opacity: currentCardIndex === 0 ? 1 : 0.6 }}
                            transition={{ duration: 0.3 }}
                          >
                            <WorkEntryWithAnalysis isDarkMode={isDarkMode} onSubmit={handleEntriesSubmit} />
                          </motion.div>
                        </div>

                        {/* Card 2 - Past 7 Days Entries */}
                        <div className="min-w-full px-2">
                          <motion.div
                            animate={{ scale: currentCardIndex === 1 ? 1 : 0.95, opacity: currentCardIndex === 1 ? 1 : 0.6 }}
                            transition={{ duration: 0.3 }}
                          >
                            <PastEntriesCard isDarkMode={isDarkMode} entries={pastEntries} newEntryIds={newEntryIds} />
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Right Arrow */}
                    <motion.button
                      onClick={nextCard}
                      disabled={currentCardIndex === 1}
                      whileHover={{ scale: 1.1, x: 2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`hidden lg:flex items-center justify-center w-14 h-14 rounded-xl backdrop-blur-xl shadow-xl transition-all duration-300 ${
                        isDarkMode 
                          ? 'bg-slate-800/50 border border-white/10' 
                          : 'bg-white/50 border border-gray-200'
                      } ${
                        currentCardIndex === 1 
                          ? 'opacity-30 cursor-not-allowed' 
                          : isDarkMode
                            ? 'hover:bg-slate-700/50 hover:border-teal-500/50 hover:shadow-teal-500/20'
                            : 'hover:bg-white/80 hover:border-teal-500/50 hover:shadow-teal-500/20'
                      }`}
                    >
                      <ChevronRight size={28} className="text-teal-400" />
                    </motion.button>
                  </div>

                  {/* Enhanced Carousel Indicators */}
                  <div className="flex justify-center gap-3 mt-8">
                    {[
                      { label: 'New Entry', icon: '📝' },
                      { label: 'Past Entries', icon: '📊' }
                    ].map((item, index) => (
                      <motion.button
                        key={index}
                        onClick={() => setCurrentCardIndex(index)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                          currentCardIndex === index
                            ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-500/30'
                            : isDarkMode
                              ? 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 border border-white/10'
                              : 'bg-white/50 text-gray-600 hover:bg-white/80 border border-gray-200'
                        }`}
                      >
                        <span>{item.icon}</span>
                        <span className="text-sm hidden sm:inline">{item.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}