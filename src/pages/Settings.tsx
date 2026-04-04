import { Button } from "@/components/ui/button";
import { LogOut, Database, Download, Trash2, Store } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

export default function Settings() {
  const navigate = useNavigate();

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
    <div className="min-h-screen p-5 pb-24 max-w-3xl mx-auto animate-slide-up space-y-5">
      <div className="bg-primary rounded-[1rem] p-6 text-white shadow-sm mt-2">
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-[17px] font-bold text-slate-800 mb-6 flex items-center">
          <Store className="w-5 h-5 mr-2 text-slate-700" />
          Shop Profile
        </h2>
        
        <div className="space-y-4">
          <Input defaultValue="aa" className="h-11 bg-white border-slate-200 text-sm focus-visible:ring-primary shadow-sm" />
          <Input defaultValue="saai" className="h-11 bg-white border-slate-200 text-sm focus-visible:ring-primary shadow-sm" />
          <Input defaultValue="6301919018" className="h-11 bg-white border-slate-200 text-sm focus-visible:ring-primary shadow-sm" />
          
          <div className="relative">
            <select className="flex h-11 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none">
              <option>Clothing Store</option>
              <option>Kirana Store</option>
              <option>Electronics</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
          
          <Button className="w-full h-11 bg-primary hover:bg-primary/95 text-[15px] font-medium shadow-sm mt-2">
            Save Profile
          </Button>
        </div>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-[17px] font-bold text-slate-800 mb-5 flex items-center">
          <Database className="w-5 h-5 mr-2 text-slate-700" />
          App Data
        </h2>
        <div className="space-y-3">
          <Button variant="outline" className="w-full h-11 bg-white text-slate-700 border-slate-200 shadow-sm font-medium" onClick={() => {
            const data = {
              customers: JSON.parse(localStorage.getItem("smart_wa_customers") || "[]"),
              campaigns: JSON.parse(localStorage.getItem("smart_wa_campaigns") || "[]"),
              totalSent: localStorage.getItem("smart_wa_total_sent") || "0",
            };
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "smart_wa_export.json";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            toast.success("Data exported successfully!");
          }}>
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>

          <Button variant="outline" className="w-full h-11 text-destructive hover:text-destructive hover:bg-destructive/5 border-destructive/30 shadow-sm font-medium" onClick={() => {
            if (window.confirm("Are you sure? This will wipe all campaigns and customers from your browser!")) {
              localStorage.removeItem("smart_wa_customers");
              localStorage.removeItem("smart_wa_campaigns");
              localStorage.removeItem("smart_wa_total_sent");
              toast.success("All local data wiped entirely!");
              setTimeout(() => window.location.reload(), 500);
            }
          }}>
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All Data
          </Button>
        </div>
      </div>

      <Button variant="ghost" className="w-full text-slate-500 hover:text-slate-800" onClick={handleLogout}>
        <LogOut className="w-4 h-4 mr-2" />
        Log Out
      </Button>
    </div>
  );
}
