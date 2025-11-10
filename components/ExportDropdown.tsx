
import React, { useState, useRef, useEffect } from 'react';
import { DownloadIcon } from './icons';

interface ExportDropdownProps {
  onExportCSV: () => void;
  onExportPDF: () => void;
}

const ExportDropdown: React.FC<ExportDropdownProps> = ({ onExportCSV, onExportPDF }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 bg-gray-800 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors flex items-center gap-2"
        aria-label="خيارات التصدير"
        title="خيارات التصدير"
      >
        <DownloadIcon className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-48 bg-gray-700 rounded-md shadow-lg z-20">
          <ul className="py-1">
            <li>
              <button
                onClick={() => {
                  onExportCSV();
                  setIsOpen(false);
                }}
                className="w-full text-right px-4 py-2 text-sm text-gray-200 hover:bg-gray-600"
              >
                تصدير CSV
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onExportPDF();
                  setIsOpen(false);
                }}
                className="w-full text-right px-4 py-2 text-sm text-gray-200 hover:bg-gray-600"
              >
                تصدير PDF
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExportDropdown;
