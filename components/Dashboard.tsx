
import React, { useState, useEffect } from 'react';
import { Task, TaskStatus, User } from '../types';
import { getDailyBriefing } from '../services/geminiService';
import TaskCard from './TaskCard';

interface DashboardProps {
  tasks: Task[];
  users: User[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (task: Task, newStatus: TaskStatus) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ tasks, users, onEdit, onDelete, onStatusChange }) => {
  const [briefing, setBriefing] = useState<string>('... جارٍ إعداد الملخص اليومي');
  const [isLoadingBriefing, setIsLoadingBriefing] = useState(true);

  useEffect(() => {
    const fetchBriefing = async () => {
      setIsLoadingBriefing(true);
      const newBriefing = await getDailyBriefing(tasks);
      setBriefing(newBriefing);
      setIsLoadingBriefing(false);
    };
    fetchBriefing();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <div className="bg-gray-800/50 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">الملخص اليومي</h2>
          <div className="bg-gray-900 rounded p-4 border border-gray-700 min-h-[200px]">
            {isLoadingBriefing ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-400">... جارٍ التفكير</p>
              </div>
            ) : (
              <p className="text-gray-300 whitespace-pre-wrap">{briefing}</p>
            )}
          </div>
        </div>
      </div>
      <div className="lg:col-span-2">
         <div className="bg-gray-800/50 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">جميع المهام</h2>
          <div className="space-y-4 h-[65vh] overflow-y-auto pr-2">
            {tasks.length > 0 ? tasks.map(task => (
              <TaskCard key={task.id} task={task} users={users} onEdit={onEdit} onDelete={onDelete} onStatusChange={onStatusChange} />
            )) : <p className="text-gray-400">لا توجد مهام حاليًا. قم بإضافة مهمة جديدة للبدء.</p>}
          </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;