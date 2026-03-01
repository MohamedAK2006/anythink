import { Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { events } from "@/data/mock";
import { useState } from "react";

const categories = ["الكل", "صحي", "تكنولوجيا", "ثقافي", "رياضي"];

const categoryColors: Record<string, string> = {
  صحي: "bg-success/10 text-success",
  تكنولوجيا: "bg-primary/10 text-primary",
  ثقافي: "bg-warning/10 text-warning",
  رياضي: "bg-accent/10 text-accent",
};

const Events = () => {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = events.filter((e) => {
    const matchesCategory = activeCategory === "الكل" || e.category === activeCategory;
    const matchesSearch = e.title.includes(searchQuery) || e.club.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">جميع الفعاليات</h1>
          <p className="text-muted-foreground">استعرض وسجل في الفعاليات المتاحة</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
          <div className="flex-1 flex items-center gap-2 bg-card rounded-xl border border-border px-4">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="ابحث عن فعالية..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 h-11 bg-transparent outline-none text-foreground text-sm"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "gradient-primary text-primary-foreground"
                  : "bg-card text-muted-foreground border border-border hover:bg-secondary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((event) => (
            <Link key={event.id} to={`/events/${event.id}`}>
              <div className="group bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 border border-border">
                <div className="relative h-48 overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[event.category] || "bg-primary/10 text-primary"}`}>
                      {event.category}
                    </span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-card/80 backdrop-blur-sm text-foreground">
                      {event.club}
                    </span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-muted">
                    <div className="h-full gradient-primary" style={{ width: `${(event.registered / event.capacity) * 100}%` }} />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {event.registered} / {event.capacity} مسجل
                    </span>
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

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl font-bold text-foreground mb-2">لا توجد فعاليات</p>
            <p className="text-muted-foreground">جرب تغيير معايير البحث</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Events;
