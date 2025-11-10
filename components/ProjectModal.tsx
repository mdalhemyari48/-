import React, { useState, useEffect } from 'react';
import { Project, ProjectType, YemeniGovernorate, ProjectStatus } from '../types';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Omit<Project, 'id'> & { id?: string }) => void;
  projectToEdit?: Project | null;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, onSave, projectToEdit }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>(ProjectType.Internal);
  const [governorate, setGovernorate] = useState<YemeniGovernorate>(YemeniGovernorate.AmanatAlAsimah);
  const [status, setStatus] = useState<ProjectStatus>(ProjectStatus.Active);

  useEffect(() => {
    if (projectToEdit) {
      setName(projectToEdit.name);
      setDescription(projectToEdit.description);
      setProjectType(projectToEdit.projectType);
      setGovernorate(projectToEdit.governorate);
      setStatus(projectToEdit.status);
    } else {
      setName('');
      setDescription('');
      setProjectType(ProjectType.Internal);
      setGovernorate(YemeniGovernorate.AmanatAlAsimah);
      setStatus(ProjectStatus.Active);
    }
  }, [projectToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onSave({
      id: projectToEdit?.id,
      name,
      description,
      projectType,
      governorate,
      status,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-2xl mx-4 transform transition-transform duration-300 scale-100">
        <h2 className="text-2xl font-bold mb-6 text-white">{projectToEdit ? 'تعديل المشروع' : 'مشروع جديد'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-300 text-sm font-bold mb-2">اسم المشروع</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block text-gray-300 text-sm font-bold mb-2">الوصف</label>
            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
          </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
                <label htmlFor="projectType" className="block text-gray-300 text-sm font-bold mb-2">نوع المشروع</label>
                <select id="projectType" value={projectType} onChange={(e) => setProjectType(e.target.value as ProjectType)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {Object.values(ProjectType).map(type => <option key={type} value={type}>{type}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="governorate" className="block text-gray-300 text-sm font-bold mb-2">المحافظة</label>
                <select id="governorate" value={governorate} onChange={(e) => setGovernorate(e.target.value as YemeniGovernorate)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {Object.values(YemeniGovernorate).map(gov => <option key={gov} value={gov}>{gov}</option>)}
                </select>
            </div>
             <div className="md:col-span-2">
                <label htmlFor="status" className="block text-gray-300 text-sm font-bold mb-2">الحالة</label>
                <select id="status" value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {Object.values(ProjectStatus).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
           </div>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded transition-colors">إلغاء</button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors">حفظ</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectModal;