import { useState } from 'react';
import { FileText, Calendar, MessageSquare, MapPin, Clock, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface SubmitWorkEntryProps {
  onSubmit: (entry: {
    date: string;
    project: string;
    task: string;
    workMode: string;
    hours: string;
    score: string;
  }) => void;
}

export function SubmitWorkEntry({ onSubmit }: SubmitWorkEntryProps) {
  const [formData, setFormData] = useState({
    date: '',
    project: '',
    task: '',
    workMode: 'Office',
    hours: '',
    score: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.date && formData.project && formData.task) {
      onSubmit(formData);
      // Reset form
      setFormData({
        date: '',
        project: '',
        task: '',
        workMode: 'Office',
        hours: '',
        score: '',
      });
    }
  };

  const handleSaveDraft = () => {
    console.log('Draft saved');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <FileText className="w-5 h-5 text-gray-700" />
        <h2 className="text-lg font-bold text-gray-900">Submit Work Entry</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Date and Project Name Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="date" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="mt-2 h-10 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
            />
          </div>

          <div>
            <Label htmlFor="project" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Project Name
            </Label>
            <Select value={formData.project} onValueChange={(value) => setFormData({ ...formData, project: value })}>
              <SelectTrigger
                id="project"
                className="mt-2 h-10 rounded-lg border-gray-300 focus:border-indigo-500 transition-all duration-200"
              >
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Website Redesign">Website Redesign</SelectItem>
                <SelectItem value="Mobile App Development">Mobile App Development</SelectItem>
                <SelectItem value="API Integration">API Integration</SelectItem>
                <SelectItem value="Database Migration">Database Migration</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Task Description */}
        <div>
          <Label htmlFor="task" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Task Description
          </Label>
          <Textarea
            id="task"
            value={formData.task}
            onChange={(e) => setFormData({ ...formData, task: e.target.value })}
            placeholder="Describe the work completed today..."
            rows={4}
            className="mt-2 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 resize-none"
          />
        </div>

        {/* Work Mode and Units Completed Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="workMode" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Work Mode
            </Label>
            <Select value={formData.workMode} onValueChange={(value) => setFormData({ ...formData, workMode: value })}>
              <SelectTrigger
                id="workMode"
                className="mt-2 h-10 rounded-lg border-gray-300 focus:border-indigo-500 transition-all duration-200"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Office">Office</SelectItem>
                <SelectItem value="Remote">Remote</SelectItem>
                <SelectItem value="Hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="units" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Units Completed
            </Label>
            <Input
              id="units"
              type="text"
              placeholder="e.g., 3 modules"
              className="mt-2 h-10 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
            />
          </div>
        </div>

        {/* Hours Worked and Score Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="hours" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Hours Worked
            </Label>
            <Input
              id="hours"
              type="number"
              min="0"
              step="0.5"
              value={formData.hours}
              onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
              placeholder="0"
              className="mt-2 h-10 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
            />
          </div>

          <div>
            <Label htmlFor="score" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Score
            </Label>
            <Input
              id="score"
              type="number"
              min="0"
              max="100"
              value={formData.score}
              onChange={(e) => setFormData({ ...formData, score: e.target.value })}
              placeholder="0 - 100"
              className="mt-2 h-10 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            onClick={handleSaveDraft}
            variant="outline"
            className="flex-1 h-11 rounded-lg border-gray-300 hover:bg-gray-50 transition-all duration-200 font-medium"
          >
            <FileText className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button
            type="submit"
            className="flex-1 h-11 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all duration-200 font-medium"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Submit Entry
          </Button>
        </div>
      </form>
    </div>
  );
}
