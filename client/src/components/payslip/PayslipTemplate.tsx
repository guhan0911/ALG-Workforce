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
}

const toWords = new ToWords({
  localeCode: 'en-US',
  converterOptions: {
    currency: true,
    ignoreDecimal: false,
    ignoreZeroCurrency: false,
    doNotAddOnly: false,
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
  ({ worker, basicPay, allowance, overtime, payrollPeriodStart, payrollPeriodEnd }, ref) => {
    const netPay = basicPay + allowance + overtime;
    const netPayInWords = toWords.convert(netPay, { currency: true });
    
    // Parse the start date for the header title
    const periodDate = new Date(payrollPeriodStart);
    const monthYear = isNaN(periodDate.getTime()) ? "NOVEMBER 2025" : format(periodDate, 'MMMM yyyy').toUpperCase();

    return (
      <div ref={ref} className="bg-white p-16 max-w-[210mm] min-h-[297mm] mx-auto border shadow-sm text-sm font-sans" id="print-area">
        {/* Header based on user correction */}
        <div className="text-center mb-12">
          <h1 className="text-2xl font-bold uppercase tracking-[0.2em] text-black mb-1">ALG ELECTRICAL PTE. LTD.</h1>
          <p className="font-semibold text-gray-800 text-sm tracking-wide">UEN: 201612435G</p>
          <p className="text-gray-600 text-xs mt-1">
            10 JALAN BESAR, #15-01 SIMILAR TOWER, SINGAPORE 208787
          </p>
          <p className="text-gray-600 text-xs">
            arivaguga@gmail.com | +65 81323573
          </p>
        </div>

        <div className="text-center mb-10 border-y-2 border-gray-900 py-4">
          <h2 className="text-base font-black uppercase tracking-[0.15em]">
            SALARY ADVICE FOR THE MONTH OF {monthYear}
          </h2>
        </div>

        {/* Employee Details Grid */}
        <div className="grid grid-cols-2 gap-x-16 gap-y-5 mb-12 text-[14px]">
          <div className="space-y-3">
            <div className="flex border-b border-gray-100 pb-1">
              <span className="w-40 font-bold text-gray-500 uppercase text-[11px]">Employee No:</span>
              <span className="font-semibold">{worker.employeeNo}</span>
            </div>
            <div className="flex border-b border-gray-100 pb-1">
              <span className="w-40 font-bold text-gray-500 uppercase text-[11px]">Name:</span>
              <span className="font-semibold">{worker.fullName}</span>
            </div>
            <div className="flex border-b border-gray-100 pb-1">
              <span className="w-40 font-bold text-gray-500 uppercase text-[11px]">FIN:</span>
              <span className="font-semibold">{worker.finNumber}</span>
            </div>
            <div className="flex border-b border-gray-100 pb-1">
              <span className="w-40 font-bold text-gray-500 uppercase text-[11px]">Position:</span>
              <span className="font-semibold">{worker.role}</span>
            </div>
            <div className="flex border-b border-gray-100 pb-1">
              <span className="w-40 font-bold text-gray-500 uppercase text-[11px]">Date Joined:</span>
              <span className="font-semibold">{worker.dateJoined ? format(new Date(worker.dateJoined), 'dd/MM/yyyy') : '-'}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex border-b border-gray-100 pb-1">
              <span className="w-40 font-bold text-gray-500 uppercase text-[11px]">Date:</span>
              <span className="font-semibold">{format(new Date(), 'dd/MM/yyyy')}</span>
            </div>
            <div className="flex border-b border-gray-100 pb-1">
              <span className="w-40 font-bold text-gray-500 uppercase text-[11px]">Pay mode:</span>
              <span className="font-semibold">Bank Transfer</span>
            </div>
            <div className="flex border-b border-gray-100 pb-1">
              <span className="w-40 font-bold text-gray-500 uppercase text-[11px]">Payroll Period:</span>
              <span className="font-semibold">
                {payrollPeriodStart} to {payrollPeriodEnd}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <p className="font-bold text-gray-800">Salary Distribution Date: {format(new Date(), 'dd/MM/yyyy')}</p>
        </div>

        {/* Earnings Table */}
        <div className="mb-12">
          <div className="flex justify-between items-center border-b-2 border-gray-900 pb-3 mb-6">
            <span className="font-black uppercase text-xs tracking-widest">Description</span>
            <span className="font-black uppercase text-xs tracking-widest">Amount</span>
          </div>
          
          <div className="space-y-8">
            <div className="flex justify-between items-center text-lg">
              <span className="text-gray-800 font-medium">Basic Pay</span>
              <span className="font-mono font-bold text-right w-32">${basicPay.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-lg">
              <span className="text-gray-800 font-medium">Allowance</span>
              <span className="font-mono font-bold text-right w-32">${allowance.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-lg">
              <span className="text-gray-800 font-medium">Overtime</span>
              <span className="font-mono font-bold text-right w-32">${overtime.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center pt-6 border-t-2 border-gray-200">
              <span className="font-black text-xl uppercase tracking-tighter">Net Pay</span>
              <span className="font-black font-mono text-2xl text-right w-40 border-b-4 border-gray-900 pb-1">
                ${netPay.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-24">
          <span className="text-lg font-bold italic text-gray-700">{netPayInWords} only</span>
        </div>

        {/* Signature */}
        <div className="flex justify-end mb-20">
           <div className="text-center w-80">
             <div className="h-[2px] bg-gray-900 mb-3"></div>
             <p className="text-sm font-black uppercase tracking-widest">Employee Signature</p>
           </div>
        </div>
        
        <div className="text-center text-xs font-bold text-gray-400 mt-auto pt-10">
          Generated by ALG Electrical Payroll System
        </div>
      </div>
    );
  }
);
