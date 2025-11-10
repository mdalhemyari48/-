import React, { useMemo } from 'react';
import { Budget, Transaction, TransactionType, Department } from '../types';
import { CurrencyIcon, PlusIcon } from './icons';

interface FinanceDashboardProps {
    budgets: Budget[];
    transactions: Transaction[];
    departments: Department[];
    onAddTransaction: () => void;
}

const StatCard: React.FC<{ title: string; amount: number; colorClass: string; }> = ({ title, amount, colorClass }) => (
    <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        <p className={`text-3xl font-bold ${colorClass}`}>
            {amount.toLocaleString('ar', { style: 'currency', currency: 'YER', maximumFractionDigits: 0 })}
        </p>
    </div>
);

const FinanceDashboard: React.FC<FinanceDashboardProps> = ({ budgets, transactions, departments, onAddTransaction }) => {

    const financialSummary = useMemo(() => {
        const totalIncome = transactions
            .filter(t => t.type === TransactionType.Income)
            .reduce((sum, t) => sum + t.amount, 0);

        const totalExpenses = transactions
            .filter(t => t.type === TransactionType.Expense)
            .reduce((sum, t) => sum + t.amount, 0);
        
        const generalBudget = budgets.find(b => b.department === 'General');
        const totalBudget = generalBudget ? generalBudget.amount : 0;

        const balance = totalIncome - totalExpenses;
        const budgetUtilization = totalBudget > 0 ? (totalExpenses / totalBudget) * 100 : 0;

        return { totalIncome, totalExpenses, totalBudget, balance, budgetUtilization };
    }, [transactions, budgets]);

    const departmentExpenses = useMemo(() => {
        const expenses: { [key: string]: number } = {};
        departments.forEach(dep => {
            expenses[dep] = transactions
                .filter(t => t.type === TransactionType.Expense && t.department === dep)
                .reduce((sum, t) => sum + t.amount, 0);
        });
        return expenses;
    }, [transactions, departments]);

    const recentTransactions = transactions.slice(0, 10);

    return (
        <div className="space-y-8">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <CurrencyIcon className="w-8 h-8 text-blue-400" />
                    <span>لوحة التحكم المالية</span>
                </h2>
                <button
                    onClick={onAddTransaction}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                    <PlusIcon className="w-5 h-5" />
                    <span>إضافة معاملة</span>
                </button>
            </div>
            
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="إجمالي الميزانية" amount={financialSummary.totalBudget} colorClass="text-blue-400" />
                <StatCard title="إجمالي الدخل" amount={financialSummary.totalIncome} colorClass="text-green-400" />
                <StatCard title="إجمالي المصروفات" amount={financialSummary.totalExpenses} colorClass="text-red-400" />
                <StatCard title="الرصيد الحالي" amount={financialSummary.balance} colorClass={financialSummary.balance >= 0 ? 'text-gray-200' : 'text-yellow-400'} />
            </div>

            {/* Budget Utilization */}
            <div className="bg-gray-800 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-white">استهلاك الميزانية العامة</h3>
                    <span className="text-xl font-bold text-blue-300">{financialSummary.budgetUtilization.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-4">
                    <div className="bg-blue-600 h-4 rounded-full" style={{ width: `${financialSummary.budgetUtilization}%` }}></div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Department Budgets */}
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-white mb-4">ميزانيات الأقسام</h3>
                    <div className="space-y-4">
                        {budgets.filter(b => b.department !== 'General').map(budget => {
                            const expense = departmentExpenses[budget.department] || 0;
                            const utilization = budget.amount > 0 ? (expense / budget.amount) * 100 : 0;
                            return (
                                <div key={budget.id}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-300">{budget.department}</span>
                                        <span className="text-gray-400">
                                            {expense.toLocaleString('ar')} / {budget.amount.toLocaleString('ar')}
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                                        <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: `${utilization}%` }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-white mb-4">أحدث المعاملات</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-400">
                            <thead className="text-xs text-gray-300 uppercase bg-gray-700/50">
                                <tr>
                                    <th scope="col" className="px-4 py-3">التاريخ</th>
                                    <th scope="col" className="px-4 py-3">الوصف</th>
                                    <th scope="col" className="px-4 py-3">القسم</th>
                                    <th scope="col" className="px-4 py-3 text-left">المبلغ</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentTransactions.map(t => (
                                    <tr key={t.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                        <td className="px-4 py-3">{t.date}</td>
                                        <td className="px-4 py-3 text-gray-200">{t.description}</td>
                                        <td className="px-4 py-3">{t.department}</td>
                                        <td className={`px-4 py-3 text-left font-medium ${t.type === TransactionType.Income ? 'text-green-400' : 'text-red-400'}`}>
                                            {t.type === TransactionType.Income ? '+' : '-'}
                                            {t.amount.toLocaleString('ar')}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FinanceDashboard;