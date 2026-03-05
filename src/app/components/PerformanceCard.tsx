import { motion } from 'motion/react';
import { Clock, CheckCircle2, TrendingUp, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

export function PerformanceCard() {
  const [hasEntries] = useState(true); // Set to false to show empty state

  // Mock data for the productivity chart
  const productivityData = [
    { hour: '9AM', value: 65 },
    { hour: '10AM', value: 78 },
    { hour: '11AM', value: 85 },
    { hour: '12PM', value: 70 },
    { hour: '1PM', value: 60 },
    { hour: '2PM', value: 82 },
    { hour: '3PM', value: 90 },
    { hour: '4PM', value: 88 },
    { hour: '5PM', value: 75 },
  ];

  // Progress bar data
  const progressMetrics = [
    { label: 'Efficiency', value: 87, color: 'from-[#22C55E] to-[#16A34A]' },
    { label: 'Deadline Compliance', value: 92, color: 'from-[#6366F1] to-[#8B5CF6]' },
    { label: 'Focus Score', value: 78, color: 'from-[#F59E0B] to-[#D97706]' },
  ];

  if (!hasEntries) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-[20px] shadow-lg border border-gray-100 p-8 min-h-[600px] flex items-center justify-center"
      >
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
            <BarChart3 size={40} className="text-gray-400" />
          </div>
          <h3 className="text-xl text-gray-600 mb-2">No entries yet</h3>
          <p className="text-gray-400">Log your work to see insights</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-[20px] shadow-lg border border-gray-100 p-8"
    >
      <div className="mb-6">
        <h3 className="text-2xl text-[#0F172A] mb-1">Today's Performance</h3>
        <p className="text-sm text-gray-500">Your productivity metrics for today</p>
      </div>

      {/* KPI Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-lg flex items-center justify-center">
              <Clock size={24} className="text-white" />
            </div>
          </div>
          <div className="text-3xl text-[#0F172A] mb-1">7.5h</div>
          <div className="text-sm text-gray-600">Total Hours</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#22C55E] to-[#16A34A] rounded-lg flex items-center justify-center">
              <CheckCircle2 size={24} className="text-white" />
            </div>
          </div>
          <div className="text-3xl text-[#0F172A] mb-1">12</div>
          <div className="text-sm text-gray-600">Tasks Completed</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#8B5CF6] to-[#A855F7] rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-white" />
            </div>
          </div>
          <div className="text-3xl text-[#0F172A] mb-1">87%</div>
          <div className="text-sm text-gray-600">Productivity Score</div>
        </motion.div>
      </div>

      {/* Progress Bars Section */}
      <div className="mb-8 space-y-6">
        <h4 className="text-lg text-[#0F172A]">Performance Metrics</h4>
        {progressMetrics.map((metric, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-700">{metric.label}</span>
              <span className="text-sm text-[#0F172A]">{metric.value}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metric.value}%` }}
                transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
                className={`h-full bg-gradient-to-r ${metric.color} rounded-full`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Mini Analytics Chart */}
      <div>
        <h4 className="text-lg text-[#0F172A] mb-4">Hourly Productivity Trend</h4>
        <div className="h-64 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-4 border border-gray-100">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={productivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis
                dataKey="hour"
                stroke="#9CA3AF"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="#9CA3AF"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="url(#colorGradient)"
                strokeWidth={3}
                dot={{ fill: '#6366F1', r: 4 }}
                activeDot={{ r: 6 }}
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
