import { Users, Award, FolderKanban, ChevronLeft, ChevronRight } from 'lucide-react';
import { Team } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { useState } from 'react';

interface TeamInformationProps {
  team: Team;
}

const projectColorClasses = {
  alpha: 'bg-blue-500',
  beta: 'bg-green-500',
  gamma: 'bg-purple-500',
  delta: 'bg-orange-500',
};

const projectColorBorders = {
  alpha: 'border-blue-500',
  beta: 'border-green-500',
  gamma: 'border-purple-500',
  delta: 'border-orange-500',
};

export function TeamInformation({ team }: TeamInformationProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const projectsPerView = 2;
  const maxIndex = Math.max(0, team.projects.length - projectsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20';
      case 'In Review':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'Completed':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      case 'Deadline Soon':
        return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20';
    }
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader>
        <CardTitle>Team Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-accent/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs">Team Name</span>
            </div>
            <div className="font-bold">{team.name}</div>
          </div>

          <div className="p-4 rounded-lg bg-accent/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Award className="w-4 h-4" />
              <span className="text-xs">Manager</span>
            </div>
            <div className="font-bold">{team.managerName}</div>
          </div>

          <div className="p-4 rounded-lg bg-accent/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <FolderKanban className="w-4 h-4" />
              <span className="text-xs">Active Projects</span>
            </div>
            <div className="font-bold">{team.projects.length}</div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold">Active Projects</h4>
            <div className="flex gap-2">
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className="p-1 rounded-lg hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                disabled={currentIndex >= maxIndex}
                className="p-1 rounded-lg hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-4"
              animate={{ x: -currentIndex * (100 / projectsPerView + 2) + '%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {team.projects.map((project) => (
                <div
                  key={project.id}
                  className={`flex-shrink-0 w-[calc(50%-0.5rem)] p-4 rounded-lg border-l-4 bg-card/50 hover:bg-card transition-colors ${
                    projectColorBorders[project.color]
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${projectColorClasses[project.color]}`} />
                      <h5 className="font-semibold">{project.name}</h5>
                    </div>
                    <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    <div className="text-xs text-muted-foreground">
                      Deadline: {new Date(project.deadline).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
