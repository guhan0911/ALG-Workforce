import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Menu, 
  X, 
  Settings,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from '@assets/generated_images/minimalist_geometric_logo_for_electrical_company.png';

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Employees", icon: Users, href: "/employees" },
  { label: "Payroll & Payslips", icon: FileText, href: "/payroll" },
];

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full text-sidebar-foreground">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20">
          <img src={logo} alt="ALG Logo" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col">
          <span className="font-heading font-bold text-lg leading-none tracking-wide text-white">ALG ELECTRICAL</span>
          <span className="text-xs text-sidebar-foreground/60 tracking-wider">WORKFORCE SYSTEM</span>
        </div>
      </div>
      
      <div className="px-4 py-2">
        <div className="text-xs font-medium text-sidebar-foreground/40 uppercase tracking-widest mb-4 px-2">Main Menu</div>
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer group",
                  location === item.href
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white"
                )}
              >
                <item.icon className={cn("w-4 h-4", location === item.href ? "text-primary-foreground" : "text-sidebar-foreground/50 group-hover:text-white")} />
                {item.label}
              </div>
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center">
             <Settings className="w-4 h-4 text-sidebar-foreground/60" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Admin User</span>
            <span className="text-xs text-sidebar-foreground/50">admin@alg-electrical.com</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 bg-sidebar border-r border-sidebar-border shadow-xl">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="p-0 bg-sidebar border-sidebar-border w-64">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen transition-all duration-300 ease-in-out">
        <header className="h-16 border-b bg-card flex items-center justify-between px-6 sticky top-0 z-40 shadow-sm/50 backdrop-blur-sm bg-card/80">
          <div className="flex items-center gap-4">
             <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(true)}>
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <h1 className="text-xl font-heading font-semibold text-foreground">
              {NAV_ITEMS.find(i => i.href === location)?.label || "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline-block">
              {new Date().toLocaleDateString('en-SG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </header>

        <div className="flex-1 p-6 md:p-8 overflow-auto">
          <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
