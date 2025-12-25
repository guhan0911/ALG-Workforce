import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Plus, Search, UserPlus, Users, Pencil } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Worker } from "@/lib/types";

const workerSchema = z.object({
  employeeNo: z.string().min(1, "Employee number is required"),
  fullName: z.string().min(2, "Name is required"),
  role: z.string().min(2, "Role is required"),
  department: z.string().min(2, "Department is required"),
  monthlySalary: z.coerce.number().min(0, "Salary must be positive"),
  finNumber: z.string().min(1, "FIN/ID is required"),
  dateJoined: z.string().min(1, "Date joined is required"),
});

export default function Dashboard() {
  const { workers, addWorker, updateWorker } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof workerSchema>>({
    resolver: zodResolver(workerSchema),
    defaultValues: {
      employeeNo: "",
      fullName: "",
      role: "",
      department: "",
      monthlySalary: 0,
      finNumber: "",
      dateJoined: new Date().toISOString().split('T')[0],
    },
  });

  const onSubmit = (values: z.infer<typeof workerSchema>) => {
    if (editingWorker) {
      updateWorker({ ...values, id: editingWorker.id });
      toast({ title: "Worker Updated", description: `${values.fullName}'s profile has been updated.` });
    } else {
      addWorker(values);
      toast({ title: "Worker Added", description: `${values.fullName} has been added to the system.` });
    }
    setIsOpen(false);
    setEditingWorker(null);
    form.reset();
  };

  const handleEdit = (worker: Worker) => {
    setEditingWorker(worker);
    form.reset({
      employeeNo: worker.employeeNo,
      fullName: worker.fullName,
      role: worker.role,
      department: worker.department,
      monthlySalary: worker.monthlySalary,
      finNumber: worker.finNumber,
      dateJoined: worker.dateJoined,
    });
    setIsOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-heading font-bold tracking-tight">Staff Overview</h2>
          <p className="text-muted-foreground">Manage your workforce database.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={(v) => { setIsOpen(v); if (!v) setEditingWorker(null); }}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
              <UserPlus className="w-4 h-4 mr-2" />
              Add New Worker
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingWorker ? 'Edit Worker Profile' : 'Add New Worker'}</DialogTitle>
              <DialogDescription>
                {editingWorker ? 'Update the details for this employee.' : 'Enter the details of the new employee.'}
              </DialogDescription>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="employeeNo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Employee No.</FormLabel>
                        <FormControl>
                          <Input placeholder="1, 2, 3..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="finNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>FIN / ID No.</FormLabel>
                        <FormControl>
                          <Input placeholder="G26..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job Title / Position</FormLabel>
                        <FormControl>
                          <Input placeholder="Supervisor" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Department</FormLabel>
                        <FormControl>
                          <Input placeholder="Operations" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="monthlySalary"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Monthly Salary ($)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.01" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="dateJoined"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date Joined</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="pt-4 flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                  <Button type="submit">{editingWorker ? 'Update Profile' : 'Save Worker'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employee Directory</CardTitle>
          <CardDescription>
            A list of all employees. Click the edit icon to update salary or profile.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Emp No</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>FIN</TableHead>
                <TableHead className="text-right">Monthly Salary</TableHead>
                <TableHead className="w-[100px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workers.map((worker) => (
                <TableRow key={worker.id}>
                  <TableCell className="font-medium">{worker.employeeNo}</TableCell>
                  <TableCell>{worker.fullName}</TableCell>
                  <TableCell>{worker.role}</TableCell>
                  <TableCell>{worker.finNumber}</TableCell>
                  <TableCell className="text-right font-mono">${worker.monthlySalary.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(worker)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
