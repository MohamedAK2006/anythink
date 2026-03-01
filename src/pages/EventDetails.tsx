import { Calendar, MapPin, Users, Clock, ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { events } from "@/data/mock";
import { useState } from "react";

const EventDetails = () => {
  const { id } = useParams();
  const event = events.find((e) => e.id === Number(id));
  const [registered, setRegistered] = useState(false);

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">الفعالية غير موجودة</h1>
          <Link to="/events" className="text-primary mt-4 inline-block">
            العودة للفعاليات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">الرئيسية</Link>
          <span>/</span>
          <Link to="/events" className="hover:text-foreground">الفعاليات</Link>
          <span>/</span>
          <span className="text-foreground">{event.title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl overflow-hidden card-shadow">
              <img src={event.image} alt={event.title} className="w-full h-[300px] md:h-[400px] object-cover" />
            </div>

            <div className="bg-card rounded-2xl p-6 card-shadow border border-border">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {event.category}
                </span>
                <span className="text-sm text-muted-foreground">{event.club}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{event.title}</h1>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {event.description || "فعالية طلابية متميزة تهدف إلى تعزيز المهارات والمعرفة لدى الطلاب. انضم إلينا لتجربة فريدة من نوعها مع زملائك في بيئة تفاعلية ومحفزة."}
              </p>

              <h3 className="text-lg font-bold text-foreground mb-3">تفاصيل الفعالية</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">التاريخ</p>
                    <p className="text-sm font-medium text-foreground">{event.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                  <Clock className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">الوقت</p>
                    <p className="text-sm font-medium text-foreground">10:00 ص - 2:00 م</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">المكان</p>
                    <p className="text-sm font-medium text-foreground">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                  <Users className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">المسجلين</p>
                    <p className="text-sm font-medium text-foreground">{event.registered} / {event.capacity}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-6 card-shadow border border-border sticky top-24">
              <h3 className="text-lg font-bold text-foreground mb-4">التسجيل في الفعالية</h3>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">المقاعد المتاحة</span>
                  <span className="font-medium text-foreground">{event.capacity - event.registered} متبقي</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full gradient-primary rounded-full" style={{ width: `${(event.registered / event.capacity) * 100}%` }} />
                </div>
              </div>

              {registered ? (
                <div className="text-center py-4">
                  <CheckCircle className="w-12 h-12 text-success mx-auto mb-3" />
                  <p className="font-bold text-foreground">تم التسجيل بنجاح!</p>
                  <p className="text-sm text-muted-foreground mt-1">سيتم إرسال تأكيد على بريدك</p>
                </div>
              ) : (
                <Button
                  className="w-full gradient-primary text-primary-foreground border-0 rounded-xl h-12 text-base"
                  onClick={() => setRegistered(true)}
                >
                  سجل الآن
                </Button>
              )}

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground text-center">
                  بالتسجيل أنت توافق على شروط الحضور والمشاركة
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventDetails;
