import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "الفعاليات", href: "/events" },
  { label: "الاتحادات", href: "/#clubs" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">SA</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-lg text-foreground">SA-Manage</span>
            <span className="text-xs text-muted-foreground">نظام إدارة الأنشطة الطلابية</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">تسجيل دخول</Button>
          </Link>
          <Link to="/register">
            <Button size="sm" className="gradient-primary text-primary-foreground border-0">إنشاء حساب</Button>
          </Link>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border px-4 pb-4 bg-card">
          <div className="flex flex-col gap-3 pt-4">
            {navLinks.map((link) => (
              <Link key={link.label} to={link.href} className="text-sm font-medium text-muted-foreground hover:text-foreground py-2" onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1"><Button variant="ghost" size="sm" className="w-full">تسجيل دخول</Button></Link>
              <Link to="/register" className="flex-1"><Button size="sm" className="w-full gradient-primary text-primary-foreground border-0">إنشاء حساب</Button></Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
