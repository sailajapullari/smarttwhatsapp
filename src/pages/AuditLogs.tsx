import AppLayout from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const logs = [
  { timestamp: "2025-02-14 10:32:01", action: "policy.approved", actor: "sarah.chen@acme.io", resource: "S3 Log Retention — 90d", provider: "AWS", severity: "info" },
  { timestamp: "2025-02-14 10:30:15", action: "lifecycle.applied", actor: "system", resource: "142 S3 buckets", provider: "AWS", severity: "info" },
  { timestamp: "2025-02-14 06:45:00", action: "policy.created", actor: "james.wu@acme.io", resource: "Blob Archive Cleanup", provider: "Azure", severity: "info" },
  { timestamp: "2025-02-13 18:12:33", action: "approval.requested", actor: "maria.garcia@acme.io", resource: "EBS Snapshot Expiry", provider: "AWS", severity: "warning" },
  { timestamp: "2025-02-13 09:00:00", action: "lifecycle.applied", actor: "system", resource: "53 GCS buckets", provider: "GCP", severity: "info" },
  { timestamp: "2025-02-12 14:22:10", action: "policy.rejected", actor: "admin@acme.io", resource: "DynamoDB TTL Override", provider: "AWS", severity: "error" },
  { timestamp: "2025-02-12 11:05:44", action: "compliance.scan", actor: "system", resource: "All providers", provider: "Multi", severity: "info" },
  { timestamp: "2025-02-11 16:30:00", action: "policy.expired", actor: "system", resource: "EBS Snapshot Expiry", provider: "AWS", severity: "warning" },
  { timestamp: "2025-02-11 09:15:22", action: "policy.updated", actor: "alex.kim@acme.io", resource: "Azure Files Lifecycle", provider: "Azure", severity: "info" },
  { timestamp: "2025-02-10 08:00:00", action: "lifecycle.applied", actor: "system", resource: "91 Azure file shares", provider: "Azure", severity: "info" },
];

const severityStyles: Record<string, string> = {
  info: "bg-primary/15 text-primary border-primary/20",
  warning: "bg-warning/15 text-warning border-warning/20",
  error: "bg-destructive/15 text-destructive border-destructive/20",
};

const AuditLogs = () => {
  const [search, setSearch] = useState("");

  const filtered = logs.filter(
    (l) =>
      l.action.includes(search.toLowerCase()) ||
      l.actor.includes(search.toLowerCase()) ||
      l.resource.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Audit Logs</h1>
            <p className="text-sm text-muted-foreground mt-1">Compliance-ready activity trail across all providers</p>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </Button>
        </div>

        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>

        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Timestamp</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Action</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Actor</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Resource</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Provider</th>
                  <th className="py-2.5 px-4 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Severity</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((log, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4 text-xs font-mono text-muted-foreground">{log.timestamp}</td>
                    <td className="py-3 px-4 text-sm font-mono">{log.action}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{log.actor}</td>
                    <td className="py-3 px-4 text-sm">{log.resource}</td>
                    <td className="py-3 px-4 text-sm font-mono text-muted-foreground">{log.provider}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={`text-[10px] uppercase tracking-wider ${severityStyles[log.severity]}`}>
                        {log.severity}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default AuditLogs;
