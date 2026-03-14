import { Users, User, Briefcase, ArrowRight } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export function TeamInformation() {
  const projects = [
    {
      name: 'Project Alpha',
      progress: 75,
      status: 'Active',
      statusColor: 'bg-green-100 text-green-700 border-green-200',
      deadline: 'Mar 28, 2026',
    },
    {
      name: 'Project Beta',
      progress: 90,
      status: 'In Review',
      statusColor: 'bg-blue-100 text-blue-700 border-blue-200',
      deadline: 'Mar 15, 2026',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Team Information</h3>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-gray-50 rounded-xl border border-gray-200">
          <User className="w-5 h-5 text-gray-400 mx-auto mb-2" />
          <p className="text-xs text-gray-600">Team Name</p>
          <p className="text-sm font-semibold text-gray-900 mt-1">Production Engineering</p>
        </div>

        <div className="text-center p-3 bg-gray-50 rounded-xl border border-gray-200">
          <Users className="w-5 h-5 text-gray-400 mx-auto mb-2" />
          <p className="text-xs text-gray-600">Manager</p>
          <p className="text-sm font-semibold text-gray-900 mt-1">Michael Chen</p>
        </div>

        <div className="text-center p-3 bg-gray-50 rounded-xl border border-gray-200">
          <Briefcase className="w-5 h-5 text-gray-400 mx-auto mb-2" />
          <p className="text-xs text-gray-600">Active Projects</p>
          <p className="text-sm font-semibold text-gray-900 mt-1">8</p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-gray-900">Active Projects</h4>
          <Button variant="ghost" size="sm" className="text-xs h-6 px-2">
            View All <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>

        <div className="space-y-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.15,
                ease: 'easeOut'
              }}
              className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-indigo-200 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                  <p className="font-semibold text-gray-900">{project.name}</p>
                </div>
                <Badge variant="outline" className={project.statusColor}>
                  {project.status}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-semibold text-gray-900">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                    transition={{ duration: 1, delay: index * 0.15 + 0.3, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"
                  />
                </div>
                <p className="text-xs text-gray-500">Deadline: {project.deadline}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}