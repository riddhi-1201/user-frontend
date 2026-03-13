import { useState } from 'react';
import { Calendar, FileText, MapPin, Hash, Clock, Award, Save, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Project, WorkEntry } from '../types';
import { motion } from 'motion/react';

interface WorkEntryFormProps {
  projects: Project[];
  onSubmit: (entry: Omit<WorkEntry, 'id'>) => void;
}

export function WorkEntryForm({ projects, onSubmit }: WorkEntryFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    projectId: '',
    taskDescription: '',
    workMode: 'Office' as 'Office' | 'Remote' | 'Hybrid',
    unitsCompleted: '',
    hoursWorked: '',
    score: '',
  });

  const handleSubmit = (isDraft: boolean = false) => {
    if (!formData.projectId || !formData.taskDescription) {
      return;
    }

    const selectedProject = projects.find(p => p.id === formData.projectId);
    if (!selectedProject) return;

    const entry: Omit<WorkEntry, 'id'> = {
      date: formData.date,
      projectId: formData.projectId,
      projectName: selectedProject.name,
      projectColor: selectedProject.color,
      taskDescription: formData.taskDescription,
      workMode: formData.workMode,
      unitsCompleted: parseInt(formData.unitsCompleted) || 0,
      hoursWorked: parseInt(formData.hoursWorked) || 0,
      score: parseInt(formData.score) || 0,
      status: isDraft ? 'In Progress' : 'Completed',
      isNew: true,
    };

    onSubmit(entry);

    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      projectId: '',
      taskDescription: '',
      workMode: 'Office',
      unitsCompleted: '',
      hoursWorked: '',
      score: '',
    });
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Submit Work Entry
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date" className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="bg-input-background"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="project" className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Project Name
            </Label>
            <Select value={formData.projectId} onValueChange={(value) => setFormData({ ...formData, projectId: value })}>
              <SelectTrigger className="bg-input-background">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          project.color === 'alpha'
                            ? 'bg-blue-500'
                            : project.color === 'beta'
                            ? 'bg-green-500'
                            : project.color === 'gamma'
                            ? 'bg-purple-500'
                            : 'bg-orange-500'
                        }`}
                      />
                      {project.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="task" className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Task Description
            </Label>
            <Textarea
              id="task"
              value={formData.taskDescription}
              onChange={(e) => setFormData({ ...formData, taskDescription: e.target.value })}
              placeholder="Describe the work completed today..."
              className="bg-input-background min-h-24"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="workMode" className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Work Mode
            </Label>
            <Select value={formData.workMode} onValueChange={(value: any) => setFormData({ ...formData, workMode: value })}>
              <SelectTrigger className="bg-input-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Office">Office</SelectItem>
                <SelectItem value="Remote">Remote</SelectItem>
                <SelectItem value="Hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="units" className="flex items-center gap-2">
              <Hash className="w-4 h-4 text-primary" />
              Units Completed
            </Label>
            <Input
              id="units"
              type="number"
              value={formData.unitsCompleted}
              onChange={(e) => setFormData({ ...formData, unitsCompleted: e.target.value })}
              placeholder="0"
              className="bg-input-background"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hours" className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Hours Worked
            </Label>
            <Input
              id="hours"
              type="number"
              value={formData.hoursWorked}
              onChange={(e) => setFormData({ ...formData, hoursWorked: e.target.value })}
              placeholder="0"
              className="bg-input-background"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="score" className="flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              Score
            </Label>
            <Input
              id="score"
              type="number"
              value={formData.score}
              onChange={(e) => setFormData({ ...formData, score: e.target.value })}
              placeholder="0-100"
              max="100"
              className="bg-input-background"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            onClick={() => handleSubmit(true)}
            variant="outline"
            className="flex-1 gap-2"
          >
            <Save className="w-4 h-4" />
            Save Draft
          </Button>
          <Button
            onClick={() => handleSubmit(false)}
            className="flex-1 gap-2"
          >
            <Send className="w-4 h-4" />
            Submit Entry
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
