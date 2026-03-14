import { AlertTriangle } from 'lucide-react';

export function RemainingEntriesAlert() {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-base font-bold text-yellow-900 mb-1">
              Request Limit Notice
            </h3>
            <p className="text-sm font-medium text-yellow-900">
              You have <span className="font-bold text-lg">2 remaining</span> missing entry requests this week.
            </p>
            <p className="text-xs text-yellow-700 mt-2">
              Plan your work logs carefully to avoid reaching the limit. Weekly limit resets every Monday.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
