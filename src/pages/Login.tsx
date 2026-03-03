import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] rounded-full bg-accent/5 blur-3xl" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">SA</span>
            </div>
            <span className="text-2xl font-bold text-foreground">SA-Manage</span>
          </Link>
        </div>

        <div className="bg-card rounded-2xl p-8 card-shadow border border-border">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-foreground mb-2">تسجيل الدخول</h1>
            <p className="text-sm text-muted-foreground">أدخل بياناتك للوصول إلى حسابك</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="example@university.edu"
                  className="w-full h-11 pr-10 pl-4 rounded-xl border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full h-11 pr-10 pl-10 rounded-xl border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input type="checkbox" className="rounded border-input" />
                تذكرني
              </label>
              <a href="#" className="text-sm text-primary hover:underline">نسيت كلمة المرور؟</a>
            </div>

            <Link to="/student">
              <Button className="w-full gradient-primary text-primary-foreground border-0 rounded-xl h-11 text-base mt-2">
                تسجيل الدخول
              </Button>
            </Link>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            ليس لديك حساب؟{" "}
            <Link to="/register" className="text-primary font-medium hover:underline">إنشاء حساب جديد</Link>
          </div>
        </div>

        {/* Quick role access */}
        <div className="mt-6 bg-card rounded-2xl p-4 card-shadow border border-border">
          <p className="text-xs text-muted-foreground text-center mb-3">دخول سريع للتجربة</p>
          <div className="flex gap-2">
            <Link to="/student" className="flex-1">
              <Button variant="outline" size="sm" className="w-full rounded-xl text-xs">طالب</Button>
            </Link>
            <Link to="/organizer" className="flex-1">
              <Button variant="outline" size="sm" className="w-full rounded-xl text-xs">منظم</Button>
            </Link>
            <a
              href="https://id-preview--098e2d56-9319-4519-a88d-1e0957329911.lovable.app/?__lovable_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiUEViaXFkdHFoR1NPdzJxN1ZFeHFBRDNyeWZwMSIsInByb2plY3RfaWQiOiIwOThlMmQ1Ni05MzE5LTQ1MTktYTg4ZC0xZTA5NTczMjk5MTEiLCJhY2Nlc3NfdHlwZSI6InByb2plY3QiLCJpc3MiOiJsb3ZhYmxlLWFwaSIsInN1YiI6IjA5OGUyZDU2LTkzMTktNDUxOS1hODhkLTFlMDk1NzMyOTkxMSIsImF1ZCI6WyJsb3ZhYmxlLWFwcCJdLCJleHAiOjE3NzI3NzEyOTYsIm5iZiI6MTc3MjE2NjQ5NiwiaWF0IjoxNzcyMTY2NDk2fQ.d9jd74jWDpry3s5Hl6A2C4h-nREppSLthvJkUcH0Cwy_4EB0OCG6kk01_omGB-v9uCz4eZi-y-BuHKP7fgFI3xdAB2didHgiS9dGfNKbAsSJGE4SRhdYf4hejy7LWP20IpojYyorZ0Q79GL7d-Tv3QEXnx4Rp0Z268wWdExdrMU0JEoxDfl0208M5oLbnN0c7T9-TXFbLBxeaZoHQvPB5Bqr4dnuvg1XMutwbWfax3gSfQuFwTCRk8FxH5Iuw-YSz40DTHeM_aVxgmbeHyyaVeGehSa7E-FLFiMwQihm2Xrm_8iz5sKktUhjzPzDXX_rg4pRcayaz5YaX99p3m2iGk6zfSY2w1POC6qMigJLacGZOzEsZyLdLWax66FhZMyuyRnGNUPm8NckKtwb4qS7RSwVv-m1qc7tbPuxsDQIC-j0xAgKfmSVZQD137MKq49RV1da3BlJ5x8vYt2uaKKWWV1Po1kASTrgEdcHji4HSgxznH10tBrv6wunnMDdxyXoTWok3XeseXCg3TN5SW3_ZJVc4xIyxA_4cyk6mfWioSy_OEm3ssia3aHC5EVpl18fCk7_Wdc3LhbRtD0OiOJbk6tlc1n0tdRP8tLTkgeanYJE7bLNNRRkgScpjAKi_UmabSe1JIPBwzoJw8Hr1OFhS6MtvU5WbXhdgzRJk-ermno"
              className="flex-1"
            >
              <Button variant="outline" size="sm" className="w-full rounded-xl text-xs">مشرف</Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
