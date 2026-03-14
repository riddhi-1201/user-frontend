import { ArrowRight } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface Request {
  id: string;
  date: string;
  project: string;
  hours: string;
  status: 'approved' | 'pending' | 'rejected';
}

export function RecentRequests() {
  const requests: Request[] = [
    { id: '1', date: 'Mar 10, 2026', project: 'Website Redesign', hours: '7h 30m', status: 'approved' },
    { id: '2', date: 'Mar 09, 2026', project: 'Mobile App Dev', hours: '8h 00m', status: 'pending' },
    { id: '3', date: 'Mar 07, 2026', project: 'API Integration', hours: '6h 45m', status: 'pending' },
    { id: '4', date: 'Mar 05, 2026', project: 'Database Migration', hours: '5h 30m', status: 'approved' },
    { id: '5', date: 'Mar 03, 2026', project: 'Code Review', hours: '4h 15m', status: 'rejected' },
    { id: '6', date: 'Mar 01, 2026', project: 'Documentation', hours: '3h 00m', status: 'approved' },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'pending':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Recent Missing Entry Requests</h3>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <div className="max-h-[400px] overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Project
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Hours
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {requests.map((request, index) => (
                <tr
                  key={request.id}
                  className="hover:bg-gray-50 transition-colors duration-150 cursor-pointer"
                >
                  <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                    {request.date}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{request.project}</td>
                  <td className="px-4 py-3 text-sm text-gray-700 font-medium">{request.hours}</td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className={`${getStatusStyle(request.status)} capitalize font-medium`}
                    >
                      {request.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4">
        <Button
          variant="outline"
          className="w-full h-10 rounded-xl border-gray-300 hover:bg-gray-50 hover:border-indigo-300 transition-all duration-200 group"
        >
          <span className="font-medium">View All Requests</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
        </Button>
      </div>
    </div>
  );
}
