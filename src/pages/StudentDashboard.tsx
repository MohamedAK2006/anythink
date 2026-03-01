import { Calendar, FileText, CheckCircle, Clock, XCircle, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";
import { events, registrations } from "@/data/mock";

const statusColors: Record<string, string> = {
  "مقبول": "bg-success/10 text-success",
  "قيد المراجعة": "bg-warning/10 text-warning",
  "مرفوض": "bg-destructive/10 text-destructive",
};

const statusIcons: Record<string, React.ReactNode> = {
  "مقبول": <CheckCircle className="w-4 h-4" />,
  "قيد المراجعة": <Clock className="w-4 h-4" />,
  "مرفوض": <XCircle className="w-4 h-4" />,
};

const stats = [
  { label: "فعالياتي المسجلة", value: "3", icon: <Calendar className="w-5 h-5" />, color: "text-primary bg-primary/10" },
  { label: "مقبولة", value: "1", icon: <CheckCircle className="w-5 h-5" />, color: "text-success bg-success/10" },
  { label: "قيد المراجعة", value: "1", icon: <Clock className="w-5 h-5" />, color: "text-warning bg-warning/10" },
  { label: "مرفوضة", value: "1", icon: <XCircle className="w-5 h-5" />, color: "text-destructive bg-destructive/10" },
];

const StudentDashboard = () => {
  return (
    <DashboardLayout role="student">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-1">مرحباً، أحمد 👋</h1>
        <p className="text-muted-foreground">إليك ملخص أنشطتك الطلابية</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-2xl p-5 card-shadow border border-border">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Registrations */}
      <div className="bg-card rounded-2xl p-6 card-shadow border border-border mb-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">طلبات التسجيل</h2>
          <Button variant="ghost" size="sm" className="text-primary">عرض الكل</Button>
        </div>
        <div className="space-y-3">
          {registrations.map((reg) => (
            <div key={reg.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{reg.eventTitle}</p>
                  <p className="text-xs text-muted-foreground">{reg.date}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${statusColors[reg.status]}`}>
                {statusIcons[reg.status]}
                {reg.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-card rounded-2xl p-6 card-shadow border border-border">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">فعاليات قادمة</h2>
          <Link to="/events">
            <Button variant="ghost" size="sm" className="text-primary">تصفح الكل</Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.slice(0, 3).map((event) => (
            <Link key={event.id} to={`/events/${event.id}`}>
              <div className="rounded-xl overflow-hidden border border-border hover:card-shadow-hover transition-all group">
                <div className="h-32 overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-3">
                  <p className="font-medium text-foreground text-sm mb-1">{event.title}</p>
                  <p className="text-xs text-muted-foreground">{event.date}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
