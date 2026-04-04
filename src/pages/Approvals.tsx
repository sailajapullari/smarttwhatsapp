import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock, User } from "lucide-react";
import { toast } from "sonner";

const pendingApprovals = [
  {
    id: 1,
    policy: "Blob Archive Cleanup",
    provider: "Azure",
    requestedBy: "james.wu@acme.io",
    requestedAt: "4 hours ago",
    retention: "180 days",
    resources: 87,
    reason: "Quarterly compliance cleanup for inactive blob containers",
  },
  {
    id: 2,
    policy: "EBS Snapshot Expiry Renewal",
    provider: "AWS",
    requestedBy: "maria.garcia@acme.io",
    requestedAt: "2 days ago",
    retention: "30 days",
    resources: 214,
    reason: "Renew expired snapshot cleanup policy for cost optimization",
  },
  {
    id: 3,
    policy: "CloudSQL Backup Rotation",
    provider: "GCP",
    requestedBy: "alex.kim@acme.io",
    requestedAt: "3 days ago",
    retention: "60 days",
    resources: 31,
    reason: "New backup rotation policy for production databases",
  },
];

const Approvals = () => {
  const handleApprove = (policy: string) => {
    toast.success(`Approved: ${policy}. Lifecycle rules will be applied.`);
  };

  const handleReject = (policy: string) => {
    toast.error(`Rejected: ${policy}`);
  };

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">Pending Approvals</h1>
          <p className="text-sm text-muted-foreground mt-1">Review and approve policies before they take effect</p>
        </div>

        <div className="space-y-4">
          {pendingApprovals.map((item) => (
            <div
              key={item.id}
              className="bg-card border border-border rounded-lg p-5 hover:border-primary/20 transition-colors animate-slide-in"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-sm font-semibold">{item.policy}</h3>
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider bg-warning/15 text-warning border-warning/20">
                      Pending
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">{item.provider}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{item.reason}</p>
                  <div className="flex items-center gap-5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3 h-3" />
                      {item.requestedBy}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {item.requestedAt}
                    </span>
                    <span className="font-mono">Retention: {item.retention}</span>
                    <span className="font-mono">{item.resources} resources</span>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
                    onClick={() => handleReject(item.policy)}
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Reject
                  </Button>
                  <Button
                    size="sm"
                    className="gap-1.5"
                    onClick={() => handleApprove(item.policy)}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approve
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Approvals;
