export interface Worker {
  id: string;
  employeeNo: string;
  fullName: string;
  role: string;
  department: string;
  monthlySalary: number;
  finNumber: string;
  dateJoined: string; // ISO string
}

export interface PayrollData {
  workerId: string;
  basicPay: number;
  allowance: number;
  overtime: number;
  dateGenerated: string;
}

export interface PayslipRecord extends PayrollData {
  id: string;
  totalNetPay: number;
}
