import React from 'react';
import { Task, Priority, User } from '../types';
import { TrashIcon, EditIcon, CalendarIcon, DepartmentIcon, BellIcon, UserIcon, ChatBubbleLeftIcon } from './icons';

interface TaskCardProps {
  task: Task;
  users: User[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (task: Task, newStatus: Task['status']) => void;
}

const priorityClasses = {
  [Priority.High]: 'border-t-4 border-red-500',
  [Priority.Medium]: 'border-t-4 border-yellow-500',
  [Priority.Low]: 'border-t-4 border-blue-500',
};

const TaskCard: React.FC<TaskCardProps> = ({ task, users, onEdit, onDelete, onStatusChange }) => {
  const assignedUser = users.find(u => u.id === task.assignedUserId);

  return (
    <div className={`bg-gray-800 p-4 rounded-lg shadow-lg mb-4 flex flex-col justify-between hover:bg-gray-700 transition-colors duration-200 ${priorityClasses[task.priority]}`}>
      <div>
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg text-gray-100 mb-2">{task.title}</h3>
          <div className="flex items-center space-x-2 text-gray-400">
            <button onClick={() => onEdit(task)} className="hover:text-blue-400 transition-colors">
              <EditIcon />
            </button>
            <button onClick={() => onDelete(task.id)} className="hover:text-red-400 transition-colors">
              <TrashIcon />
            </button>
          </div>
        </div>
        <p className="text-gray-300 text-sm mb-4">{task.description}</p>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-gray-400">
        <div className="flex flex-wrap gap-x-4 gap-y-2 mb-2 sm:mb-0">
          <span className="flex items-center gap-1.5">
            <CalendarIcon />
            {task.dueDate}
          </span>
          {task.followUpDate && (
            <span className="flex items-center gap-1.5 text-purple-400">
                <BellIcon />
                {task.followUpDate}
            </span>
          )}
          {task.notes && task.notes.length > 0 && (
            <span className="flex items-center gap-1.5 text-gray-400">
              <ChatBubbleLeftIcon />
              {task.notes.length}
            </span>
          )}
          <span className="flex items-center gap-1.5 bg-gray-700 px-2 py-1 rounded">
            <DepartmentIcon />
            {task.department}
          </span>
           {assignedUser && (
            <span className="flex items-center gap-1.5 bg-gray-700 px-2 py-1 rounded">
                <UserIcon />
                {assignedUser.name}
            </span>
          )}
        </div>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task, e.target.value as Task['status'])}
          className="bg-gray-700 text-white rounded px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="للعمل">للعمل</option>
          <option value="قيد التنفيذ">قيد التنفيذ</option>
          <option value="مكتملة">مكتملة</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;