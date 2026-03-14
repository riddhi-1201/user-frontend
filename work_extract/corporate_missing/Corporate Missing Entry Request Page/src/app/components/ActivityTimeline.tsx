import { CheckCircle, Clock, XCircle, FileText } from 'lucide-react';

interface Activity {
  id: string;
  type: 'requested' | 'approved' | 'rejected' | 'submitted';
  title: string;
  description: string;
  time: string;
}

interface ActivityTimelineProps {
  activities: Activity[];
}

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  const getActivityStyle = (type: string) => {
    switch (type) {
      case 'approved':
        return {
          icon: CheckCircle,
          bgColor: 'bg-green-100',
          iconColor: 'text-green-600',
          borderColor: 'border-green-200',
        };
      case 'rejected':
        return {
          icon: XCircle,
          bgColor: 'bg-red-100',
          iconColor: 'text-red-600',
          borderColor: 'border-red-200',
        };
      case 'requested':
        return {
          icon: Clock,
          bgColor: 'bg-orange-100',
          iconColor: 'text-orange-600',
          borderColor: 'border-orange-200',
        };
      case 'submitted':
        return {
          icon: FileText,
          bgColor: 'bg-blue-100',
          iconColor: 'text-blue-600',
          borderColor: 'border-blue-200',
        };
      default:
        return {
          icon: FileText,
          bgColor: 'bg-blue-100',
          iconColor: 'text-blue-600',
          borderColor: 'border-blue-200',
        };
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Request Activity Timeline</h3>

      {activities.length === 0 ? (
        <div className="text-center py-8">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">No activities yet</p>
          <p className="text-xs text-gray-400 mt-1">Submit an entry to see it here</p>
        </div>
      ) : (
        <div className="relative space-y-4">
          {/* Timeline Line */}
          <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-200 via-purple-200 to-transparent" />

          {activities.map((activity, index) => {
            const style = getActivityStyle(activity.type);
            const Icon = style.icon;

            return (
              <div key={activity.id} className="relative flex gap-4 group">
                {/* Icon */}
                <div
                  className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full ${style.bgColor} border-2 ${style.borderColor} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200`}
                >
                  <Icon className={`w-5 h-5 ${style.iconColor}`} />
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-indigo-200 hover:shadow-md transition-all duration-200">
                    <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}