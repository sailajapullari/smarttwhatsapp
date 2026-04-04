import AppLayout from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

const providers = [
  {
    name: "Amazon Web Services",
    short: "AWS",
    status: "connected" as const,
    activePolicies: 12,
    resources: 714,
    regions: ["us-east-1", "eu-west-1", "ap-southeast-1"],
    services: ["S3", "EBS", "DynamoDB", "RDS"],
    lastSync: "2 minutes ago",
  },
  {
    name: "Microsoft Azure",
    short: "Azure",
    status: "connected" as const,
    activePolicies: 6,
    resources: 178,
    regions: ["eastus", "westeurope"],
    services: ["Blob Storage", "Files", "SQL Database"],
    lastSync: "5 minutes ago",
  },
  {
    name: "Google Cloud Platform",
    short: "GCP",
    status: "connected" as const,
    activePolicies: 6,
    resources: 84,
    regions: ["us-central1", "europe-west1"],
    services: ["Cloud Storage", "CloudSQL", "Filestore"],
    lastSync: "8 minutes ago",
  },
];

const statusIcon = {
  connected: <CheckCircle2 className="w-4 h-4 text-success" />,
  warning: <AlertTriangle className="w-4 h-4 text-warning" />,
  disconnected: <XCircle className="w-4 h-4 text-destructive" />,
};

const Providers = () => {
  return (
    <AppLayout>
      <div className="p-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">Cloud Providers</h1>
          <p className="text-sm text-muted-foreground mt-1">Connected providers and lifecycle rule coverage</p>
        </div>

        <div className="grid gap-4">
          {providers.map((p) => (
            <div key={p.short} className="bg-card border border-border rounded-lg p-6 hover:border-primary/20 transition-colors animate-slide-in">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {statusIcon[p.status]}
                  <div>
                    <h3 className="text-base font-semibold">{p.name}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{p.short}</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-success/15 text-success border-success/20 text-[10px] uppercase tracking-wider">
                  Connected
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Active Policies</p>
                  <p className="text-lg font-semibold">{p.activePolicies}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Resources</p>
                  <p className="text-lg font-semibold">{p.resources}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Regions</p>
                  <p className="text-lg font-semibold">{p.regions.length}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Last Sync</p>
                  <p className="text-sm text-muted-foreground">{p.lastSync}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {p.services.map((s) => (
                  <span key={s} className="text-[10px] font-mono px-2 py-1 rounded bg-secondary text-secondary-foreground">
                    {s}
                  </span>
                ))}
                {p.regions.map((r) => (
                  <span key={r} className="text-[10px] font-mono px-2 py-1 rounded bg-muted text-muted-foreground">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Providers;
