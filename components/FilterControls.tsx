import React from 'react';
import { Department, Priority, Project } from '../types';

const PRIORITIES = Object.values(Priority);

interface FilterControlsProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    filters: {
        department: string;
        priority: string;
        projectId: string;
        startDate: string;
        endDate: string;
    };
    onFilterChange: (filterName: string, value: string) => void;
    onClearFilters: () => void;
    departments: Department[];
    projects: Project[];
}

const FilterControls: React.FC<FilterControlsProps> = ({
    searchQuery,
    onSearchChange,
    filters,
    onFilterChange,
    onClearFilters,
    departments,
    projects
}) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        onFilterChange(e.target.name, e.target.value);
    };

    return (
        <div className="bg-gray-800/50 rounded-lg p-4 mb-6 flex flex-wrap gap-4 items-center">
            <input
                type="text"
                placeholder="بحث في المهام..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="flex-grow min-w-[200px] bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
                name="department"
                value={filters.department}
                onChange={handleInputChange}
                className="w-full sm:w-auto bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="الكل">كل الأقسام</option>
                {departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}
            </select>
            <select
                name="projectId"
                value={filters.projectId}
                onChange={handleInputChange}
                className="w-full sm:w-auto bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="الكل">كل المشاريع</option>
                {projects.map(proj => <option key={proj.id} value={proj.id}>{proj.name}</option>)}
            </select>
            <select
                name="priority"
                value={filters.priority}
                onChange={handleInputChange}
                className="w-full sm:w-auto bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="الكل">كل الأولويات</option>
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <div className="flex gap-2 items-center flex-wrap">
                <input
                    type="date"
                    name="startDate"
                    value={filters.startDate}
                    onChange={handleInputChange}
                    className="w-full sm:w-auto bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    title="تاريخ البدء"
                />
                <span className="text-gray-400">إلى</span>
                <input
                    type="date"
                    name="endDate"
                    value={filters.endDate}
                    onChange={handleInputChange}
                    className="w-full sm:w-auto bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    title="تاريخ الانتهاء"
                />
            </div>
            <button
                onClick={onClearFilters}
                className="w-full sm:w-auto bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded transition-colors"
            >
                مسح
            </button>
        </div>
    );
};

export default FilterControls;
