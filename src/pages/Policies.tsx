import AppLayout from "@/components/AppLayout";
import PolicyRow from "@/components/PolicyRow";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import PolicyBuilderDialog from "@/components/PolicyBuilderDialog";

const allPolicies = [
  { name: "S3 Log Retention — 90d", provider: "AWS", status: "active" as const, retention: "90 days", lastApplied: "2 hours ago", resources: 142 },
  { name: "Blob Archive Cleanup", provider: "Azure", status: "pending" as const, retention: "180 days", lastApplied: "Pending approval", resources: 87 },
  { name: "GCS Cold Storage TTL", provider: "GCP", status: "active" as const, retention: "365 days", lastApplied: "1 day ago", resources: 53 },
  { name: "EBS Snapshot Expiry", provider: "AWS", status: "expired" as const, retention: "30 days", lastApplied: "15 days ago", resources: 214 },
  { name: "CloudSQL Backup Rotation", provider: "GCP", status: "draft" as const, retention: "60 days", lastApplied: "—", resources: 0 },
  { name: "DynamoDB TTL Enforcement", provider: "AWS", status: "active" as const, retention: "14 days", lastApplied: "6 hours ago", resources: 38 },
  { name: "Azure Files Lifecycle", provider: "Azure", status: "active" as const, retention: "120 days", lastApplied: "3 days ago", resources: 91 },
  { name: "S3 Glacier Deep Archive", provider: "AWS", status: "active" as const, retention: "730 days", lastApplied: "1 week ago", resources: 320 },
];

const Policies = () => {
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = allPolicies.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.provider.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Data Expiry Policies</h1>
            <p className="text-sm text-muted-foreground mt-1">Create and manage lifecycle rules across providers</p>
          </div>
          <Button size="sm" className="gap-2" onClick={() => setDialogOpen(true)}>
            <Plus className="w-3.5 h-3.5" />
            Create Policy
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search policies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-card border-border"
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-3.5 h-3.5" />
            Filters
          </Button>
        </div>

        <div className="bg-card border border-border rounded-lg">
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
                {filtered.map((p) => (
                  <PolicyRow key={p.name} {...p} />
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-sm text-muted-foreground">No policies match your search.</div>
          )}
        </div>
      </div>

      <PolicyBuilderDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </AppLayout>
  );
};

export default Policies;
