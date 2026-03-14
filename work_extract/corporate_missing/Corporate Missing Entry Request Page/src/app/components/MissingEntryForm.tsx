import { useState } from 'react';
import { Calendar, AlertTriangle, Building2, Wifi, Home } from 'lucide-react';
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

type WorkMode = 'office' | 'remote' | 'hybrid';

export function MissingEntryForm() {
  const [selectedMode, setSelectedMode] = useState<WorkMode>('office');
  const [reason, setReason] = useState('');
  const maxChars = 500;

  const workModes = [
    { id: 'office', label: 'Office', icon: Building2 },
    { id: 'remote', label: 'Remote', icon: Wifi },
    { id: 'hybrid', label: 'Hybrid', icon: Home },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Warning Banner */}
      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-b border-yellow-200 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-yellow-900">
              You have <span className="font-bold">2 remaining</span> missing entry requests this week.
            </p>
            <p className="text-xs text-yellow-700 mt-1">
              Plan your work logs carefully to avoid reaching the limit.
            </p>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Missing Work Entry Request</h2>
          <p className="text-gray-600 mt-1">Request approval for missed work log entry.</p>
        </div>

        <form className="space-y-6">
          {/* Exact Date */}
          <div>
            <Label htmlFor="date" className="text-sm font-semibold text-gray-700">
              Exact Date
            </Label>
            <div className="relative mt-2">
              <Input
                id="date"
                type="date"
                className="pl-10 h-11 rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
              />
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Work Mode */}
          <div>
            <Label className="text-sm font-semibold text-gray-700">Work Mode</Label>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {workModes.map((mode) => {
                const Icon = mode.icon;
                const isSelected = selectedMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSelectedMode(mode.id as WorkMode)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      isSelected
                        ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-md'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 mx-auto mb-2 ${
                        isSelected ? 'text-indigo-600' : 'text-gray-400'
                      }`}
                    />
                    <p
                      className={`text-sm font-medium ${
                        isSelected ? 'text-indigo-900' : 'text-gray-700'
                      }`}
                    >
                      {mode.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project and Task Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="project" className="text-sm font-semibold text-gray-700">
                Project
              </Label>
              <Select>
                <SelectTrigger
                  id="project"
                  className="mt-2 h-11 rounded-xl border-gray-300 focus:border-indigo-500 transition-all duration-200"
                >
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="project1">Website Redesign</SelectItem>
                  <SelectItem value="project2">Mobile App Development</SelectItem>
                  <SelectItem value="project3">API Integration</SelectItem>
                  <SelectItem value="project4">Database Migration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="task" className="text-sm font-semibold text-gray-700">
                Task
              </Label>
              <Select>
                <SelectTrigger
                  id="task"
                  className="mt-2 h-11 rounded-xl border-gray-300 focus:border-indigo-500 transition-all duration-200"
                >
                  <SelectValue placeholder="Select task" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="task1">Frontend Development</SelectItem>
                  <SelectItem value="task2">Backend Development</SelectItem>
                  <SelectItem value="task3">Code Review</SelectItem>
                  <SelectItem value="task4">Testing</SelectItem>
                  <SelectItem value="task5">Documentation</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Hours and Minutes Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="hours" className="text-sm font-semibold text-gray-700">
                Hours
              </Label>
              <Input
                id="hours"
                type="number"
                min="0"
                max="23"
                placeholder="0"
                className="mt-2 h-11 rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
              />
            </div>

            <div>
              <Label htmlFor="minutes" className="text-sm font-semibold text-gray-700">
                Minutes
              </Label>
              <Input
                id="minutes"
                type="number"
                min="0"
                max="59"
                placeholder="0"
                className="mt-2 h-11 rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <Label htmlFor="status" className="text-sm font-semibold text-gray-700">
              Status
            </Label>
            <Select>
              <SelectTrigger
                id="status"
                className="mt-2 h-11 rounded-xl border-gray-300 focus:border-indigo-500 transition-all duration-200"
              >
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="on-hold">On Hold</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reason for Late Entry */}
          <div>
            <Label htmlFor="reason" className="text-sm font-semibold text-gray-700">
              Reason for Late Entry
            </Label>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value.slice(0, maxChars))}
              placeholder="Please provide a detailed explanation for why this entry is being submitted late..."
              rows={5}
              maxLength={maxChars}
              className="mt-2 rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 resize-none"
            />
            <div className="flex justify-between items-center mt-2">
              <p className="text-xs text-gray-500">
                Provide a clear explanation to help expedite approval.
              </p>
              <p className="text-xs text-gray-500">
                <span className={reason.length >= maxChars ? 'text-red-500 font-semibold' : ''}>
                  {reason.length}
                </span>
                /{maxChars}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              className="px-6 h-11 rounded-xl border-gray-300 hover:bg-gray-50 transition-all duration-200"
            >
              Clear
            </Button>
            <Button
              type="submit"
              className="px-8 h-11 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all duration-200"
            >
              Request Entry
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
