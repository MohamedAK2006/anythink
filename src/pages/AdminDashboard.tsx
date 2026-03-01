import { Calendar, Users, Building2, BarChart3, CheckCircle, Clock, Shield, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";
import { events, clubs } from "@/data/mock";

const stats = [
  { label: "إجمالي الطلاب", value: "5,230", icon: <Users className="w-5 h-5" />, color: "text-primary bg-primary/10" },
  { label: "إجمالي الفعاليات", value: "200", icon: <Calendar className="w-5 h-5" />, color: "text-accent bg-accent/10" },
  { label: "الاتحادات النشطة", value: "15", icon: <Building2 className="w-5 h-5" />, color: "text-success bg-success/10" },
  { label: "طلبات معلقة", value: "8", icon: <Clock className="w-5 h-5" />, color: "text-warning bg-warning/10" },
];

const pendingApprovals = [
  { title: "ندوة الذكاء الاصطناعي", club: "نادي الحاسب", date: "٢٠٢٤/١٢/١٠", type: "فعالية جديدة" },
  { title: "معرض الفنون التشكيلية", club: "النادي الثقافي", date: "٢٠٢٤/١٢/١٥", type: "فعالية جديدة" },
  { title: "ماراثون الجري", club: "النادي الرياضي", date: "٢٠٢٤/١٢/٢٠", type: "فعالية جديدة" },
];

const AdminDashboard = () => {
  return (
    <DashboardLayout role="admin" userName="د. عبدالله">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-1">لوحة تحكم المشرف</h1>
        <p className="text-muted-foreground">نظرة عامة على النظام والإحصائيات</p>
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

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Pending Approvals */}
        <div className="bg-card rounded-2xl p-6 card-shadow border border-border">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-foreground">طلبات معلقة</h2>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-warning/10 text-warning">{pendingApprovals.length} طلبات</span>
          </div>
          <div className="space-y-3">
            {pendingApprovals.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
                <div>
                  <p className="font-medium text-foreground text-sm">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.club} • {item.date}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" className="gradient-primary text-primary-foreground border-0 rounded-lg text-xs h-8">
                    موافقة
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-lg text-xs h-8">
                    رفض
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clubs Overview */}
        <div className="bg-card rounded-2xl p-6 card-shadow border border-border">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-foreground">الاتحادات</h2>
            <Button variant="ghost" size="sm" className="text-primary">إدارة الكل</Button>
          </div>
          <div className="space-y-3">
            {clubs.map((club) => (
              <div key={club.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
                <div className="flex items-center gap-3">
                  <img src={club.image} alt="" className="w-10 h-10 rounded-xl object-cover" />
                  <div>
                    <p className="font-medium text-foreground text-sm">{club.name}</p>
                    <p className="text-xs text-muted-foreground">{club.members} عضو • {club.events} فعالية</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-primary text-xs">
                  تفاصيل
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Events */}
      <div className="bg-card rounded-2xl p-6 card-shadow border border-border">
        <h2 className="text-lg font-bold text-foreground mb-5">أحدث الفعاليات</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-right text-xs font-medium text-muted-foreground pb-3 pr-4">الفعالية</th>
                <th className="text-right text-xs font-medium text-muted-foreground pb-3">النادي</th>
                <th className="text-right text-xs font-medium text-muted-foreground pb-3">التاريخ</th>
                <th className="text-right text-xs font-medium text-muted-foreground pb-3">المسجلين</th>
                <th className="text-right text-xs font-medium text-muted-foreground pb-3">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {events.map((event) => (
                <tr key={event.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="py-3 pr-4 font-medium text-foreground text-sm">{event.title}</td>
                  <td className="text-sm text-muted-foreground">{event.club}</td>
                  <td className="text-sm text-muted-foreground">{event.date}</td>
                  <td className="text-sm text-foreground">{event.registered}/{event.capacity}</td>
                  <td>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                      نشط
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
