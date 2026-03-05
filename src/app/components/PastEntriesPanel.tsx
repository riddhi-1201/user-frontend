import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import { useState } from 'react';

export function PastEntriesPanel() {
  const [isExpanded, setIsExpanded] = useState(false);

  // Mock data for past entries
  const pastEntries = [
    {
      id: 1,
      date: '2026-02-12',
      workMode: 'Office',
      project: 'Dashboard Redesign',
      task: 'Development',
      units: 45,
      hours: 6.5,
      status: 'Completed',
    },
    {
      id: 2,
      date: '2026-02-11',
      workMode: 'Remote',
      project: 'API Integration',
      task: 'Development',
      units: 38,
      hours: 7.0,
      status: 'Completed',
    },
    {
      id: 3,
      date: '2026-02-10',
      workMode: 'Hybrid',
      project: 'Mobile App',
      task: 'Testing',
      units: 52,
      hours: 8.0,
      status: 'Completed',
    },
    {
      id: 4,
      date: '2026-02-09',
      workMode: 'Office',
      project: 'Dashboard Redesign',
      task: 'Design',
      units: 40,
      hours: 7.5,
      status: 'Completed',
    },
    {
      id: 5,
      date: '2026-02-08',
      workMode: 'Remote',
      project: 'API Integration',
      task: 'Development',
      units: 35,
      hours: 6.0,
      status: 'In Progress',
    },
    {
      id: 6,
      date: '2026-02-07',
      workMode: 'Office',
      project: 'Documentation',
      task: 'Meeting',
      units: 20,
      hours: 4.5,
      status: 'Completed',
    },
    {
      id: 7,
      date: '2026-02-06',
      workMode: 'Remote',
      project: 'Mobile App',
      task: 'Development',
      units: 48,
      hours: 8.0,
      status: 'Completed',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-700';
      case 'In Progress':
        return 'bg-blue-100 text-blue-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'Blocked':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="rounded-[20px] shadow-lg border overflow-hidden transition-colors duration-500 bg-white border-gray-100 dark:bg-[color:var(--form-bg)] dark:border-blue-400/30">
      {/* Header Strip */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ backgroundColor: '#F9FAFB' }}
        className="w-full px-8 py-5 flex items-center justify-between transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-lg flex items-center justify-center">
            <Calendar size={20} className="text-white" />
          </div>
          <div className="text-left">
            <h3 className="text-lg text-[#0F172A]">Past 7 Days Entries</h3>
            <p className="text-sm text-gray-500">View your recent work logs</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown size={24} className="text-gray-600" />
        </motion.div>
      </motion.button>

      {/* Expandable Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-gray-100">
              {/* Table Container */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-50 to-blue-50">
                      <th className="px-6 py-4 text-left text-xs text-gray-700 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-4 text-left text-xs text-gray-700 uppercase tracking-wider">
                        Work Mode
                      </th>
                      <th className="px-6 py-4 text-left text-xs text-gray-700 uppercase tracking-wider">
                        Project
                      </th>
                      <th className="px-6 py-4 text-left text-xs text-gray-700 uppercase tracking-wider">
                        Task
                      </th>
                      <th className="px-6 py-4 text-left text-xs text-gray-700 uppercase tracking-wider">
                        Units
                      </th>
                      <th className="px-6 py-4 text-left text-xs text-gray-700 uppercase tracking-wider">
                        Hours
                      </th>
                      <th className="px-6 py-4 text-left text-xs text-gray-700 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pastEntries.map((entry, index) => (
                      <motion.tr
                        key={entry.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ backgroundColor: '#F9FAFB' }}
                        className="border-b border-gray-100 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(entry.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {entry.workMode}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {entry.project}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {entry.task}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {entry.units}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {entry.hours}h
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-3 py-1 text-xs rounded-full ${getStatusColor(
                              entry.status
                            )}`}
                          >
                            {entry.status}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary Footer */}
              <div className="px-8 py-5 bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-100">
                <div className="flex flex-wrap gap-8 text-sm">
                  <div>
                    <span className="text-gray-600">Total Entries: </span>
                    <span className="text-[#0F172A]">{pastEntries.length}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Total Hours: </span>
                    <span className="text-[#0F172A]">
                      {pastEntries.reduce((sum, entry) => sum + entry.hours, 0).toFixed(1)}h
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Total Units: </span>
                    <span className="text-[#0F172A]">
                      {pastEntries.reduce((sum, entry) => sum + entry.units, 0)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Average Daily Hours: </span>
                    <span className="text-[#0F172A]">
                      {(pastEntries.reduce((sum, entry) => sum + entry.hours, 0) / 7).toFixed(1)}h
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
