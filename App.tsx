import React, { useState, useEffect, useMemo } from 'react';
import { Task, Priority, TaskStatus, Department, Project, ProjectType, YemeniGovernorate, ProjectStatus, User, Note, Transaction, Budget, TransactionType } from './types';
import TaskModal from './components/TaskModal';
import { PlusIcon, SettingsIcon } from './components/icons';
import Dashboard from './components/Dashboard';
import TaskBoard from './components/TaskBoard';
import AIAssistant from './components/AIAssistant';
import FilterControls from './components/FilterControls';
import ConfirmationModal from './components/ConfirmationModal';
import DepartmentModal from './components/DepartmentModal';
import ProjectBoard from './components/ProjectBoard';
import ProjectModal from './components/ProjectModal';
import ExportDropdown from './components/ExportDropdown';
import { tajawalFontBase64 } from './services/tajawalFont';
import FinanceDashboard from './components/FinanceDashboard';
import TransactionModal from './components/TransactionModal';

// Make jsPDF and autoTable available globally from window
declare const jspdf: any;

type View = 'dashboard' | 'board' | 'projects' | 'ai' | 'finance';

const initialUsers: User[] = [
    { id: 'user-1', name: 'علي محمد' },
    { id: 'user-2', name: 'فاطمة أحمد' },
    { id: 'user-3', name: 'خالد سعيد' },
];

const initialProjects: Project[] = [
    { id: 'proj-1', name: 'إعادة تصميم الموقع الإلكتروني', description: 'تحديث كامل لواجهة المستخدم وتجربة المستخدم للموقع الرسمي.', projectType: ProjectType.Internal, governorate: YemeniGovernorate.AmanatAlAsimah, status: ProjectStatus.Active },
    { id: 'proj-2', name: 'إطلاق منتج Q4', description: 'إدارة جميع الأنشطة المتعلقة بإطلاق المنتج الجديد في الربع الرابع.', projectType: ProjectType.External, governorate: YemeniGovernorate.Aden, status: ProjectStatus.Active },
];

const initialTasks: Task[] = [
    { id: '1', title: 'إعداد تقرير الأرباح للربع الثالث', description: 'تجميع البيانات المالية وتحليلها', department: 'المالية', priority: Priority.High, dueDate: new Date().toISOString().split('T')[0], status: TaskStatus.InProgress, assignedUserId: 'user-1', notes: [
        { id: 'note-1', content: 'تم الاجتماع مع قسم المبيعات، في انتظار بياناتهم النهائية.', createdAt: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString() }
    ]},
    { id: '2', title: 'إطلاق حملة تسويقية جديدة', description: 'تخطيط وتنفيذ حملة للمنتج الجديد', department: 'التسويق', priority: Priority.High, dueDate: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split('T')[0], status: TaskStatus.Todo, projectId: 'proj-2', assignedUserId: 'user-2', notes: [] },
    { id: '3', title: 'مراجعة أداء الموظفين', description: 'عقد اجتماعات تقييم الأداء السنوية', department: 'الموارد البشرية', priority: Priority.Medium, dueDate: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString().split('T')[0], status: TaskStatus.Todo, followUpDate: new Date(new Date().setDate(new Date().getDate() + 12)).toISOString().split('T')[0] },
    { id: '4', title: 'تحديث البنية التحتية للخوادم', description: 'ترحيل الخوادم إلى الإصدار الجديد', department: 'الهندسة', priority: Priority.Low, dueDate: new Date(new Date().setDate(new Date().getDate() + 20)).toISOString().split('T')[0], status: TaskStatus.Todo, projectId: 'proj-1', assignedUserId: 'user-3' },
     { id: '5', title: 'الانتهاء من صفقة العميل الرئيسي', description: 'متابعة مع العميل X لإغلاق الصفقة', department: 'المبيعات', priority: Priority.High, dueDate: new Date().toISOString().split('T')[0], status: TaskStatus.InProgress, assignedUserId: 'user-1' },
];

const initialDepartments: Department[] = ['المالية', 'التسويق', 'الموارد البشرية', 'الهندسة', 'المبيعات', 'العمليات'];

const initialBudgets: Budget[] = [
    { id: 'budget-1', year: new Date().getFullYear(), department: 'General', amount: 500000 },
    { id: 'budget-2', year: new Date().getFullYear(), department: 'التسويق', amount: 75000 },
    { id: 'budget-3', year: new Date().getFullYear(), department: 'الهندسة', amount: 120000 },
];

