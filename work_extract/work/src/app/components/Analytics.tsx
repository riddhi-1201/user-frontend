import { Clock, TrendingUp, Target, Award, Calendar } from 'lucide-react';
import { Analytics as AnalyticsType } from '../types';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalyticsProps {
  analytics: AnalyticsType;
}

const miniChartData = [
  { value: 45 },
  { value: 52 },
  { value: 48 },
  { value: 60 },
  { value: 55 },
  { value: 58 },
  { value: 62 },
];

export function Analytics({ analytics }: AnalyticsProps) {
  const kpiCards = [
    {
      icon: Clock,
      label: 'Total Hours Logged',
      value: analytics.totalHoursLogged,
      unit: 'hrs',
      trend: '+12%',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      chartColor: '#3b82f6',
    },
    {
      icon: Target,
      label: 'Total Units Completed',
      value: analytics.totalUnitsCompleted,
      unit: 'units',
      trend: '+8%',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      chartColor: '#10b981',
    },
    {
      icon: Award,
      label: 'Average Score',
      value: analytics.averageScore,
      unit: '%',
      trend: '+5%',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      chartColor: '#8b5cf6',
    },
    {
      icon: TrendingUp,
      label: 'Productivity Rating',
      value: analytics.productivityRating,
      unit: '/5',
      trend: '+0.3',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      chartColor: '#f59e0b',
    },
    {
      icon: Calendar,
      label: 'Attendance Score',
      value: analytics.attendanceScore,
      unit: '%',
      trend: 'Perfect',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      chartColor: '#10b981',
    },
  ];

  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Performance Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                      <Icon className={`w-6 h-6 ${kpi.color}`} />
                    </div>
                    <div className={`text-xs font-semibold px-2 py-1 rounded ${kpi.bgColor} ${kpi.color}`}>
                      {kpi.trend}
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-2xl font-bold">
                      {kpi.value}
                      <span className="text-sm text-muted-foreground ml-1">{kpi.unit}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{kpi.label}</div>
                  </div>

                  <div className="h-12">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={miniChartData}>
                        <defs>
                          <linearGradient id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={kpi.chartColor} stopOpacity={0.3} />
                            <stop offset="100%" stopColor={kpi.chartColor} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'var(--popover)',
                            border: '1px solid var(--border)',
                            borderRadius: '0.5rem',
                            fontSize: '12px',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke={kpi.chartColor}
                          strokeWidth={2}
                          fill={`url(#gradient-${index})`}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
