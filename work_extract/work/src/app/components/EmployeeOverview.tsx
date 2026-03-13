import { User, Briefcase, Users, Building2, Award } from 'lucide-react';
import { Employee } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface EmployeeOverviewProps {
  employee: Employee;
}

export function EmployeeOverview({ employee }: EmployeeOverviewProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20';
      case 'On Leave':
        return 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20';
      case 'Shift Active':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20';
    }
  };

  const infoItems = [
    { icon: User, label: 'Employee ID', value: employee.id },
    { icon: Briefcase, label: 'Designation', value: employee.designation },
    { icon: Award, label: 'Manager', value: employee.managerName },
    { icon: Users, label: 'Team', value: employee.teamName },
    { icon: Building2, label: 'Department', value: employee.department },
  ];

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Employee Overview</CardTitle>
          <Badge className={getStatusColor(employee.status)}>{employee.status}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b border-border">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg">{employee.name}</h3>
              <p className="text-sm text-muted-foreground">{employee.designation}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {infoItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-accent/50 hover:bg-accent transition-colors"
                >
                  <Icon className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">{item.label}</div>
                    <div className="font-medium">{item.value}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
