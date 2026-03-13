import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { ThemeProvider } from './context/ThemeContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { EmployeeOverview } from './components/EmployeeOverview';
import { TeamInformation } from './components/TeamInformation';
import { Analytics } from './components/Analytics';
import { WorkEntryForm } from './components/WorkEntryForm';
import { WorkEntriesTable } from './components/WorkEntriesTable';
import { ActivityTimeline } from './components/ActivityTimeline';
import { 
  mockEmployee, 
  mockTeam, 
  initialWorkEntries, 
  initialAnalytics,
  initialActivities 
} from './data/mockData';
import { WorkEntry, Analytics as AnalyticsType, Activity } from './types';
import { motion } from 'motion/react';

function DashboardContent() {
  const [activeMenuItem, setActiveMenuItem] = useState('home');
  const [workEntries, setWorkEntries] = useState<WorkEntry[]>(initialWorkEntries);
  const [analytics, setAnalytics] = useState<AnalyticsType>(initialAnalytics);
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const handleWorkEntrySubmit = (entry: Omit<WorkEntry, 'id'>) => {
    const newEntry: WorkEntry = {
      ...entry,
      id: `WE-${Date.now()}`,
    };

    // Add to entries
    setWorkEntries([newEntry, ...workEntries]);

    // Update analytics
    const newTotalHours = analytics.totalHoursLogged + entry.hoursWorked;
    const newTotalUnits = analytics.totalUnitsCompleted + entry.unitsCompleted;
    const allScores = [...workEntries.map(e => e.score), entry.score];
    const newAvgScore = allScores.reduce((a, b) => a + b, 0) / allScores.length;

    setAnalytics({
      ...analytics,
      totalHoursLogged: newTotalHours,
      totalUnitsCompleted: newTotalUnits,
      averageScore: Math.round(newAvgScore * 10) / 10,
    });

    // Add activity
    const newActivity: Activity = {
      id: `ACT-${Date.now()}`,
      type: 'entry',
      message: `Work entry submitted for ${new Date(entry.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`,
      timestamp: new Date().toISOString(),
      icon: 'CheckCircle2',
    };
    setActivities([newActivity, ...activities]);

    // Show success toast
    toast.success("Today's entry successfully submitted!", {
      description: `Logged ${entry.hoursWorked} hours and ${entry.unitsCompleted} units for ${entry.projectName}`,
      duration: 5000,
    });
  };

  // Remove isNew flag after animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setWorkEntries(entries => 
        entries.map(entry => ({ ...entry, isNew: false }))
      );
    }, 2000);

    return () => clearTimeout(timer);
  }, [workEntries]);

  return (
    <>
      <Sidebar 
        activeItem={activeMenuItem} 
        setActiveItem={setActiveMenuItem}
        notificationCount={3}
      />
      
      <div className="ml-64">
        <Header 
          employeeName={mockEmployee.name}
          notificationCount={3}
        />

        <main className="mt-16 p-6 space-y-6">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-2">
              <h1 className="font-bold text-3xl">Welcome back, {mockEmployee.name.split(' ')[0]} 👋</h1>
              <p className="text-muted-foreground mt-1">
                Here's what's happening with your work today
              </p>
            </div>
          </motion.div>

          {/* Top Row: Employee Overview & Team Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <EmployeeOverview employee={mockEmployee} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TeamInformation team={mockTeam} />
            </motion.div>
          </div>

          {/* Analytics Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Analytics analytics={analytics} />
          </motion.div>

          {/* Work Entry Form & Activity Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="lg:col-span-2"
            >
              <WorkEntryForm 
                projects={mockTeam.projects}
                onSubmit={handleWorkEntrySubmit}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <ActivityTimeline activities={activities} />
            </motion.div>
          </div>

          {/* Work Entries Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <WorkEntriesTable entries={workEntries} />
          </motion.div>
        </main>
      </div>

      <Toaster 
        position="top-right" 
        richColors 
        closeButton 
        expand={false}
      />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DashboardContent />
    </ThemeProvider>
  );
}
