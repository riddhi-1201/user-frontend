import { CheckCircle2, RefreshCw, FileText, Clock } from 'lucide-react';
import { Activity } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { motion } from 'motion/react';

interface ActivityTimelineProps {
  activities: Activity[];
}

const iconMap = {
  CheckCircle2: CheckCircle2,
  RefreshCw: RefreshCw,
  FileText: FileText,
  Clock: Clock,
};

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  const getActivityColor = (type: string) => {
    switch (type) {
      case 'entry':
        return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30';
      case 'project_update':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30';
      case 'submission':
        return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30';
      default:
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/30';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const IconComponent = iconMap[activity.icon as keyof typeof iconMap] || Clock;
            
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 relative"
              >
                {/* Timeline line */}
                {index < activities.length - 1 && (
                  <div className="absolute left-5 top-12 bottom-0 w-px bg-border" />
                )}
                
                {/* Icon */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${getActivityColor(activity.type)} flex-shrink-0 relative z-10 bg-card`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                
                {/* Content */}
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium">{activity.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTimestamp(activity.timestamp)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
