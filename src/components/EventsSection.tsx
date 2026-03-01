import { Calendar, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { events } from "@/data/mock";

const categoryColors: Record<string, string> = {
  صحي: "bg-success/10 text-success",
  تكنولوجيا: "bg-primary/10 text-primary",
  ثقافي: "bg-warning/10 text-warning",
  رياضي: "bg-accent/10 text-accent",
};

const EventsSection = () => {
  return (
    <section id="events" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">الفعاليات المتاحة</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">استعرض أحدث الفعاليات والأنشطة الطلابية وسجّل مكانك الآن بكل سهولة</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.slice(0, 3).map((event, index) => (
            <Link key={event.id} to={`/events/${event.id}`}>
              <div className="group bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 border border-border animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative h-48 overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[event.category] || "bg-primary/10 text-primary"}`}>{event.category}</span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-card/80 backdrop-blur-sm text-foreground">{event.club}</span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-muted">
                    <div className="h-full gradient-primary transition-all" style={{ width: `${(event.registered / event.capacity) * 100}%` }} />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" />{event.registered} / {event.capacity} مسجل</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{event.title}</h3>
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-2"><Calendar className="w-4 h-4" />{event.date}</span>
                    <span className="flex items-center gap-2"><MapPin className="w-4 h-4" />{event.location}</span>
                  </div>
                  <Button className="w-full gradient-primary text-primary-foreground border-0 rounded-xl">سجل الآن</Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
