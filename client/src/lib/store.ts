import { create } from 'zustand';
import { Worker, PayslipRecord } from './types';

interface AppState {
  workers: Worker[];
  payslips: PayslipRecord[];
  addWorker: (worker: Omit<Worker, 'id'>) => void;
  updateWorker: (worker: Worker) => void;
  addPayslip: (payslip: Omit<PayslipRecord, 'id'>) => void;
}

// Updated Initial Data based on PDF snippet
const INITIAL_WORKERS: Worker[] = [
  {
    id: '1',
    employeeNo: '1',
    fullName: 'Marimuthu Karunakaran',
    role: 'Supervisor',
    department: 'Operations',
    monthlySalary: 650,
    finNumber: 'G2649460K',
    dateJoined: '2023-11-01',
  }
];

export const useStore = create<AppState>((set) => ({
  workers: INITIAL_WORKERS,
  payslips: [],
  addWorker: (worker) =>
    set((state) => ({
      workers: [...state.workers, { ...worker, id: Math.random().toString(36).substr(2, 9) }],
    })),
  updateWorker: (updatedWorker) =>
    set((state) => ({
      workers: state.workers.map(w => w.id === updatedWorker.id ? updatedWorker : w),
    })),
  addPayslip: (payslip) =>
    set((state) => ({
      payslips: [...state.payslips, { ...payslip, id: Math.random().toString(36).substr(2, 9) }],
    })),
}));
