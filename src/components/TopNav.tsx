import { useLocation, useNavigate } from "react-router-dom";
import { LogOut, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

export function TopNav() {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/auth") return null;

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem("isAuth");
    localStorage.removeItem("userEmail");
    toast.success("Logged out successfully");
    navigate("/auth");
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-sm dark:bg-slate-950/90 dark:border-slate-800 border-b border-slate-100 h-16 flex items-center justify-between px-4 sm:px-6 shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition-colors duration-300">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-sm shadow-primary/20">
          <MessageCircle className="w-5 h-5 text-white fill-white" />
        </div>
        <span className="font-bold text-[1.1rem] tracking-tight text-slate-900 dark:text-slate-100">SmartWhatsApp</span>
      </div>
      <button onClick={handleLogout} className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white p-2 rounded-lg transition-colors">
        <LogOut className="w-5 h-5" strokeWidth={2} />
      </button>
    </div>
  );
}
