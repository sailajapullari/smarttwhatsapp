import AppLayout from "@/components/AppLayout";
import StatCard from "@/components/StatCard";
import PolicyRow from "@/components/PolicyRow";
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  Cloud,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const recentPolicies = [
  { name: "S3 Log Retention — 90d", provider: "AWS", status: "active" as const, retention: "90 days", lastApplied: "2 hours ago", resources: 142 },
  { name: "Blob Archive Cleanup", provider: "Azure", status: "pending" as const, retention: "180 days", lastApplied: "Pending approval", resources: 87 },
  { name: "GCS Cold Storage TTL", provider: "GCP", status: "active" as const, retention: "365 days", lastApplied: "1 day ago", resources: 53 },
  { name: "EBS Snapshot Expiry", provider: "AWS", status: "expired" as const, retention: "30 days", lastApplied: "15 days ago", resources: 214 },
  { name: "CloudSQL Backup Rotation", provider: "GCP", status: "draft" as const, retention: "60 days", lastApplied: "—", resources: 0 },
];

const recentActivity = [
  { action: "Policy approved", detail: "S3 Log Retention — 90d", user: "sarah.chen@acme.io", time: "2h ago", type: "approval" },
  { action: "Policy created", detail: "Blob Archive Cleanup", user: "james.wu@acme.io", time: "4h ago", type: "create" },
  { action: "Lifecycle applied", detail: "GCS Cold Storage TTL → 53 buckets", user: "system", time: "1d ago", type: "execution" },
  { action: "Approval requested", detail: "EBS Snapshot Expiry renewal", user: "maria.garcia@acme.io", time: "2d ago", type: "pending" },
];

const activityIcons: Record<string, string> = {
  approval: "text-success",
  create: "text-primary",
  execution: "text-primary",
  pending: "text-warning",
};

const Index = () => {
  return (
    <AppLayout>
      <div className="p-8 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Multi-cloud governance overview</p>
          </div>
          <Link to="/policies">
            <Button size="sm" className="gap-2">
              <FileText className="w-3.5 h-3.5" />
              New Policy
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={FileText} label="Active Policies" value={24} change="+3 this week" changeType="positive" />
          <StatCard icon={CheckCircle2} label="Pending Approvals" value={3} change="2 urgent" changeType="negative" />
          <StatCard icon={Cloud} label="Cloud Providers" value={3} change="AWS, Azure, GCP" changeType="neutral" />
          <StatCard icon={AlertTriangle} label="Compliance Score" value="94%" change="+2% from last month" changeType="positive" />
        </div>

        {/* Recent Policies Table */}
        <div className="bg-card border border-border rounded-lg mb-8 animate-slide-in">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="text-sm font-semibold">Recent Policies</h2>
            <Link to="/policies" className="text-xs text-primary hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Policy Name</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Provider</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Retention</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Last Applied</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider text-right">Resources</th>
                </tr>
              </thead>
              <tbody>
                {recentPolicies.map((p) => (
                  <PolicyRow key={p.name} {...p} />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-card border border-border rounded-lg animate-slide-in">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="text-sm font-semibold">Recent Activity</h2>
            <Link to="/audit-logs" className="text-xs text-primary hover:underline flex items-center gap-1">
              Full audit log <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-border/50">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-3.5 hover:bg-secondary/30 transition-colors">
                <div className={`w-1.5 h-1.5 rounded-full ${activityIcons[a.type]} bg-current`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{a.action}</span>
                    <span className="text-muted-foreground"> — {a.detail}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.user}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {a.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
