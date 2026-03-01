import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home, Calendar, FileText, User, Settings, LogOut, QrCode, Users, Building2, ClipboardCheck, BarChart3,
} from "lucide-react";

interface SidebarLink {
  label: string;
  href: string;
  icon: ReactNode;
}

interface DashboardLayoutProps {
  children: ReactNode;
  role: "student" | "organizer" | "admin";
  userName?: string;
}

const roleLinks: Record<string, SidebarLink[]> = {
  student: [
    { label: "لوحة التحكم", href: "/student", icon: <Home className="w-5 h-5" /> },
    { label: "الفعاليات", href: "/events", icon: <Calendar className="w-5 h-5" /> },
    { label: "طلباتي", href: "/student/registrations", icon: <FileText className="w-5 h-5" /> },
    { label: "الملف الشخصي", href: "/student/profile", icon: <User className="w-5 h-5" /> },
  ],
  organizer: [
    { label: "لوحة التحكم", href: "/organizer", icon: <Home className="w-5 h-5" /> },
    { label: "فعالياتي", href: "/organizer/events", icon: <Calendar className="w-5 h-5" /> },
    { label: "إدارة التسجيلات", href: "/organizer/registrations", icon: <ClipboardCheck className="w-5 h-5" /> },
    { label: "الحضور", href: "/organizer/attendance", icon: <QrCode className="w-5 h-5" /> },
  ],
  admin: [
    { label: "لوحة التحكم", href: "/admin", icon: <Home className="w-5 h-5" /> },
    { label: "إدارة الفعاليات", href: "/admin/events", icon: <Calendar className="w-5 h-5" /> },
    { label: "إدارة الاتحادات", href: "/admin/clubs", icon: <Building2 className="w-5 h-5" /> },
    { label: "إدارة المستخدمين", href: "/admin/users", icon: <Users className="w-5 h-5" /> },
    { label: "التقارير", href: "/admin/reports", icon: <BarChart3 className="w-5 h-5" /> },
  ],
};

const roleLabels: Record<string, string> = {
  student: "طالب",
  organizer: "منظم فعاليات",
  admin: "مشرف النظام",
};

const DashboardLayout = ({ children, role, userName = "أحمد محمد" }: DashboardLayoutProps) => {
  const location = useLocation();
  const links = roleLinks[role];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-l border-border flex flex-col fixed h-full z-40">
        {/* Logo */}
        <div className="p-5 border-b border-border">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">SA</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-foreground">SA-Manage</span>
              <span className="text-xs text-muted-foreground">{roleLabels[role]}</span>
            </div>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 p-4 space-y-1">
          {links.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "gradient-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {link.icon}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{userName}</p>
              <p className="text-xs text-muted-foreground">{roleLabels[role]}</p>
            </div>
          </div>
          <Link to="/">
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive w-full px-2 py-1.5 rounded-lg hover:bg-destructive/10 transition-colors">
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 mr-64">
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
