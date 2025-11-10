
import React from 'react';
import { Project, Task } from '../types';
import ProjectCard from './ProjectCard';
import { PlusIcon } from './icons';
import ExportDropdown from './ExportDropdown';

interface ProjectBoardProps {
  projects: Project[];
  tasks: Task[];
  onEditProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onAddProject: () => void;
  onExportProjectsCSV: () => void;
  onExportProjectsPDF: () => void;
}

const ProjectBoard: React.FC<ProjectBoardProps> = ({ projects, tasks, onEditProject, onDeleteProject, onAddProject, onExportProjectsCSV, onExportProjectsPDF }) => {
  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">لوحة المشاريع</h2>
            <div className="flex items-center gap-2">
                <ExportDropdown onExportCSV={onExportProjectsCSV} onExportPDF={onExportProjectsPDF} />
                <button 
                    onClick={onAddProject}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                    <PlusIcon className="w-5 h-5" />
                    <span>مشروع جديد</span>
                </button>
            </div>
        </div>
        {projects.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(project => (
                    <ProjectCard 
                    key={project.id} 
                    project={project} 
                    tasks={tasks}
                    onEdit={onEditProject} 
                    onDelete={onDeleteProject} 
                    />
                ))}
            </div>
        ) : (
             <div className="text-center py-16 bg-gray-800/50 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-300">لا توجد مشاريع بعد</h3>
                <p className="text-gray-400 mt-2">ابدأ بتنظيم عملك عبر إضافة مشروعك الأول.</p>
                <button 
                    onClick={onAddProject}
                    className="mt-6 flex items-center gap-2 mx-auto bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                    <PlusIcon className="w-5 h-5" />
                    <span>إضافة مشروع جديد</span>
                </button>
            </div>
        )}
    </div>
  );
};

export default ProjectBoard;