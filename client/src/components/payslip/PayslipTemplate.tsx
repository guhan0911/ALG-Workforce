import React from 'react';
import { ToWords } from 'to-words';
import { format } from 'date-fns';
import { Worker } from '@/lib/types';
import logo from '@assets/generated_images/minimalist_geometric_logo_for_electrical_company.png';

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
      <div ref={ref} className="bg-white p-8 max-w-[210mm] mx-auto border shadow-sm text-sm" id="print-area">
        {/* Header */}
        <div className="flex justify-between items-start border-b-2 border-black pb-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 border border-gray-200 flex items-center justify-center p-1">
               <img src={logo} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-2xl font-bold uppercase tracking-wider text-black">ALG ELECTRICAL PTE. LTD.</h1>
              <p className="font-semibold text-gray-800">UEN: 201612435G</p>
              <p className="text-gray-600 max-w-sm text-xs mt-1">
                10 JALAN BESAR, #15-01 SIMLIM TOWER, SINGAPORE-208787
              </p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold uppercase tracking-widest text-gray-400">Payslip</h2>
            <p className="text-sm font-medium mt-1">{format(new Date(dateGenerated), 'MMMM yyyy')}</p>
          </div>
        </div>

        {/* Employee Details Grid */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-8">
          <div className="space-y-1">
            <div className="flex justify-between border-b border-gray-100 py-1">
              <span className="font-semibold text-gray-500 text-xs uppercase">Employee No</span>
              <span className="font-bold">{worker.employeeNo}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 py-1">
              <span className="font-semibold text-gray-500 text-xs uppercase">Name</span>
              <span className="font-bold">{worker.fullName}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 py-1">
              <span className="font-semibold text-gray-500 text-xs uppercase">FIN / ID No</span>
              <span className="font-bold">{worker.finNumber}</span>
            </div>
          </div>
          <div className="space-y-1">
             <div className="flex justify-between border-b border-gray-100 py-1">
              <span className="font-semibold text-gray-500 text-xs uppercase">Position</span>
              <span className="font-bold">{worker.role}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 py-1">
              <span className="font-semibold text-gray-500 text-xs uppercase">Department</span>
              <span className="font-bold">{worker.department}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 py-1">
              <span className="font-semibold text-gray-500 text-xs uppercase">Date Joined</span>
              <span className="font-bold">{format(new Date(worker.dateJoined), 'dd MMM yyyy')}</span>
            </div>
          </div>
        </div>

        {/* Earnings Table */}
        <div className="mb-8">
          <div className="bg-gray-100 px-4 py-2 flex justify-between items-center border-y border-gray-300">
            <span className="font-bold uppercase text-xs tracking-wider">Description</span>
            <span className="font-bold uppercase text-xs tracking-wider">Amount (SGD)</span>
          </div>
          
          <div className="space-y-0">
            <div className="px-4 py-3 flex justify-between items-center border-b border-gray-100">
              <span className="font-medium text-gray-700">Basic Pay</span>
              <span className="font-mono">{basicPay.toFixed(2)}</span>
            </div>
            <div className="px-4 py-3 flex justify-between items-center border-b border-gray-100">
              <span className="font-medium text-gray-700">Fixed Allowance</span>
              <span className="font-mono">{allowance.toFixed(2)}</span>
            </div>
            <div className="px-4 py-3 flex justify-between items-center border-b border-gray-100">
              <span className="font-medium text-gray-700">Overtime Pay</span>
              <span className="font-mono">{overtime.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Totals */}
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-sm mb-8">
          <div className="flex justify-between items-end mb-2">
            <span className="font-bold text-lg text-slate-700">Net Pay</span>
            <span className="font-bold text-2xl font-mono border-b-2 border-black pb-1">SGD {netPay.toFixed(2)}</span>
          </div>
          <div className="text-right">
             <span className="text-sm text-gray-500 italic block mt-2">{netPayInWords} only</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-2 gap-12">
           <div>
             <div className="h-16 border-b border-gray-300 mb-2"></div>
             <p className="text-xs uppercase font-bold text-gray-400">Employer Signature</p>
           </div>
           <div>
             <div className="h-16 border-b border-gray-300 mb-2"></div>
             <p className="text-xs uppercase font-bold text-gray-400">Employee Acknowledgment</p>
           </div>
        </div>
        
        <div className="mt-8 text-center text-[10px] text-gray-400">
          This is a computer-generated document. No signature is required unless specified by company policy.
        </div>
      </div>
    );
  }
);
