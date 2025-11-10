import React, { useState, useEffect } from 'react';
import { Task, Priority, Department, Project, User, Note } from '../types';
import { TrashIcon } from './icons';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id' | 'status'> & { id?: string; notes?: Note[] }) => void;
  taskToEdit?: Task | null;
  departments: Department[];
  projects: Project[];
  users: User[];
}

const PRIORITIES = Object.values(Priority);

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, taskToEdit, departments, projects, users }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [department, setDepartment] = useState<Department>(departments[0] || '');
  const [priority, setPriority] = useState<Priority>(Priority.Medium);
  const [dueDate, setDueDate] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [projectId, setProjectId] = useState<string | undefined>('');
  const [assignedUserId, setAssignedUserId] = useState<string | undefined>('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      setDepartment(taskToEdit.department);
      setPriority(taskToEdit.priority);
      setDueDate(taskToEdit.dueDate);
      setFollowUpDate(taskToEdit.followUpDate || '');
      setProjectId(taskToEdit.projectId || '');
      setAssignedUserId(taskToEdit.assignedUserId || '');
      setNotes(taskToEdit.notes || []);
    } else {
      setTitle('');
      setDescription('');
      setDepartment(departments[0] || '');
      setPriority(Priority.Medium);
      setDueDate(new Date().toISOString().split('T')[0]);
      setFollowUpDate('');
      setProjectId('');
      setAssignedUserId('');
      setNotes([]);
    }
    setNewNote('');
  }, [taskToEdit, isOpen, departments, projects]);

  if (!isOpen) return null;

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const note: Note = {
        id: Date.now().toString(),
        content: newNote.trim(),
        createdAt: new Date().toISOString(),
    };
    setNotes([...notes, note]);
    setNewNote('');
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter(note => note.id !== noteId));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !department) return;
    onSave({
      id: taskToEdit?.id,
      title,
      description,
      department,
      priority,
      dueDate,
      followUpDate: followUpDate || undefined,
      projectId: projectId || undefined,
      assignedUserId: assignedUserId || undefined,
      notes,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-2xl mx-4 transform transition-transform duration-300 scale-100 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6 text-white">{taskToEdit ? 'تعديل المهمة' : 'مهمة جديدة'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="title" className="block text-gray-300 text-sm font-bold mb-2">عنوان المهمة</label>
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block text-gray-300 text-sm font-bold mb-2">الوصف</label>
            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label htmlFor="department" className="block text-gray-300 text-sm font-bold mb-2">القسم</label>
              <select id="department" value={department} onChange={(e) => setDepartment(e.target.value as Department)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}
              </select>
            </div>
             <div>
              <label htmlFor="assignedUserId" className="block text-gray-300 text-sm font-bold mb-2">المسؤول عن المهمة</label>
              <select id="assignedUserId" value={assignedUserId} onChange={(e) => setAssignedUserId(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">غير معين</option>
                  {users.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="priority" className="block text-gray-300 text-sm font-bold mb-2">الأولوية</label>
              <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value as Priority)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
             <div className="md:col-span-2 lg:col-span-3">
              <label htmlFor="projectId" className="block text-gray-300 text-sm font-bold mb-2">المشروع (اختياري)</label>
              <select id="projectId" value={projectId} onChange={(e) => setProjectId(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">بدون مشروع</option>
                  {projects.map(proj => <option key={proj.id} value={proj.id}>{proj.name}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label htmlFor="dueDate" className="block text-gray-300 text-sm font-bold mb-2">تاريخ الاستحقاق</label>
              <input type="date" id="dueDate" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="followUpDate" className="block text-gray-300 text-sm font-bold mb-2">تاريخ المتابعة (اختياري)</label>
              <input type="date" id="followUpDate" value={followUpDate} onChange={(e) => setFollowUpDate(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          <div className="my-6 pt-4 border-t border-gray-700">
              <h3 className="text-lg font-bold mb-3 text-gray-300">الملاحظات</h3>
              <div className="space-y-3 max-h-40 overflow-y-auto bg-gray-900/50 p-3 rounded-md mb-4">
                  {notes.length > 0 ? notes.map(note => (
                      <div key={note.id} className="bg-gray-700 p-2 rounded-md flex justify-between items-start">
                          <div>
                              <p className="text-gray-200 text-sm whitespace-pre-wrap">{note.content}</p>
                              <p className="text-gray-400 text-xs mt-1">
                                  {new Date(note.createdAt).toLocaleString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                              </p>
                          </div>
                          <button
                              type="button"
                              onClick={() => handleDeleteNote(note.id)}
                              className="text-gray-400 hover:text-red-400 p-1 flex-shrink-0"
                              aria-label="حذف الملاحظة"
                          >
                              <TrashIcon className="w-4 h-4" />
                          </button>
                      </div>
                  )) : <p className="text-gray-400 text-sm text-center py-4">لا توجد ملاحظات.</p>}
              </div>
              <div className="flex gap-2 items-start">
                  <textarea
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="إضافة ملاحظة جديدة..."
                      className="w-full bg-gray-700 text-white rounded p-2 h-20 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <button
                      type="button"
                      onClick={handleAddNote}
                      disabled={!newNote.trim()}
                      className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded transition-colors self-start disabled:bg-gray-500 disabled:cursor-not-allowed"
                  >
                      إضافة
                  </button>
              </div>
          </div>


          <div className="flex justify-end gap-4 pt-4 border-t border-gray-700">
            <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded transition-colors">إلغاء</button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors">حفظ</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;