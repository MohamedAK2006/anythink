import { Calendar, Users, CheckCircle, Clock, Plus, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";
import { events } from "@/data/mock";

const stats = [
  { label: "إجمالي الفعاليات", value: "5", icon: <Calendar className="w-5 h-5" />, color: "text-primary bg-primary/10" },
  { label: "إجمالي المسجلين", value: "325", icon: <Users className="w-5 h-5" />, color: "text-accent bg-accent/10" },
  { label: "مقبولة", value: "280", icon: <CheckCircle className="w-5 h-5" />, color: "text-success bg-success/10" },
  { label: "قيد المراجعة", value: "45", icon: <Clock className="w-5 h-5" />, color: "text-warning bg-warning/10" },
];

const OrganizerDashboard = () => {
  return (
    <DashboardLayout role="organizer" userName="سارة أحمد">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">مرحباً، سارة 👋</h1>
          <p className="text-muted-foreground">إدارة فعاليات نادي الحاسب</p>
        </div>
        <Button className="gradient-primary text-primary-foreground border-0 rounded-xl gap-2">
          <Plus className="w-4 h-4" />
          إنشاء فعالية
        </Button>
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

      {/* Events Table */}
      <div className="bg-card rounded-2xl p-6 card-shadow border border-border mb-8">
        <h2 className="text-lg font-bold text-foreground mb-5">فعالياتي</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-right text-xs font-medium text-muted-foreground pb-3 pr-4">الفعالية</th>
                <th className="text-right text-xs font-medium text-muted-foreground pb-3">التاريخ</th>
                <th className="text-right text-xs font-medium text-muted-foreground pb-3">المسجلين</th>
                <th className="text-right text-xs font-medium text-muted-foreground pb-3">الحالة</th>
                <th className="text-right text-xs font-medium text-muted-foreground pb-3">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {events.slice(0, 4).map((event) => (
                <tr key={event.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <img src={event.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <span className="font-medium text-foreground text-sm">{event.title}</span>
                    </div>
                  </td>
                  <td className="text-sm text-muted-foreground">{event.date}</td>
                  <td className="text-sm text-foreground font-medium">{event.registered}/{event.capacity}</td>
                  <td>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                      {event.status}
                    </span>
                  </td>
                  <td>
                    <Link to={`/events/${event.id}`}>
                      <Button variant="ghost" size="sm" className="gap-1 text-primary">
                        <Eye className="w-3.5 h-3.5" />
                        عرض
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Registrations */}
      <div className="bg-card rounded-2xl p-6 card-shadow border border-border">
        <h2 className="text-lg font-bold text-foreground mb-5">آخر طلبات التسجيل</h2>
        <div className="space-y-3">
          {[
            { name: "خالد العمري", event: "مسابقة الروبوتات", time: "منذ ساعة" },
            { name: "فاطمة الزهراني", event: "حملة التوعية الصحية", time: "منذ 3 ساعات" },
            { name: "محمد الشمري", event: "ورشة البرمجة", time: "منذ 5 ساعات" },
          ].map((reg, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{reg.name}</p>
                  <p className="text-xs text-muted-foreground">{reg.event}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{reg.time}</span>
                <Button size="sm" className="gradient-primary text-primary-foreground border-0 rounded-lg text-xs h-8">
                  قبول
                </Button>
                <Button size="sm" variant="outline" className="rounded-lg text-xs h-8">
                  رفض
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OrganizerDashboard;
