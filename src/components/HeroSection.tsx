import { Search, Users, Calendar, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-event.jpg";

const stats = [
  { icon: Users, value: "+5000", label: "طالب" },
  { icon: Calendar, value: "+200", label: "فعالية" },
  { icon: Building2, value: "+15", label: "اتحاد" },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />

      <div className="container mx-auto relative px-4 pt-16 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-right order-2 lg:order-1 lg:text-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-up">
              <span className="w-2 h-2 rounded-full gradient-primary" />
              منصة الأنشطة الطلابية الأولى
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              بوابتك الشاملة
              <br />
              <span className="gradient-primary-text">للأنشطة الطلابية</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mb-8 animate-fade-up mr-auto lg:mr-0" style={{ animationDelay: "0.2s" }}>
              اكتشف، شارك، ونظم الفعاليات الجامعية بكل سهولة. منصة متكاملة لربط الطلاب بالاتحادات والأندية مع تقارير وحضور وطلبات.
            </p>

            <div className="flex flex-wrap gap-4 justify-end animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button size="lg" className="gradient-primary text-primary-foreground border-0 rounded-xl px-8 text-base">
                تصفح الفعاليات
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl px-8 text-base">
                انضم إلينا
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-2xl overflow-hidden card-shadow">
              <img
                src={heroImage}
                alt="فعالية طلابية جامعية"
                className="w-full h-[300px] md:h-[400px] object-cover"
              />
              {/* Floating card */}
              <div className="absolute bottom-4 right-4 glass rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">فعالية قادمة</p>
                  <p className="text-sm font-semibold text-foreground">10:00 ص</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-12 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <div className="flex items-center bg-card rounded-2xl card-shadow border border-border overflow-hidden">
            <div className="flex-1 flex items-center gap-3 px-5 py-4">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="ابحث عن الفعاليات..."
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-sm"
                dir="rtl"
              />
            </div>
            <Button className="gradient-primary text-primary-foreground border-0 rounded-xl m-2 px-6">
              ابحث
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 flex justify-center gap-8 md:gap-16 animate-fade-up" style={{ animationDelay: "0.5s" }}>
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl md:text-3xl font-bold gradient-primary-text animate-count-up">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
