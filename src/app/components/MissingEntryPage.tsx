import { useState } from "react";
import { ActivityTimeline } from "./ActivityTimeline";
import { EmployeeOverview } from "./EmployeeOverview";
import { EntryRequestSummary } from "./EntryRequestSummary";
import { RecentRequests } from "./RecentRequests";
import { RemainingEntriesAlert } from "./RemainingEntriesAlert";
import { SubmitWorkEntry } from "./SubmitWorkEntry";
import { TeamInformation } from "./TeamInformation";
import { WorkEntryCarousel } from "./WorkEntryCarousel";
import { WeeklyOverview } from "./WeeklyOverview";

type Activity = {
  id: string;
  type: "requested" | "approved" | "rejected" | "submitted";
  title: string;
  description: string;
  time: string;
};

export function MissingEntryPage() {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: "1",
      type: "approved",
      title: "Entry Approved",
      description: "Website Redesign - Mar 10",
      time: "2 hours ago",
    },
    {
      id: "2",
      type: "requested",
      title: "Entry Requested",
      description: "Mobile App Dev - Mar 09",
      time: "1 day ago",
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
      type: "submitted",
      title: "Entry Submitted",
      description: `${entry.project} - ${entry.hours}h (${entry.workMode})`,
      time: "Just now",
    };

    setActivities([newActivity, ...activities]);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-indigo-600">
          MISSING ENTRY REQUEST
        </p>
        <h1 className="text-3xl font-bold text-gray-900">
          Missing Entry Request
        </h1>
        <p className="text-gray-600">
          File, track, and review missing work log entries in one place.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmployeeOverview />
        <TeamInformation />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            Performance Analytics
          </h2>
          <span className="text-sm text-gray-500">
            Snapshot for the current month
          </span>
        </div>
        <EntryRequestSummary />
      </section>

      <WeeklyOverview />

      <RemainingEntriesAlert />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <WorkEntryCarousel
            submitEntryContent={<SubmitWorkEntry onSubmit={handleSubmitEntry} />}
            pastEntriesContent={<RecentRequests />}
          />
        </div>
        <ActivityTimeline activities={activities} />
      </div>
    </div>
  );
}
