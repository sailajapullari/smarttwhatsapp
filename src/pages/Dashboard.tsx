import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Send, CheckCircle2, TrendingUp, Plus } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  const [totalCustomers, setTotalCustomers] = useState(0);
  const [totalSent, setTotalSent] = useState(0);
  const [recentCampaigns, setRecentCampaigns] = useState<any[]>([]);

  useEffect(() => {
    const savedCustomers = localStorage.getItem("smart_wa_customers");
    if (savedCustomers) {
      try {
        setTotalCustomers(JSON.parse(savedCustomers).length);
      } catch(e) {}
    }

    const savedSent = localStorage.getItem("smart_wa_total_sent");
    if (savedSent) {
      setTotalSent(parseInt(savedSent));
    } else {
      setTotalSent(0);
    }

    const savedCampaigns = localStorage.getItem("smart_wa_campaigns");
    if (savedCampaigns) {
      try {
        setRecentCampaigns(JSON.parse(savedCampaigns).slice(0, 3));
      } catch(e) {}
    } else {
      setRecentCampaigns([]);
    }
  }, []);

  const stats = [
    { title: "Campaigns", value: recentCampaigns.length, icon: Send, iconColor: "text-green-600", bgColor: "bg-green-50" },
    { title: "Customers", value: totalCustomers, icon: Users, iconColor: "text-blue-500", bgColor: "bg-blue-50" },
    { title: "Messages", value: totalSent.toLocaleString(), icon: MessageCircleSquare, iconColor: "text-amber-500", bgColor: "bg-amber-50" },
    { title: "Delivered", value: totalSent > 0 ? "100%" : "0%", icon: TrendingUp, iconColor: "text-green-500", bgColor: "bg-green-50" },
  ];

  return (
    <div className="min-h-screen p-5 pb-24 max-w-3xl mx-auto animate-slide-up">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-800">Dashboard</h1>
        <p className="text-[13px] text-slate-500 mt-0.5">Welcome back! Here's your overview.</p>
      </header>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="glass-card p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${stat.bgColor}`}>
                <Icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <div className="overflow-hidden">
                <h3 className="text-[22px] font-bold leading-tight text-slate-800">{stat.value}</h3>
                <span className="text-[12px] font-medium text-slate-500 truncate block mt-0.5">{stat.title}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mb-8">
        <Button 
          onClick={() => navigate("/campaign/new")}
          className="flex-1 shadow-sm h-12 bg-primary hover:bg-primary/95 text-[14.5px] rounded-lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Campaign
        </Button>
        <Button 
          variant="outline"
          onClick={() => navigate("/customers")}
          className="flex-1 h-12 border-slate-200 text-[14.5px] rounded-lg text-slate-700 shadow-sm"
        >
          <Users className="w-4 h-4 mr-2" />
          Add Customers
        </Button>
      </div>

      <div>
        <h2 className="text-[17px] font-bold text-slate-800 mb-4">Recent Campaigns</h2>
        
        {recentCampaigns.length > 0 ? (
          <div className="space-y-3">
            {recentCampaigns.map((camp) => (
              <div key={camp.id} className="glass-card p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-[14.5px] text-slate-800">{camp.title}</h4>
                  <p className="text-[12px] text-slate-500 mt-0.5">
                    {camp.date} • Sent to {camp.sentTo || 0} customers
                  </p>
                </div>
                <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[11px] font-bold uppercase tracking-wide border border-transparent">
                  {camp.status}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 text-center flex flex-col items-center justify-center border-dashed border-2 border-slate-200 bg-transparent shadow-none">
            <h3 className="font-semibold text-[15px] text-slate-700">No Campaigns Yet</h3>
            <p className="text-[13px] text-slate-500 mt-1 mb-4">
              Create your first WhatsApp blast!
            </p>
            <Button variant="outline" size="sm" onClick={() => navigate("/campaign/new")}>
              Create Campaign
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

// Temporary icon to match screenshot exactly
function MessageCircleSquare(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  );
}
