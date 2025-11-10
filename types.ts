export enum Priority {
  High = 'عالية',
  Medium = 'متوسطة',
  Low = 'منخفضة',
}

export enum TaskStatus {
  Todo = 'للعمل',
  InProgress = 'قيد التنفيذ',
  Done = 'مكتملة',
}

export enum ProjectType {
    Internal = 'داخلي',
    External = 'خارجي',
}

export enum ProjectStatus {
    Active = 'نشط',
    OnHold = 'معلق',
    Completed = 'مكتمل',
}

export enum YemeniGovernorate {
    Aden = 'عدن',
    Amran = 'عمران',
    Abyan = 'أبين',
    AdDhale = 'الضالع',
    AlBayda = 'البيضاء',
    AlHudaydah = 'الحديدة',
    AlJawf = 'الجوف',
    AlMahrah = 'المهرة',
    AlMahwit = 'المحويت',
    AmanatAlAsimah = 'أمانة العاصمة',
    Dhamar = 'ذمار',
    Hadhramaut = 'حضرموت',
    Hajjah = 'حجة',
    Ibb = 'إب',
    Lahij = 'لحج',
    Marib = 'مأرب',
    Raymah = 'ريمة',
    Saadah = 'صعدة',
    Sanaa = 'صنعاء',
    Shabwah = 'شبوة',
    Socotra = 'سقطرى',
    Taiz = 'تعز',
}

export const YEMENI_GOVERNORATE_COORDS: { [key in YemeniGovernorate]: [number, number] } = {
    [YemeniGovernorate.Aden]: [12.7794, 45.0367],
    [YemeniGovernorate.Amran]: [15.663, 43.941],
    [YemeniGovernorate.Abyan]: [13.344, 45.385],
    [YemeniGovernorate.AdDhale]: [13.696, 44.731],
    [YemeniGovernorate.AlBayda]: [14.07, 45.57],
    [YemeniGovernorate.AlHudaydah]: [14.802, 42.955],
    [YemeniGovernorate.AlJawf]: [16.78, 44.51],
    [YemeniGovernorate.AlMahrah]: [16.66, 51.58],
    [YemeniGovernorate.AlMahwit]: [15.47, 43.54],
    [YemeniGovernorate.AmanatAlAsimah]: [15.3547, 44.2066],
    [YemeniGovernorate.Dhamar]: [14.54, 44.40],
    [YemeniGovernorate.Hadhramaut]: [15.93, 49.15],
    [YemeniGovernorate.Hajjah]: [15.69, 43.60],
    [YemeniGovernorate.Ibb]: [13.97, 44.18],
    [YemeniGovernorate.Lahij]: [13.05, 44.58],
    [YemeniGovernorate.Marib]: [15.46, 45.33],
    [YemeniGovernorate.Raymah]: [14.62, 43.72],
    [YemeniGovernorate.Saadah]: [16.92, 43.76],
    [YemeniGovernorate.Sanaa]: [15.35, 44.20],
    [YemeniGovernorate.Shabwah]: [14.6, 47.5],
    [YemeniGovernorate.Socotra]: [12.50, 53.83],
    [YemeniGovernorate.Taiz]: [13.57, 44.02],
};


export type Department = string;

export interface User {
  id: string;
  name: string;
}

export interface Note {
  id: string;
  content: string;
  createdAt: string; // ISO string
}

export interface Project {
  id: string;
  name: string;
  description: string;
  projectType: ProjectType;
  governorate: YemeniGovernorate;
  status: ProjectStatus;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  department: Department;
  priority: Priority;
  dueDate: string;
  status: TaskStatus;
  followUpDate?: string;
  projectId?: string;
  assignedUserId?: string;
  notes?: Note[];
}

export enum TransactionType {
    Income = 'دخل',
    Expense = 'مصروف',
}

export interface Transaction {
    id: string;
    description: string;
    amount: number;
    date: string; // ISO String
    type: TransactionType;
    department: Department;
}

export interface Budget {
    id: string;
    year: number;
    department: Department | 'General';
    amount: number;
}