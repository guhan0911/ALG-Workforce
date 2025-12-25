import React from 'react';
import { ToWords } from 'to-words';
import { format } from 'date-fns';
import { Worker } from '@/lib/types';

interface PayslipTemplateProps {
  worker: Worker;
  basicPay: number;
  allowance: number;
  overtime: number;
  payrollPeriodStart: string;
  payrollPeriodEnd: string;
  salaryDistributionDate: string;
  payslipDate: string;
}

const toWords = new ToWords({
  localeCode: 'en-US',
  converterOptions: {
    currency: true,
    ignoreDecimal: false,
    ignoreZeroCurrency: false,
    doNotAddOnly: true, // Crucial: prevented "only only"
    currencyOptions: {
      name: 'Dollar',
      plural: 'Dollars',
      symbol: '$',
      fractionalUnit: {
        name: 'Cent',
        plural: 'Cents',
        symbol: '',
      },
    },
  },
});

export const PayslipTemplate = React.forwardRef<HTMLDivElement, PayslipTemplateProps>(
  ({ worker, basicPay, allowance, overtime, payrollPeriodStart, payrollPeriodEnd, salaryDistributionDate, payslipDate }, ref) => {
    const netPay = basicPay + allowance + overtime;
    const netPayInWords = toWords.convert(netPay, { currency: true });
    
    // Parse the start date for the header title
    const periodDate = new Date(payrollPeriodStart.split('/').reverse().join('-'));
    const monthYear = isNaN(periodDate.getTime()) ? "DECEMBER 2025" : format(periodDate, 'MMMM yyyy').toUpperCase();

    return (
      <div ref={ref} className="bg-white p-12 w-[210mm] min-h-[297mm] mx-auto text-[13px] font-sans relative" id="print-area">
        {/* Header - Single Line focus */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold uppercase tracking-[0.15em] text-black whitespace-nowrap">ALG ELECTRICAL PTE. LTD.</h1>
          <p className="font-semibold text-gray-800 text-sm mt-1">UEN: 201612435G</p>
          <p className="text-gray-600 text-xs mt-1 whitespace-nowrap">
            10 JALAN BESAR, #15-01 SIMILAR TOWER, SINGAPORE 208787
          </p>
          <p className="text-gray-600 text-xs">
            arivaguga@gmail.com | +65 81323573
          </p>
        </div>

        <div className="text-center mb-8 border-y-2 border-black py-3">
          <h2 className="text-base font-bold uppercase tracking-widest">
            SALARY ADVICE FOR THE MONTH OF {monthYear}
          </h2>
        </div>

        {/* Employee Details Grid - Single Line focus */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-3 mb-8">
          <div className="space-y-2">
            <div className="flex whitespace-nowrap">
              <span className="w-32 font-semibold">Employee No:</span>
              <span>{worker.employeeNo}</span>
            </div>
            <div className="flex whitespace-nowrap">
              <span className="w-32 font-semibold">Name:</span>
              <span className="font-bold">{worker.fullName}</span>
            </div>
            <div className="flex whitespace-nowrap">
              <span className="w-32 font-semibold">FIN:</span>
              <span>{worker.finNumber}</span>
            </div>
            <div className="flex whitespace-nowrap">
              <span className="w-32 font-semibold">Position:</span>
              <span>{worker.role}</span>
            </div>
            <div className="flex whitespace-nowrap">
              <span className="w-32 font-semibold">Date Joined:</span>
              <span>{worker.dateJoined ? format(new Date(worker.dateJoined), 'dd/MM/yyyy') : '-'}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex whitespace-nowrap">
              <span className="w-40 font-semibold">Date:</span>
              <span>{payslipDate}</span>
            </div>
            <div className="flex whitespace-nowrap">
              <span className="w-40 font-semibold">Pay mode:</span>
              <span>Bank Transfer</span>
            </div>
            <div className="flex whitespace-nowrap">
              <span className="w-40 font-semibold">Payroll Period:</span>
              <span>{payrollPeriodStart} to {payrollPeriodEnd}</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <p className="font-bold">Salary Distribution Date: {salaryDistributionDate}</p>
        </div>

        {/* Earnings Table - Boxed and Neat */}
        <div className="mb-10 border-2 border-black">
          <div className="flex justify-between items-center bg-gray-50 border-b-2 border-black px-4 py-2">
            <span className="font-bold uppercase text-xs">Description</span>
            <span className="font-bold uppercase text-xs">Amount ($)</span>
          </div>
          
          <div className="divide-y divide-gray-200">
            <div className="flex justify-between items-center px-4 py-3">
              <span className="font-medium text-gray-700">Basic Pay</span>
              <span className="font-mono font-bold">${basicPay.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="font-medium text-gray-700">Allowance</span>
              <span className="font-mono font-bold">${allowance.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="font-medium text-gray-700">Overtime</span>
              <span className="font-mono font-bold">${overtime.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center px-4 py-4 bg-gray-50 border-t-2 border-black">
              <span className="font-black text-base uppercase">Net Pay</span>
              <span className="font-black font-mono text-xl">
                ${netPay.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <span className="text-sm font-bold italic">{netPayInWords} Only</span>
        </div>

        {/* Signature - Bottom Right Corner Small */}
        <div className="flex justify-end pr-4">
           <div className="text-center w-48">
             <div className="h-px bg-gray-400 mb-1"></div>
             <p className="text-[10px] font-bold uppercase text-gray-500">Employee Signature</p>
           </div>
        </div>
        
        <div className="text-center text-[10px] text-gray-400 mt-20">
          Generated by ALG Electrical Payroll System
        </div>
      </div>
    );
  }
);
