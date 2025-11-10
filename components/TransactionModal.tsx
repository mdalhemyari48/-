import React, { useState } from 'react';
import { Transaction, TransactionType, Department } from '../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: Omit<Transaction, 'id'>) => void;
  departments: Department[];
}

const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onSave, departments }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<number | ''>('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<TransactionType>(TransactionType.Expense);
  const [department, setDepartment] = useState<Department>(departments[0] || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || amount === '' || amount <= 0 || !department) return;
    onSave({
      description,
      amount,
      date,
      type,
      department,
    });
    // Reset form
    setDescription('');
    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
    setType(TransactionType.Expense);
    setDepartment(departments[0] || '');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-lg mx-4 transform transition-transform duration-300 scale-100">
        <h2 className="text-2xl font-bold mb-6 text-white">معاملة مالية جديدة</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="description" className="block text-gray-300 text-sm font-bold mb-2">الوصف</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-700 text-white rounded p-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="amount" className="block text-gray-300 text-sm font-bold mb-2">المبلغ</label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.valueAsNumber || '')}
                className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                min="0.01"
                step="0.01"
              />
            </div>
            <div>
              <label htmlFor="date" className="block text-gray-300 text-sm font-bold mb-2">التاريخ</label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label htmlFor="type" className="block text-gray-300 text-sm font-bold mb-2">النوع</label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value as TransactionType)}
                className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={TransactionType.Expense}>مصروف</option>
                <option value={TransactionType.Income}>دخل</option>
              </select>
            </div>
            <div>
              <label htmlFor="department" className="block text-gray-300 text-sm font-bold mb-2">القسم</label>
              <select
                id="department"
                value={department}
                onChange={(e) => setDepartment(e.target.value as Department)}
                className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-4 pt-4 border-t border-gray-700 mt-6">
            <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded transition-colors">إلغاء</button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors">حفظ المعاملة</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;