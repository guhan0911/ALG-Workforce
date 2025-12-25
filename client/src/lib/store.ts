import { create } from 'zustand';
import { Worker, PayslipRecord } from './types';

interface AppState {
  workers: Worker[];
  payslips: PayslipRecord[];
  addWorker: (worker: Omit<Worker, 'id'>) => void;
  addPayslip: (payslip: Omit<PayslipRecord, 'id'>) => void;
}

// Mock data
const INITIAL_WORKERS: Worker[] = [
  {
    id: '1',
    employeeNo: 'EMP001',
    fullName: 'John Doe',
    role: 'Senior Electrician',
    department: 'Field Operations',
    monthlySalary: 3500,
    finNumber: 'S1234567A',
    dateJoined: '2023-01-15',
  },
  {
    id: '2',
    employeeNo: 'EMP002',
    fullName: 'Jane Smith',
    role: 'Site Supervisor',
    department: 'Project Management',
    monthlySalary: 4200,
    finNumber: 'S7654321B',
    dateJoined: '2022-05-20',
  },
];

export const useStore = create<AppState>((set) => ({
  workers: INITIAL_WORKERS,
  payslips: [],
  addWorker: (worker) =>
    set((state) => ({
      workers: [...state.workers, { ...worker, id: Math.random().toString(36).substr(2, 9) }],
    })),
  addPayslip: (payslip) =>
    set((state) => ({
      payslips: [...state.payslips, { ...payslip, id: Math.random().toString(36).substr(2, 9) }],
    })),
}));