const initialTransactions: Transaction[] = [
    { id: 'tran-1', description: 'منحة من مؤسسة الأمل', amount: 250000, date: new Date(new Date().setDate(new Date().getDate() - 60)).toISOString().split('T')[0], type: TransactionType.Income, department: 'المالية'},
    { id: 'tran-2', description: 'رواتب الموظفين (شهر يناير)', amount: 80000, date: new Date(new Date().setDate(new Date().getDate() - 50)).toISOString().split('T')[0], type: TransactionType.Expense, department: 'الموارد البشرية'},
    { id: 'tran-3', description: 'تكاليف استضافة الخوادم', amount: 15000, date: new Date(new Date().setDate(new Date().getDate() - 40)).toISOString().split('T')[0], type: TransactionType.Expense, department: 'الهندسة'},
    { id: 'tran-4', description: 'حملة إعلانية لمنتج Q4', amount: 30000, date: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0], type: TransactionType.Expense, department: 'التسويق'},
    { id: 'tran-5', description: 'تبرعات عامة', amount: 50000, date: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString().split('T')[0], type: TransactionType.Income, department: 'المالية'},
];


const App: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>(() => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : initialTasks;
    });
    
    const [projects, setProjects] = useState<Project[]>(() => {
        const saved = localStorage.getItem('projects');
        return saved ? JSON.parse(saved) : initialProjects;
    });

    const [departments, setDepartments] = useState<Department[]>(() => {
        const saved = localStorage.getItem('departments');
        return saved ? JSON.parse(saved) : initialDepartments;
    });
    
    const [users, setUsers] = useState<User[]>(() => {
        const saved = localStorage.getItem('users');
        return saved ? JSON.parse(saved) : initialUsers;
    });
    
    const [budgets, setBudgets] = useState<Budget[]>(() => {
        const saved = localStorage.getItem('budgets');
        return saved ? JSON.parse(saved) : initialBudgets;
    });

    const [transactions, setTransactions] = useState<Transaction[]>(() => {
        const saved = localStorage.getItem('transactions');
        return saved ? JSON.parse(saved) : initialTransactions;
    });


    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
    const [currentView, setCurrentView] = useState<View>('dashboard');
    const [notifiedTaskIds, setNotifiedTaskIds] = useState<Set<string>>(new Set());
    
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [modalConfig, setModalConfig] = useState({
        title: '',
        message: '',
        onConfirm: () => {},
        isInfo: false,
    });
    
    const [isDepartmentModalOpen, setIsDepartmentModalOpen] = useState(false);
    const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
    const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);
    const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);


    // State for search and filters
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({
        department: 'الكل',
        priority: 'الكل',
        projectId: 'الكل',
        startDate: '',
        endDate: '',
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('projects', JSON.stringify(projects));
    }, [projects]);

    useEffect(() => {
        localStorage.setItem('departments', JSON.stringify(departments));
    }, [departments]);
    
    useEffect(() => {
        localStorage.setItem('users', JSON.stringify(users));
    }, [users]);

    useEffect(() => {
        localStorage.setItem('budgets', JSON.stringify(budgets));
    }, [budgets]);
    
    useEffect(() => {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }, [transactions]);


    // Effect for handling notifications
    useEffect(() => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }

        const checkDueTasks = () => {
            if (!('Notification' in window) || Notification.permission !== 'granted') {
                return;
            }

            const todayStr = new Date().toISOString().split('T')[0];

            tasks.forEach(task => {
                // Due date notifications
                const dueNotificationId = `${task.id}-due`;
                if (task.status !== TaskStatus.Done && !notifiedTaskIds.has(dueNotificationId)) {
                    let notificationTitle = '';
                    let notificationBody = '';
                    
                    if (task.dueDate < todayStr) {
                        notificationTitle = 'مهمة متأخرة';
                        notificationBody = `مهمة "${task.title}" قد تجاوزت تاريخ استحقاقها.`;
                    } else if (task.dueDate === todayStr) {
                        notificationTitle = 'مهمة مستحقة اليوم';
                        notificationBody = `مهمة "${task.title}" مستحقة اليوم.`;
                    }

                    if (notificationTitle) {
                        new Notification(notificationTitle, { body: notificationBody });
                        setNotifiedTaskIds(prevIds => new Set(prevIds).add(dueNotificationId));
                    }
                }

                // Follow-up notifications
                const followUpNotificationId = `${task.id}-followup`;
                if (task.followUpDate === todayStr && !notifiedTaskIds.has(followUpNotificationId)) {
                    const notificationTitle = 'تذكير متابعة';
                    const notificationBody = `حان وقت متابعة مهمة "${task.title}".`;
                    new Notification(notificationTitle, { body: notificationBody });
                    setNotifiedTaskIds(prevIds => new Set(prevIds).add(followUpNotificationId));
                }
            });
        };

        const intervalId = setInterval(checkDueTasks, 60000); // Check every minute
        checkDueTasks(); // Also check immediately on load

        return () => clearInterval(intervalId); // Cleanup on component unmount
    }, [tasks, notifiedTaskIds]);

    const handleFilterChange = (filterName: string, value: string) => {
        setFilters(prevFilters => ({
            ...prevFilters,
            [filterName]: value,
        }));
    };

    const handleClearFilters = () => {
        setSearchQuery('');
        setFilters({
            department: 'الكل',
            priority: 'الكل',
            projectId: 'الكل',
            startDate: '',
            endDate: '',
        });
    };
    
    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  task.description.toLowerCase().includes(searchQuery.toLowerCase());
            
            const matchesDepartment = filters.department === 'الكل' || task.department === filters.department;
            const matchesPriority = filters.priority === 'الكل' || task.priority === filters.priority;
            const matchesProject = filters.projectId === 'الكل' || task.projectId === filters.projectId;

            const taskDueDate = new Date(task.dueDate);
            taskDueDate.setHours(0,0,0,0); 

            const startDate = filters.startDate ? new Date(filters.startDate) : null;
            if(startDate) startDate.setHours(0,0,0,0);

            const endDate = filters.endDate ? new Date(filters.endDate) : null;
            if(endDate) endDate.setHours(0,0,0,0);
            
            const matchesDate = (!startDate || taskDueDate >= startDate) && (!endDate || taskDueDate <= endDate);

            return matchesSearch && matchesDepartment && matchesPriority && matchesDate && matchesProject;
        });
    }, [tasks, searchQuery, filters]);


    const handleSaveTask = (taskData: Omit<Task, 'id' | 'status'> & { id?: string }) => {
        if (taskData.id) {
            setTasks(tasks.map(t => t.id === taskData.id ? { ...t, ...taskData } : t));
        } else {
            const newTask: Task = {
                ...taskData,
                id: Date.now().toString(),
                status: TaskStatus.Todo,
            };
            setTasks([newTask, ...tasks]);
        }
        setTaskToEdit(null);
    };

    const handleEditTask = (task: Task) => {
        setTaskToEdit(task);
        setIsModalOpen(true);
    };

    const handleDeleteTask = (id: string) => {
        setModalConfig({
            title: 'تأكيد الحذف',
            message: 'هل أنت متأكد من حذف هذه المهمة؟ لا يمكن التراجع عن هذا الإجراء.',
            onConfirm: () => {
                setTasks(currentTasks => currentTasks.filter(t => t.id !== id));
                setIsConfirmModalOpen(false);
            },
            isInfo: false,
        });
        setIsConfirmModalOpen(true);
    };

    const handleStatusChange = (task: Task, newStatus: TaskStatus) => {
        setTasks(tasks.map(t => t.id === task.id ? { ...t, status: newStatus } : t));
    };

    const handleOpenModal = () => {
        setTaskToEdit(null);
        setIsModalOpen(true);
    };
    
    // Project Handlers
    const handleSaveProject = (projectData: Omit<Project, 'id'> & { id?: string }) => {
        if (projectData.id) {
            setProjects(projects.map(p => p.id === projectData.id ? { ...p, ...projectData } : p));
        } else {
            const newProject: Project = { 
                ...projectData, 
                id: `proj-${Date.now()}`, 
                status: projectData.status || ProjectStatus.Active 
            };
            setProjects([newProject, ...projects]);
        }
        setProjectToEdit(null);
    };

    const handleAddProject = () => {
        setProjectToEdit(null);
        setIsProjectModalOpen(true);
    };

    const handleEditProject = (project: Project) => {
        setProjectToEdit(project);
        setIsProjectModalOpen(true);
    };

    const handleDeleteProject = (id: string) => {
        const projectHasTasks = tasks.some(task => task.projectId === id);
        if (projectHasTasks) {
            setModalConfig({
                title: 'لا يمكن حذف المشروع',
                message: 'هذا المشروع مرتبط بمهام حالية. يجب أولاً إعادة تعيين هذه المهام إلى مشروع آخر أو حذفها.',
                onConfirm: () => setIsConfirmModalOpen(false),
                isInfo: true,
            });
        } else {
            setModalConfig({
                title: 'تأكيد الحذف',
                message: 'هل أنت متأكد من حذف هذا المشروع؟ لا يمكن التراجع عن هذا الإجراء.',
                onConfirm: () => {
                    setProjects(currentProjects => currentProjects.filter(p => p.id !== id));
                    setIsConfirmModalOpen(false);
                },
                isInfo: false,
            });
        }
        setIsConfirmModalOpen(true);
    };

    // Department Handlers
    const handleAddDepartment = (departmentName: string) => {
        setDepartments(prev => [...prev, departmentName]);
    };

    const handleDeleteDepartment = (departmentName: string) => {
        if (tasks.some(task => task.department === departmentName)) {
            alert('لا يمكن حذف القسم لوجود مهام مرتبطة به.');
            return;
        }
        setDepartments(prev => prev.filter(dep => dep !== departmentName));
    };
    
    // Transaction Handlers
    const handleSaveTransaction = (transactionData: Omit<Transaction, 'id'>) => {
        const newTransaction: Transaction = {
            ...transactionData,
            id: `tran-${Date.now()}`
        };
        setTransactions(prev => [newTransaction, ...prev]);
    };


    // --- EXPORT FUNCTIONS ---

    const generatePdf = (title: string, head: any[], body: any[], fileName: string) => {
        const { jsPDF } = jspdf;
        const doc = new jsPDF();

        const hasArabicFont = tajawalFontBase64 && tajawalFontBase64.length > 10;

        if (hasArabicFont) {
            doc.addFileToVFS('Tajawal-Regular.ttf', tajawalFontBase64);
            doc.addFont('Tajawal-Regular.ttf', 'Tajawal', 'normal');
            doc.setFont('Tajawal');
        }
        
        doc.setR2L(true);
        doc.text(title, 105, 15, { align: 'center' });

        doc.autoTable({
            head: head,
            body: body,
            startY: 25,
            theme: 'grid',
            headStyles: { 
                font: hasArabicFont ? 'Tajawal' : 'helvetica', 
                halign: 'center', 
                fillColor: [41, 128, 185] 
            },
            styles: { 
                font: hasArabicFont ? 'Tajawal' : 'helvetica', 
                halign: 'right' 
            },
            didDrawPage: (data: any) => {
                // Footer
                const pageCount = doc.internal.getNumberOfPages();
                doc.setFontSize(10);
                doc.text(`صفحة ${data.pageNumber} من ${pageCount}`, data.settings.margin.left, doc.internal.pageSize.height - 10);
            }
        });
        doc.save(fileName);
    };
    
    const escapeCSV = (field: any) => `"${String(field || '').replace(/"/g, '""')}"`;

    const handleExportTasksCSV = () => {
        if (filteredTasks.length === 0) return;
        const headers = ['العنوان', 'الوصف', 'القسم', 'المشروع', 'المسؤول', 'الأولوية', 'تاريخ الاستحقاق', 'الحالة'];
        const csvRows = [
            headers.join(','),
            ...filteredTasks.map(task => [
                escapeCSV(task.title),
                escapeCSV(task.description),
                escapeCSV(task.department),
                escapeCSV(projects.find(p => p.id === task.projectId)?.name),
                escapeCSV(users.find(u => u.id === task.assignedUserId)?.name),
                escapeCSV(task.priority),
                escapeCSV(task.dueDate),
                escapeCSV(task.status),
            ].join(','))
        ].join('\n');
        
        const blob = new Blob(['\uFEFF' + csvRows], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `tasks-export-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    };

    const handleExportTasksPDF = () => {
        if (filteredTasks.length === 0) return;
        const head = [['الحالة', 'تاريخ الاستحقاق', 'الأولوية', 'المسؤول', 'المشروع', 'القسم', 'العنوان']];
        const body = filteredTasks.map(task => [
            task.status,
            task.dueDate,
            task.priority,
            users.find(u => u.id === task.assignedUserId)?.name || '-',
            projects.find(p => p.id === task.projectId)?.name || '-',
            task.department,
            task.title,
        ]);
        generatePdf('تقرير المهام', head, body, `tasks-report-${new Date().toISOString().split('T')[0]}.pdf`);
    };

    const handleExportProjectsCSV = () => {
        if (projects.length === 0) return;
        const headers = ['الاسم', 'الوصف', 'نوع المشروع', 'المحافظة', 'الحالة', 'إجمالي المهام', 'المهام المكتملة', 'نسبة الإنجاز'];
        const csvRows = [
            headers.join(','),
            ...projects.map(project => {
                const projectTasks = tasks.filter(task => task.projectId === project.id);
                // Fix: Calculate completed tasks count directly to avoid type errors.
                const completedTasksCount = projectTasks.filter(task => task.status === TaskStatus.Done).length;
                const progress = projectTasks.length > 0 ? Math.round((completedTasksCount / projectTasks.length) * 100) : 0;
                return [
                    escapeCSV(project.name),
                    escapeCSV(project.description),
                    escapeCSV(project.projectType),
                    escapeCSV(project.governorate),
                    escapeCSV(project.status),
                    escapeCSV(projectTasks.length),
                    escapeCSV(completedTasksCount),
                    escapeCSV(`${progress}%`),
                ].join(',');
            })
        ].join('\n');
        
        const blob = new Blob(['\uFEFF' + csvRows], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `projects-export-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    };
    
    const handleExportProjectsPDF = () => {
        if (projects.length === 0) return;
        const head = [['نسبة الإنجاز', 'المهام', 'الحالة', 'المحافظة', 'النوع', 'الاسم']];
        const body = projects.map(project => {
            const projectTasks = tasks.filter(task => task.projectId === project.id);
            const completedTasks = projectTasks.filter(task => task.status === TaskStatus.Done).length;
            const progress = projectTasks.length > 0 ? `${Math.round((completedTasks / projectTasks.length) * 100)}%` : '0%';
            return [
                progress,
                `${completedTasks}/${projectTasks.length}`,
                project.status,
                project.governorate,
                project.projectType,
                project.name
            ];
        });
        generatePdf('تقرير المشاريع', head, body, `projects-report-${new Date().toISOString().split('T')[0]}.pdf`);
    };

    const handleExportTransactionsCSV = () => {
        if (transactions.length === 0) return;
        const headers = ['التاريخ', 'الوصف', 'القسم', 'النوع', 'المبلغ'];
        const csvRows = [
            headers.join(','),
            ...transactions.map(t => [
                escapeCSV(t.date),
                escapeCSV(t.description),
                escapeCSV(t.department),
                escapeCSV(t.type),
                escapeCSV(t.amount),
            ].join(','))
        ].join('\n');
        const blob = new Blob(['\uFEFF' + csvRows], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `transactions-export-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    };

    const handleExportTransactionsPDF = () => {
        if (transactions.length === 0) return;
        const head = [['المبلغ', 'النوع', 'القسم', 'الوصف', 'التاريخ']];
        const body = transactions.map(t => [
            t.amount.toLocaleString('ar-EG', { style: 'currency', currency: 'YER' }),
            t.type,
            t.department,
            t.description,
            t.date,
        ]);
        generatePdf('تقرير المعاملات المالية', head, body, `transactions-report-${new Date().toISOString().split('T')[0]}.pdf`);
    };

    const exportConfig = {
        dashboard: { onExportCSV: handleExportTasksCSV, onExportPDF: handleExportTasksPDF },
        board: { onExportCSV: handleExportTasksCSV, onExportPDF: handleExportTasksPDF },
        projects: { onExportCSV: handleExportProjectsCSV, onExportPDF: handleExportProjectsPDF },
        finance: { onExportCSV: handleExportTransactionsCSV, onExportPDF: handleExportTransactionsPDF },
        ai: null,
    };

    const renderView = () => {
        switch (currentView) {
            case 'dashboard':
                return <Dashboard tasks={filteredTasks} users={users} onEdit={handleEditTask} onDelete={handleDeleteTask} onStatusChange={handleStatusChange} />;
            case 'board':
                return <TaskBoard tasks={filteredTasks} users={users} onEdit={handleEditTask} onDelete={handleDeleteTask} onStatusChange={handleStatusChange} />;
            case 'projects':
                return <ProjectBoard projects={projects} tasks={tasks} onAddProject={handleAddProject} onEditProject={handleEditProject} onDeleteProject={handleDeleteProject} />;
            case 'finance':
                return <FinanceDashboard budgets={budgets} transactions={transactions} onAddTransaction={() => setIsTransactionModalOpen(true)} departments={departments} />;
            case 'ai':
                return <AIAssistant tasks={tasks} departments={departments} />; // AI assistant should see all tasks
            default:
                return null;
        }
    };
    
    const NavButton:React.FC<{view: View; label: string}> = ({view, label}) => (
        <button onClick={() => setCurrentView(view)} className={`px-4 py-2 rounded-md transition-colors text-sm font-medium ${currentView === view ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
            {label}
        </button>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
            <div className="max-w-screen-2xl mx-auto">
                <header className="flex flex-col sm:flex-row justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white">مساعد المدير التنفيذي</h1>
                        <p className="text-gray-400">لوحة التحكم المركزية لإدارة مهامك بذكاء.</p>
                    </div>
                     <div className="flex items-center gap-2 mt-4 sm:mt-0">
                        <nav className="flex items-center gap-2 sm:gap-4 bg-gray-800 p-2 rounded-lg">
                            <NavButton view="dashboard" label="لوحة التحكم" />
                            <NavButton view="board" label="لوحة المهام" />
                            <NavButton view="projects" label="المشاريع" />
                            <NavButton view="finance" label="المالية" />
                            <NavButton view="ai" label="مساعد AI" />
                        </nav>
                        {exportConfig[currentView] && (
                            <ExportDropdown
                                onExportCSV={exportConfig[currentView]!.onExportCSV}
                                onExportPDF={exportConfig[currentView]!.onExportPDF}
                            />
                        )}
                        <button
                            onClick={() => setIsDepartmentModalOpen(true)}
                            className="p-2 bg-gray-800 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                            aria-label="إدارة الأقسام"
                            title="إدارة الأقسام"
                        >
                            <SettingsIcon className="w-6 h-6" />
                        </button>
                    </div>
                </header>

                <main>
                    {(currentView === 'dashboard' || currentView === 'board') && (
                        <FilterControls
                            searchQuery={searchQuery}
                            onSearchChange={setSearchQuery}
                            filters={filters}
                            onFilterChange={handleFilterChange}
                            onClearFilters={handleClearFilters}
                            departments={departments}
                            projects={projects}
                        />
                    )}
                    {renderView()}
                </main>

                <button
                    onClick={handleOpenModal}
                    className="fixed bottom-8 left-8 bg-blue-600 hover:bg-blue-500 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500"
                    aria-label="إضافة مهمة جديدة"
                >
                    <PlusIcon className="w-8 h-8" />
                </button>
                
                <TaskModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveTask}
                    taskToEdit={taskToEdit}
                    departments={departments}
                    projects={projects}
                    users={users}
                />

                <TransactionModal
                    isOpen={isTransactionModalOpen}
                    onClose={() => setIsTransactionModalOpen(false)}
                    onSave={handleSaveTransaction}
                    departments={departments}
                />

                <ConfirmationModal
                    isOpen={isConfirmModalOpen}
                    onClose={() => setIsConfirmModalOpen(false)}
                    onConfirm={modalConfig.onConfirm}
                    title={modalConfig.title}
                    message={modalConfig.message}
                    isInfo={modalConfig.isInfo}
                />

                <DepartmentModal
                    isOpen={isDepartmentModalOpen}
                    onClose={() => setIsDepartmentModalOpen(false)}
                    departments={departments}
                    tasks={tasks}
                    onAdd={handleAddDepartment}
                    onDelete={handleDeleteDepartment}
                />

                <ProjectModal
                    isOpen={isProjectModalOpen}
                    onClose={() => setIsProjectModalOpen(false)}
                    onSave={handleSaveProject}
                    projectToEdit={projectToEdit}
                />
            </div>
        </div>
    );
};

export default App;