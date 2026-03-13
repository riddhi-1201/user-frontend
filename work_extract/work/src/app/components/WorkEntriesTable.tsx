import { useState } from 'react';
import { Search, Filter, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { WorkEntry } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Progress } from './ui/progress';
import { motion, AnimatePresence } from 'motion/react';

interface WorkEntriesTableProps {
  entries: WorkEntry[];
}

const projectColorClasses = {
  alpha: 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30',
  beta: 'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30',
  gamma: 'bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30',
  delta: 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30',
};

export function WorkEntriesTable({ entries }: WorkEntriesTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterProject, setFilterProject] = useState('all');
  const [filterWorkMode, setFilterWorkMode] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 5;

  const filteredEntries = entries.filter((entry) => {
    const matchesSearch = 
      entry.taskDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.projectName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProject = filterProject === 'all' || entry.projectName === filterProject;
    const matchesWorkMode = filterWorkMode === 'all' || entry.workMode === filterWorkMode;
    const matchesStatus = filterStatus === 'all' || entry.status === filterStatus;
    
    return matchesSearch && matchesProject && matchesWorkMode && matchesStatus;
  });

  const totalPages = Math.ceil(filteredEntries.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const paginatedEntries = filteredEntries.slice(startIndex, startIndex + entriesPerPage);

  const uniqueProjects = Array.from(new Set(entries.map(e => e.projectName)));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20';
      case 'In Progress':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'Pending Review':
        return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20';
      case 'Rejected':
        return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20';
    }
  };

  const getWorkModeColor = (mode: string) => {
    switch (mode) {
      case 'Office':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'Remote':
        return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20';
      case 'Hybrid':
        return 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20';
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Past 7 Days Entries</CardTitle>
          <div className="flex gap-2 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search entries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64 bg-input-background"
              />
            </div>
            <Filter className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>

        <div className="flex gap-3 mt-4">
          <Select value={filterProject} onValueChange={setFilterProject}>
            <SelectTrigger className="w-48 bg-input-background">
              <SelectValue placeholder="All Projects" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              {uniqueProjects.map((project) => (
                <SelectItem key={project} value={project}>
                  {project}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterWorkMode} onValueChange={setFilterWorkMode}>
            <SelectTrigger className="w-48 bg-input-background">
              <SelectValue placeholder="All Work Modes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Work Modes</SelectItem>
              <SelectItem value="Office">Office</SelectItem>
              <SelectItem value="Remote">Remote</SelectItem>
              <SelectItem value="Hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48 bg-input-background">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Pending Review">Pending Review</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Date</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Task</TableHead>
                <TableHead>Work Mode</TableHead>
                <TableHead className="text-center">Units</TableHead>
                <TableHead className="text-center">Hours</TableHead>
                <TableHead className="text-center">Score</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence mode="popLayout">
                {paginatedEntries.map((entry, index) => (
                  <motion.tr
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0,
                      backgroundColor: entry.isNew ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
                    }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.03 }}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2 py-1 rounded text-xs">
                          {new Date(entry.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={projectColorClasses[entry.projectColor]}>
                        {entry.projectName}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-md">
                      <div className="truncate text-sm">{entry.taskDescription}</div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getWorkModeColor(entry.workMode)} variant="outline">
                        {entry.workMode}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-300 px-2 py-1 rounded font-semibold inline-block">
                        {entry.unitsCompleted}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="bg-green-500/10 text-green-700 dark:text-green-300 px-2 py-1 rounded font-semibold inline-block">
                        {entry.hoursWorked}h
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={entry.score} className="h-2" />
                        <div className="text-xs text-center font-semibold">{entry.score}%</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </TableCell>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + entriesPerPage, filteredEntries.length)} of{' '}
            {filteredEntries.length} entries
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 rounded-lg border border-border hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-lg border transition-colors ${
                  currentPage === page
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-border hover:bg-accent'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 rounded-lg border border-border hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
