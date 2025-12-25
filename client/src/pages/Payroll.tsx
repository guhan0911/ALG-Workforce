import { useState, useRef } from "react";
import { useStore } from "@/lib/store";
import { PayslipTemplate } from "@/components/payslip/PayslipTemplate";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Printer, RefreshCw } from "lucide-react";

export default function Payroll() {
  const { workers } = useStore();
  const [selectedWorkerId, setSelectedWorkerId] = useState<string>("");
  const [allowance, setAllowance] = useState<number>(0);
  const [overtime, setOvertime] = useState<number>(0);
  const [showPreview, setShowPreview] = useState(false);

  const selectedWorker = workers.find(w => w.id === selectedWorkerId);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    // Basic print triggering using CSS @media print
    window.print();
  };

  const handleGenerate = () => {
    if (selectedWorker) {
      setShowPreview(true);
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
              <CardDescription>Select an employee and enter variable pay details.</CardDescription>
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

              {selectedWorker && (
                <div className="p-4 bg-muted/50 rounded-md space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Role:</span>
                    <span className="font-medium">{selectedWorker.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Basic Pay:</span>
                    <span className="font-medium">${selectedWorker.monthlySalary.toFixed(2)}</span>
                  </div>
                </div>
              )}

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

              <div className="pt-4 flex flex-col gap-3">
                <Button onClick={handleGenerate} disabled={!selectedWorker} className="w-full">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Generate Preview
                </Button>
                {showPreview && (
                  <Button variant="outline" onClick={handlePrint} className="w-full">
                    <Printer className="w-4 h-4 mr-2" />
                    Print Payslip
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <h3 className="font-medium text-primary">Need Help?</h3>
                <p className="text-xs text-muted-foreground">
                  Ensure all variable pay components are entered correctly before generating. 
                  Net pay is calculated automatically.
                </p>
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
                   Ready to Print
                 </span>
              </div>
              
              {/* This wrapper is what gets printed */}
              <div className="overflow-auto bg-gray-500/10 p-4 rounded-xl border border-dashed border-gray-300 print:p-0 print:bg-white print:border-none print:m-0">
                 <div className="transform scale-[0.9] origin-top-left print:scale-100 print:transform-none bg-white shadow-2xl print:shadow-none mx-auto print:mx-0">
                    <PayslipTemplate 
                      ref={printRef}
                      worker={selectedWorker}
                      basicPay={selectedWorker.monthlySalary}
                      allowance={allowance}
                      overtime={overtime}
                      dateGenerated={new Date().toISOString()}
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
          .no-print { display: none !important; }
          body { background: white; }
          .print-area { display: block !important; }
          /* Reset layout margins for printing */
          main { margin: 0; padding: 0; }
          aside { display: none; }
        }
      `}</style>
    </div>
  );
}

// Helper icon
function FileText(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  )
}
