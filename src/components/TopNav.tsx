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
    <div className="fixed top-0 left-0 w-full z-50 bg-white border-b border-slate-100 h-16 flex items-center justify-between px-4 sm:px-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-sm">
          <MessageCircle className="w-5 h-5 text-white fill-white" />
        </div>
        <span className="font-bold text-[1.1rem] tracking-tight">SmartWhatsApp</span>
      </div>
      <button onClick={handleLogout} className="text-[#64748B] hover:text-slate-800 p-2">
        <LogOut className="w-5 h-5" strokeWidth={2} />
      </button>
    </div>
  );
}
