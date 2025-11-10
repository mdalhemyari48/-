import React, { useState } from 'react';
import { Department, Task } from '../types';
import { TrashIcon } from './icons';

interface DepartmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  departments: Department[];
  tasks: Task[];
  onAdd: (departmentName: string) => void;
  onDelete: (departmentName: string) => void;
}

const DepartmentModal: React.FC<DepartmentModalProps> = ({ isOpen, onClose, departments, tasks, onAdd, onDelete }) => {
  const [newDepartment, setNewDepartment] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleAdd = () => {
    const trimmedName = newDepartment.trim();
    if (!trimmedName) {
        setError('اسم القسم لا يمكن أن يكون فارغًا.');
        return;
    }
    if (departments.includes(trimmedName)) {
        setError('هذا القسم موجود بالفعل.');
        return;
    }
    onAdd(trimmedName);
    setNewDepartment('');
    setError('');
  };
  
  const isDepartmentInUse = (departmentName: string): boolean => {
    return tasks.some(task => task.department === departmentName);
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-lg mx-4 transform transition-transform duration-300 scale-100">
        <h2 className="text-2xl font-bold mb-6 text-white">إدارة الأقسام</h2>
        
        <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-300">إضافة قسم جديد</h3>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={newDepartment}
                    onChange={(e) => {
                        setNewDepartment(e.target.value);
                        setError('');
                    }}
                    placeholder="اسم القسم الجديد"
                    className="flex-grow bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors">إضافة</button>
            </div>
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>

        <div>
            <h3 className="text-lg font-semibold mb-2 text-gray-300">الأقسام الحالية</h3>
            <ul className="space-y-2 max-h-60 overflow-y-auto bg-gray-900 p-3 rounded">
                {departments.map(dep => {
                    const inUse = isDepartmentInUse(dep);
                    return (
                        <li key={dep} className="flex justify-between items-center p-2 bg-gray-700 rounded">
                            <span className="text-gray-200">{dep}</span>
                            <button
                                onClick={() => onDelete(dep)}
                                disabled={inUse}
                                className="text-gray-400 hover:text-red-400 disabled:text-gray-600 disabled:cursor-not-allowed transition-colors"
                                title={inUse ? 'لا يمكن حذف القسم لوجود مهام مرتبطة به' : 'حذف القسم'}
                            >
                                <TrashIcon />
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>

        <div className="flex justify-end mt-8">
            <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded transition-colors">إغلاق</button>
        </div>
      </div>
    </div>
  );
};

export default DepartmentModal;