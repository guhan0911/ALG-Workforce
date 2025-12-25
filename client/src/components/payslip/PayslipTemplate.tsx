import React from 'react';
import { ToWords } from 'to-words';
import { format } from 'date-fns';
import { Worker } from '@/lib/types';

interface PayslipTemplateProps {
  worker: Worker;
  basicPay: number;
  allowance: number;
  overtime: number;
  dateGenerated: string;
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
  ({ worker, basicPay, allowance, overtime, dateGenerated }, ref) => {
    const netPay = basicPay + allowance + overtime;
    const netPayInWords = toWords.convert(netPay, { currency: true });

    return (
      <div ref={ref} className="bg-white p-12 max-w-[210mm] mx-auto border shadow-sm text-sm font-sans" id="print-area">
        {/* Simple Header based on PDF */}
        <div className="text-center mb-10">
          <h1 className="text-xl font-bold uppercase tracking-widest text-black mb-1">ALG ELECTRICAL PTE. LTD.</h1>
          <p className="font-semibold text-gray-800 text-xs">UEN: 201612435G</p>
          <p className="text-gray-600 text-[10px] mt-1">
            10 JALAN BESAR, #15-01 SIMILAR TOWER, SINGAPORE 208787
          </p>
          <p className="text-gray-600 text-[10px]">
            arivugga@gmail.com | +65 81323573
          </p>
        </div>

        <div className="text-center mb-8 border-y border-gray-200 py-3">
          <h2 className="text-sm font-bold uppercase tracking-widest">
            SALARY ADVICE FOR THE MONTH OF {format(new Date(dateGenerated), 'MMMM yyyy').toUpperCase()}
          </h2>
        </div>

        {/* Employee Details Grid */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-10 text-[13px]">
          <div className="space-y-2">
            <div className="flex">
              <span className="w-32 font-semibold">Employee No:</span>
              <span>{worker.employeeNo}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold">Name:</span>
              <span>{worker.fullName}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold">FIN:</span>
              <span>{worker.finNumber}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold">Position:</span>
              <span>{worker.role}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex">
              <span className="w-32 font-semibold">Date:</span>
              <span>{format(new Date(), 'dd/MM/yyyy')}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold">Pay mode:</span>
              <span>Bank Transfer</span>
            </div>
            <div className="flex">
              <span className="w-32 font-semibold">Payroll Period:</span>
              <span>{format(new Date(dateGenerated), '01/MM/yyyy')} to {format(new Date(dateGenerated), 't/MM/yyyy')}</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <p className="font-semibold mb-10">Salary Distribution Date: {format(new Date(), 'dd/MM/yyyy')}</p>
        </div>

        {/* Earnings Table */}
        <div className="mb-10">
          <div className="flex justify-between items-center border-b-2 border-gray-800 pb-2 mb-4">
            <span className="font-bold uppercase text-xs tracking-wider">Description</span>
            <span className="font-bold uppercase text-xs tracking-wider">Amount</span>
          </div>
          
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Basic Pay</span>
              <span className="font-mono text-right w-24">${basicPay.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Allowance</span>
              <span className="font-mono text-right w-24">${allowance.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Overtime</span>
              <span className="font-mono text-right w-24">${overtime.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <span className="font-bold">Net Pay</span>
              <span className="font-bold font-mono text-right w-24">${netPay.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <span className="text-sm font-semibold">{netPayInWords} only</span>
        </div>

        {/* Signature */}
        <div className="flex justify-end mb-16">
           <div className="text-center w-64">
             <div className="h-px bg-gray-400 mb-2"></div>
             <p className="text-xs font-semibold">Employee Signature</p>
           </div>
        </div>
        
        <div className="text-center text-[10px] text-gray-400 mt-20">
          Generated by ALG Electrical Payroll System
        </div>
      </div>
    );
  }
);
