export interface Employee {
  id: string;
  name: string;
  designation: string;
  managerId: string;
  managerName: string;
  teamId: string;
  teamName: string;
  department: string;
  status: 'Active' | 'On Leave' | 'Shift Active';
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  color: 'alpha' | 'beta' | 'gamma' | 'delta';
  progress: number;
  deadline: string;
  status: 'Active' | 'In Review' | 'Completed' | 'Deadline Soon';
}

export interface Team {
  id: string;
  name: string;
  managerId: string;
  managerName: string;
  totalMembers: number;
  projects: Project[];
}

export interface WorkEntry {
  id: string;
  date: string;
  projectId: string;
  projectName: string;
  projectColor: 'alpha' | 'beta' | 'gamma' | 'delta';
  taskDescription: string;
  workMode: 'Office' | 'Remote' | 'Hybrid';
  unitsCompleted: number;
  hoursWorked: number;
  score: number;
  status: 'Completed' | 'In Progress' | 'Pending Review' | 'Rejected';
  isNew?: boolean;
}

export interface Analytics {
  totalHoursLogged: number;
  totalUnitsCompleted: number;
  averageScore: number;
  productivityRating: number;
  attendanceScore: number;
}

export interface Activity {
  id: string;
  type: 'entry' | 'project_update' | 'submission';
  message: string;
  timestamp: string;
  icon: string;
}
