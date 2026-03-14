import { User, CreditCard, Briefcase, Users, Building2 } from 'lucide-react';
import { Badge } from './ui/badge';

export function EmployeeOverview() {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Employee Overview</h3>
        <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100">
          Active
        </Badge>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-semibold text-lg">SA</span>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Sarah Anderson</p>
            <p className="text-sm text-gray-600">Senior Production Engineer</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <CreditCard className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Employee ID</span>
            <span className="ml-auto font-semibold text-gray-900">EMP-2847</span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Briefcase className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Position</span>
            <span className="ml-auto font-semibold text-gray-900">Senior Production Engineer</span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Manager</span>
            <span className="ml-auto font-semibold text-gray-900">Michael Chen</span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Team</span>
            <span className="ml-auto font-semibold text-gray-900">Production Engineering</span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Building2 className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Department</span>
            <span className="ml-auto font-semibold text-gray-900">Manufacturing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
