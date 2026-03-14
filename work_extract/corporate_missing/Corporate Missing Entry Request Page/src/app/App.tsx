import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { SubmitWorkEntry } from './components/SubmitWorkEntry';
import { EntryRequestSummary } from './components/EntryRequestSummary';
import { RecentRequests } from './components/RecentRequests';
import { ActivityTimeline } from './components/ActivityTimeline';
import { EmployeeOverview } from './components/EmployeeOverview';
import { TeamInformation } from './components/TeamInformation';
import { RemainingEntriesAlert } from './components/RemainingEntriesAlert';
import { WorkEntryCarousel } from './components/WorkEntryCarousel';

interface Activity {
  id: string;
  type: 'requested' | 'approved' | 'rejected' | 'submitted';
  title: string;
  description: string;
  time: string;
}

export default function App() {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      type: 'approved',
      title: 'Entry Approved',
      description: 'Website Redesign - Mar 10',
      time: '2 hours ago',
    },
    {
      id: '2',
      type: 'requested',
      title: 'Entry Requested',
      description: 'Mobile App Dev - Mar 09',
      time: '1 day ago',
    },
  ]);

  const handleSubmitEntry = (entry: {
    date: string;
    project: string;
    task: string;
    workMode: string;
    hours: string;
    score: string;
  }) => {
    const newActivity: Activity = {
      id: Date.now().toString(),
      type: 'submitted',
      title: 'Entry Submitted',
      description: `${entry.project} - ${entry.hours}h (${entry.workMode})`,
      time: 'Just now',
    };

    setActivities([newActivity, ...activities]);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-[1800px] mx-auto p-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, Sarah <span className="inline-block">👋</span>
            </h1>
            <p className="text-gray-600 mt-2">
              Here's what's happening with your work today
            </p>
          </div>

          {/* Top Section - Employee Overview & Team Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <EmployeeOverview />
            <TeamInformation />
          </div>

          {/* Performance Analytics Section */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Analytics</h2>
            <EntryRequestSummary />
          </div>

          {/* Remaining Entries Alert */}
          <div className="mb-8">
            <RemainingEntriesAlert />
          </div>

          {/* Main Work Entry Section with Carousel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Left - Work Entry Carousel (Larger) */}
            <div className="lg:col-span-2">
              <WorkEntryCarousel
                submitEntryContent={<SubmitWorkEntry onSubmit={handleSubmitEntry} />}
                pastEntriesContent={<RecentRequests />}
              />
            </div>

            {/* Right - Recent Activity */}
            <div className="lg:col-span-1">
              <ActivityTimeline activities={activities} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}