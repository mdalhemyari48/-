
import React from 'react';
import { Task, TaskStatus, User } from '../types';
import TaskCard from './TaskCard';

interface TaskBoardProps {
  tasks: Task[];
  users: User[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (task: Task, newStatus: TaskStatus) => void;
}

const columns: { title: string; status: TaskStatus }[] = [
  { title: 'للعمل', status: TaskStatus.Todo },
  { title: 'قيد التنفيذ', status: TaskStatus.InProgress },
  { title: 'مكتملة', status: TaskStatus.Done },
];

const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, users, onEdit, onDelete, onStatusChange }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map(column => (
        <div key={column.status} className="bg-gray-800/50 rounded-lg p-4">
          <h2 className="text-xl font-bold text-white mb-4 border-b-2 border-gray-700 pb-2">{column.title} ({tasks.filter(t => t.status === column.status).length})</h2>
          <div className="space-y-4 h-[65vh] overflow-y-auto pr-2">
            {tasks
              .filter(task => task.status === column.status)
              .map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  users={users}
                  onEdit={onEdit} 
                  onDelete={onDelete} 
                  onStatusChange={onStatusChange}
                />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskBoard;