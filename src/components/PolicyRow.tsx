import { Badge } from "@/components/ui/badge";

type Status = "active" | "pending" | "expired" | "draft";

interface PolicyRowProps {
  name: string;
  provider: string;
  status: Status;
  retention: string;
  lastApplied: string;
  resources: number;
}

const statusStyles: Record<Status, string> = {
  active: "bg-success/15 text-success border-success/20",
  pending: "bg-warning/15 text-warning border-warning/20",
  expired: "bg-destructive/15 text-destructive border-destructive/20",
  draft: "bg-muted text-muted-foreground border-border",
};

const providerColors: Record<string, string> = {
  AWS: "text-warning",
  Azure: "text-blue-400",
  GCP: "text-red-400",
};

const PolicyRow = ({ name, provider, status, retention, lastApplied, resources }: PolicyRowProps) => (
  <tr className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
    <td className="py-3 px-4">
      <span className="font-medium text-sm">{name}</span>
    </td>
    <td className="py-3 px-4">
      <span className={`text-sm font-mono ${providerColors[provider] || "text-muted-foreground"}`}>
        {provider}
      </span>
    </td>
    <td className="py-3 px-4">
      <Badge variant="outline" className={`text-[10px] uppercase tracking-wider font-medium ${statusStyles[status]}`}>
        {status}
      </Badge>
    </td>
    <td className="py-3 px-4 text-sm text-muted-foreground font-mono">{retention}</td>
    <td className="py-3 px-4 text-sm text-muted-foreground">{lastApplied}</td>
    <td className="py-3 px-4 text-sm text-muted-foreground text-right">{resources}</td>
  </tr>
);

export default PolicyRow;
