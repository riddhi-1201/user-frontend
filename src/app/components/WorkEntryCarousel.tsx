import { useState, type ReactNode } from "react";
import { FileText, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface WorkEntryCarouselProps {
  submitEntryContent: ReactNode;
  pastEntriesContent: ReactNode;
}

export function WorkEntryCarousel({ submitEntryContent, pastEntriesContent }: WorkEntryCarouselProps) {
  const [activeTab, setActiveTab] = useState<'submit' | 'past'>('submit');

  const tabs = [
    { id: 'submit', label: 'Missing Entry Form', icon: FileText },
    { id: 'past', label: 'Past 7 Days Entries', icon: Clock },
  ];

  return (
    <div className="space-y-4">
      {/* Navigation Bar */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-2">
        <div className="flex gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'submit' | 'past')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Carousel Content */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'submit' ? (
            <motion.div
              key="submit"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {submitEntryContent}
            </motion.div>
          ) : (
            <motion.div
              key="past"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {pastEntriesContent}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
