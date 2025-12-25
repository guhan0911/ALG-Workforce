import { useState, useRef } from "react";
import { useStore } from "@/lib/store";
import { PayslipTemplate } from "@/components/payslip/PayslipTemplate";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Printer, RefreshCw, Download, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Payroll() {
  const { workers } = useStore();
  const { toast } = useToast();
  const [selectedWorkerId, setSelectedWorkerId] = useState<string>("");
  const [allowance, setAllowance] = useState<number>(0);
  const [overtime, setOvertime] = useState<number>(0);
  const [periodStart, setPeriodStart] = useState<string>("01/12/2025");
  const [periodEnd, setPeriodEnd] = useState<string>("31/12/2025");
  const [payslipDate, setPayslipDate] = useState<string>("05/01/2026");
  const [distributionDate, setDistributionDate] = useState<string>("05/01/2026");
  const [showPreview, setShowPreview] = useState(false);

  const selectedWorker = workers.find(w => w.id === selectedWorkerId);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    toast({
      title: "Opening Print Dialog",
      description: "Please select 'Save as PDF' in the destination.",
    });
    window.print();
  };

  const handleGenerate = () => {
    if (selectedWorker) {
      setShowPreview(true);
      toast({
        title: "Preview Generated",
        description: `Payslip for ${selectedWorker.fullName} is ready.`,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
        <div>
          <h2 className="text-3xl font-heading font-bold tracking-tight">Payroll Management</h2>
          <p className="text-muted-foreground">Generate and print employee payslips.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Configuration Panel - Hidden on Print */}
        <div className="lg:col-span-1 space-y-6 no-print">
          <Card className="border-l-4 border-l-primary shadow-md">
            <CardHeader>
              <CardTitle>Generate Payslip</CardTitle>
              <CardDescription>Enter payroll details for this month.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="employee">Select Employee</Label>
                <Select onValueChange={setSelectedWorkerId} value={selectedWorkerId}>
                  <SelectTrigger id="employee">
                    <SelectValue placeholder="Select worker..." />
                  </SelectTrigger>
                  <SelectContent>
                    {workers.map(worker => (
                      <SelectItem key={worker.id} value={worker.id}>
                        {worker.fullName} ({worker.employeeNo})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start">Period Start</Label>
                  <Input 
                    id="start" 
                    value={periodStart} 
                    onChange={(e) => setPeriodStart(e.target.value)}
                    placeholder="DD/MM/YYYY"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end">Period End</Label>
                  <Input 
                    id="end" 
                    value={periodEnd} 
                    onChange={(e) => setPeriodEnd(e.target.value)}
                    placeholder="DD/MM/YYYY"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="payslipDate">Payslip Date</Label>
                  <Input 
                    id="payslipDate" 
                    value={payslipDate} 
                    onChange={(e) => setPayslipDate(e.target.value)}
                    placeholder="DD/MM/YYYY"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="distDate">Distribution Date</Label>
                  <Input 
                    id="distDate" 
                    value={distributionDate} 
                    onChange={(e) => setDistributionDate(e.target.value)}
                    placeholder="DD/MM/YYYY"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="allowance">Allowance ($)</Label>
                  <Input 
                    id="allowance" 
                    type="number" 
                    min="0" 
                    step="0.01"
                    value={allowance} 
                    onChange={(e) => setAllowance(Number(e.target.value))} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="overtime">Overtime ($)</Label>
                  <Input 
                    id="overtime" 
                    type="number" 
                    min="0" 
                    step="0.01"
                    value={overtime} 
                    onChange={(e) => setOvertime(Number(e.target.value))} 
                  />
                </div>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <Button onClick={handleGenerate} disabled={!selectedWorker} className="w-full">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Generate Preview
                </Button>
                {showPreview && (
                  <>
                    <Button variant="default" onClick={handleDownload} className="w-full bg-green-600 hover:bg-green-700">
                      <Download className="w-4 h-4 mr-2" />
                      Download Payslip
                    </Button>
                    <Button variant="outline" onClick={handlePrint} className="w-full">
                      <Printer className="w-4 h-4 mr-2" />
                      Print Payslip
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-2">
          {showPreview && selectedWorker ? (
            <div className="animate-in fade-in zoom-in-95 duration-300">
              <div className="mb-4 flex items-center justify-between no-print">
                 <h3 className="font-semibold text-lg">Payslip Preview</h3>
                 <span className="text-xs text-muted-foreground uppercase tracking-wider bg-secondary px-2 py-1 rounded">
                   Ready to Export
                 </span>
              </div>
              
              <div className="overflow-auto bg-gray-500/10 p-8 rounded-xl border border-dashed border-gray-300 print:p-0 print:bg-white print:border-none print:m-0">
                 <div className="transform scale-[0.85] origin-top-left lg:origin-top print:scale-100 print:transform-none bg-white shadow-2xl print:shadow-none mx-auto print:mx-0">
                    <PayslipTemplate 
                      ref={printRef}
                      worker={selectedWorker}
                      basicPay={selectedWorker.monthlySalary}
                      allowance={allowance}
                      overtime={overtime}
                      payrollPeriodStart={periodStart}
                      payrollPeriodEnd={periodEnd}
                      salaryDistributionDate={distributionDate}
                      payslipDate={payslipDate}
                    />
                 </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-muted-foreground bg-muted/20 border-2 border-dashed border-muted rounded-xl">
              <FileText className="w-16 h-16 mb-4 opacity-20" />
              <p>Select a worker and click "Generate" to see the payslip preview</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media print {
          /* Hide everything except the print area */
          html, body {
            height: 100%;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body * { 
            visibility: hidden !important; 
          }
          #print-area, #print-area * { 
            visibility: visible !important; 
          }
          #print-area { 
            position: absolute !important; 
            left: 0 !important; 
            top: 0 !important; 
            width: 210mm !important;
            min-height: 297mm !important;
            margin: 0 !important;
            padding: 10mm !important;
            background: white !important;
            z-index: 9999 !important;
            visibility: visible !important;
            display: block !important;
          }
          /* Hide browser headers/footers */
          @page { 
            size: A4; 
            margin: 0; 
          }
          .no-print { 
            display: none !important; 
          }
        }
      `}</style>
    </div>
  );
}
