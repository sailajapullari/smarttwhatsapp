import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Plus, BarChart2, Settings } from "lucide-react";

export function BottomNav() {
  const location = useLocation();
  const path = location.pathname;

  if (path === "/auth") return null;

  const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "New", href: "/campaign/new", icon: Plus },
    { name: "Customers", href: "/customers", icon: Users },
    { name: "Analytics", href: "/analytics", icon: BarChart2 },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-slate-100 pb-safe shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
      <div className="flex items-center justify-around h-[68px]">
        {links.map((link) => {
          const isActive = path === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              to={link.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all ${
                isActive ? "text-primary" : "text-[#94A3B8] hover:text-[#475569]"
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[11px] font-medium mt-0.5">{link.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
