import { FileText, Clock, CheckCircle, XCircle, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "motion/react";

export function EntryRequestSummary() {
  const stats = [
    {
      label: 'Missing Entries Requested',
      value: '12',
      subtext: 'this month',
      icon: FileText,
      color: 'indigo',
      trend: 'up',
      trendText: '+3 this week',
    },
    {
      label: 'Pending Approvals',
      value: '4',
      subtext: 'requests',
      icon: Clock,
      color: 'orange',
      trend: 'up',
      trendText: '+1 this week',
    },
    {
      label: 'Approved Requests',
      value: '7',
      subtext: 'this month',
      icon: CheckCircle,
      color: 'green',
      trend: 'up',
      trendText: '+2 this week',
    },
    {
      label: 'Rejected Requests',
      value: '1',
      subtext: 'this month',
      icon: XCircle,
      color: 'red',
      trend: 'down',
      trendText: 'No change',
    },
  ];

  const colorClasses = {
    indigo: {
      bg: 'bg-gradient-to-br from-indigo-50 to-purple-50',
      icon: 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white',
      text: 'text-indigo-700',
    },
    orange: {
      bg: 'bg-gradient-to-br from-orange-50 to-amber-50',
      icon: 'bg-gradient-to-br from-orange-500 to-amber-600 text-white',
      text: 'text-orange-700',
    },
    green: {
      bg: 'bg-gradient-to-br from-green-50 to-emerald-50',
      icon: 'bg-gradient-to-br from-green-500 to-emerald-600 text-white',
      text: 'text-green-700',
    },
    red: {
      bg: 'bg-gradient-to-br from-red-50 to-rose-50',
      icon: 'bg-gradient-to-br from-red-500 to-rose-600 text-white',
      text: 'text-red-700',
    },
  };

  // Duplicate the stats so we can loop them seamlessly in a marquee-style scroll.
  const marqueeItems = [...stats, ...stats];
  const cycleSeconds = 14; // falls within the requested 12–18 seconds range

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex gap-4 w-[200%]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: cycleSeconds,
          ease: "linear",
        }}
      >
        {marqueeItems.map((stat, index) => {
          const Icon = stat.icon;
          const colors = colorClasses[stat.color as keyof typeof colorClasses];
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;

          return (
            <motion.div
              key={`${stat.label}-${index}`}
              className="min-w-[260px] lg:min-w-[280px] bg-white rounded-xl p-5 border border-gray-200 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-12 h-12 rounded-lg ${colors.icon} flex items-center justify-center shadow-md`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <motion.p
                    key={stat.value + index}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="text-3xl font-bold text-gray-900"
                  >
                    {stat.value}
                  </motion.p>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-1">{stat.label}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <TrendIcon className={`w-3.5 h-3.5 ${stat.trend === "up" ? "text-green-600" : "text-gray-400"}`} />
                  <span className="text-xs text-gray-600">{stat.trendText}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
