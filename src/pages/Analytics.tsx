import { useEffect, useState } from "react";
import { Send, CheckCircle2, Eye, AlertCircle } from "lucide-react";

export default function Analytics() {
  const [totalSent, setTotalSent] = useState(0);

  useEffect(() => {
    const savedSent = localStorage.getItem("smart_wa_total_sent");
    if (savedSent) {
      setTotalSent(parseInt(savedSent));
    }
  }, []);

  const reports = [
    { name: "Messages Sent", value: totalSent.toString(), icon: Send, color: "text-primary" },
    { name: "Delivered", value: totalSent > 0 ? "100%" : "0%", icon: CheckCircle2, color: "text-primary" },
    { name: "Read", value: "0%", icon: Eye, color: "text-blue-500" },
    { name: "Failed", value: "0", icon: AlertCircle, color: "text-destructive" },
  ];

  return (
    <div className="min-h-screen p-5 pb-24 max-w-3xl mx-auto animate-slide-up">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-800">Analytics</h1>
      </header>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {reports.map((report, idx) => {
          const Icon = report.icon;
          return (
            <div key={idx} className="glass-card p-4 flex flex-col justify-center">
              <Icon className={`w-5 h-5 mb-3 ${report.color}`} />
              <h3 className="text-[22px] font-bold leading-tight text-slate-800">{report.value}</h3>
              <span className="text-[13px] font-medium text-slate-500 mt-1">{report.name}</span>
            </div>
          );
        })}
      </div>

      <div className="glass-card p-5">
        <h3 className="text-[16px] font-bold text-slate-800 mb-5">
          Delivery Funnel
        </h3>
        
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-[13.5px] font-medium text-slate-600 mb-2">
              <span>Total Messages</span>
              <span>{totalSent}</span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: totalSent > 0 ? '100%' : '0%' }}></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-[13.5px] font-medium text-slate-600 mb-2">
              <span>Sent</span>
              <span>{totalSent}</span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: totalSent > 0 ? '100%' : '0%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[13.5px] font-medium text-slate-600 mb-2">
              <span>Delivered</span>
              <span>{totalSent}</span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: totalSent > 0 ? '100%' : '0%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
