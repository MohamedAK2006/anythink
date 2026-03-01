const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">SA</span>
            </div>
            <span className="font-bold text-foreground">SA-Manage</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">الخصوصية</a>
            <a href="#" className="hover:text-foreground transition-colors">الشروط</a>
            <a href="#" className="hover:text-foreground transition-colors">تواصل معنا</a>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2024 SA-Manage. جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
