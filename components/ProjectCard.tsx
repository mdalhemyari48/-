

import React, { useEffect, useRef, useState } from 'react';
import { Project, Task, TaskStatus, ProjectType, YEMENI_GOVERNORATE_COORDS, ProjectStatus } from '../types';
import { TrashIcon, EditIcon, BuildingOfficeIcon, GlobeAltIcon, MapPinIcon, ExclamationTriangleIcon, ChevronDownIcon } from './icons';

// Make Leaflet's 'L' available globally
declare const L: any;

interface ProjectCardProps {
  project: Project;
  tasks: Task[];
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, tasks, onEdit, onDelete }) => {
  const [isTasksVisible, setIsTasksVisible] = useState(false);
  const projectTasks = tasks.filter(task => task.projectId === project.id);
  const completedTasks = projectTasks.filter(task => task.status === TaskStatus.Done).length;
  const totalTasks = projectTasks.length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdueTasks = projectTasks.filter(
    task => new Date(task.dueDate) < today && task.status !== TaskStatus.Done
  );


  useEffect(() => {
    if (mapContainer.current && !mapInstance.current && typeof L !== 'undefined') { // Only initialize once
      const coords = YEMENI_GOVERNORATE_COORDS[project.governorate];
      if (coords) {
        const map = L.map(mapContainer.current, {
            center: coords,
            zoom: 7,
            zoomControl: false,
            dragging: false,
            scrollWheelZoom: false,
            doubleClickZoom: false,
            touchZoom: false,
        });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);
        L.marker(coords).addTo(map);
        mapInstance.current = map;
      }
    }
  }, [project.governorate]);


  const getProjectStatus = (): { text: string; className: string; icon?: React.ReactNode } => {
    // Manually set status takes precedence
    if (project.status === ProjectStatus.Completed) {
        return { text: 'مكتمل', className: 'bg-green-500/20 text-green-400' };
    }
    if (project.status === ProjectStatus.OnHold) {
        return { text: 'معلق', className: 'bg-purple-500/20 text-purple-400' };
    }

    // Automatic calculation for 'Active' projects
    if (totalTasks > 0 && progress >= 95) {
      return { text: 'مكتمل', className: 'bg-green-500/20 text-green-400' };
    }

    const isOverdue = overdueTasks.length > 0;

    if (isOverdue) {
        return { 
            text: 'في خطر', 
            className: 'bg-red-500/20 text-red-400',
            icon: <ExclamationTriangleIcon className="w-4 h-4" />
        };
    }
    
    const upcomingDateLimit = new Date();
    upcomingDateLimit.setDate(today.getDate() + 3);

    const isUpcomingRisk = projectTasks.some(task => {
        const dueDate = new Date(task.dueDate);
        return dueDate >= today && dueDate < upcomingDateLimit && task.status === TaskStatus.Todo;
    });

    if (isUpcomingRisk) {
        return { 
            text: 'في خطر', 
            className: 'bg-yellow-500/20 text-yellow-400', 
            icon: <ExclamationTriangleIcon className="w-4 h-4" />
        };
    }

    return { text: 'في المسار الصحيح', className: 'bg-blue-500/20 text-blue-400' };
  };

  const getStatusIndicatorClass = (status: TaskStatus): string => {
      switch (status) {
          case TaskStatus.Done:
              return 'bg-green-500';
          case TaskStatus.InProgress:
              return 'bg-yellow-500';
          case TaskStatus.Todo:
          default:
              return 'bg-gray-500';
      }
  };


  const status = getProjectStatus();

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col justify-between hover:bg-gray-700 transition-colors duration-200">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-xl text-gray-100">{project.name}</h3>
          <div className="flex items-center space-x-2 text-gray-400">
            <button onClick={() => onEdit(project)} className="hover:text-blue-400 transition-colors">
              <EditIcon />
            </button>
            <button onClick={() => onDelete(project.id)} className="hover:text-red-400 transition-colors">
              <TrashIcon />
            </button>
          </div>
        </div>
        
        <div className="mb-4">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${status.className}`}>
                {status.icon}
                {status.text}
            </span>
        </div>

        <p className="text-gray-300 text-sm mb-6 h-10 overflow-hidden">{project.description}</p>
      </div>
      <div>
        <div className="flex justify-between items-center mb-2 text-sm text-gray-400">
          <span>التقدم</span>
          <span>{completedTasks} / {totalTasks} مهام</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        
        {overdueTasks.length > 0 && (
          <div className="my-4 border-t-2 border-red-500/20 pt-3">
            <h4 className="text-sm font-semibold text-red-400 mb-2 flex items-center gap-1.5">
              <ExclamationTriangleIcon className="w-4 h-4" />
              مهام متأخرة
            </h4>
            <div className="space-y-1 max-h-24 overflow-y-auto pr-2">
              {overdueTasks.map(task => (
                <div key={task.id} className="flex justify-between items-center text-xs text-gray-400 bg-gray-900/50 p-1.5 rounded">
                  <span className="truncate pr-2" title={task.title}>{task.title}</span>
                  <span className="font-semibold text-red-400 flex-shrink-0">{task.dueDate}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {totalTasks > 0 && (
             <div className="mb-4 border-t border-gray-700 pt-3">
                <button
                    onClick={() => setIsTasksVisible(!isTasksVisible)}
                    className="w-full flex justify-between items-center text-sm font-semibold text-gray-300 hover:text-white"
                >
                    <span>المهام المرتبطة ({totalTasks})</span>
                    <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isTasksVisible ? 'rotate-180' : ''}`} />
                </button>
                {isTasksVisible && (
                    <div className="mt-2 max-h-32 overflow-y-auto space-y-2 bg-gray-900/50 p-2 rounded-md">
                        {projectTasks.sort((a,b) => a.dueDate.localeCompare(b.dueDate)).map(task => (
                            <div key={task.id} className="flex items-center justify-between text-xs text-gray-400">
                                <div className="flex items-center gap-2 overflow-hidden">
                                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${getStatusIndicatorClass(task.status)}`}></span>
                                    <span className="text-gray-200 truncate" title={task.title}>{task.title}</span>
                                </div>
                                <span className="flex-shrink-0">{task.dueDate}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )}
        
        <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-1.5"><MapPinIcon /> {project.governorate}</h4>
            <div ref={mapContainer} className="h-32 w-full rounded-md z-0 border border-gray-700"></div>
        </div>


        <div className="border-t border-gray-700 pt-3 flex justify-between items-center text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
                {project.projectType === ProjectType.Internal 
                    ? <BuildingOfficeIcon className="w-4 h-4" /> 
                    : <GlobeAltIcon className="w-4 h-4" />
                }
                {project.projectType}
            </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;