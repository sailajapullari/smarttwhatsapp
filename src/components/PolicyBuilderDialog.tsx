import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { toast } from "sonner";

interface PolicyBuilderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PolicyBuilderDialog = ({ open, onOpenChange }: PolicyBuilderDialogProps) => {
  const [retention, setRetention] = useState([90]);
  const [requireApproval, setRequireApproval] = useState(true);

  const handleCreate = () => {
    toast.success("Policy created and submitted for approval");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-lg">Create Data Expiry Policy</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Define lifecycle rules that apply across cloud providers.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 mt-2">
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Policy Name</Label>
            <Input placeholder="e.g. S3 Log Retention — 90d" className="bg-secondary border-border" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Cloud Provider</Label>
              <Select>
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue placeholder="Select provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aws">AWS</SelectItem>
                  <SelectItem value="azure">Azure</SelectItem>
                  <SelectItem value="gcp">GCP</SelectItem>
                  <SelectItem value="all">All Providers</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Resource Type</Label>
              <Select>
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="storage">Object Storage</SelectItem>
                  <SelectItem value="snapshots">Snapshots</SelectItem>
                  <SelectItem value="backups">Backups</SelectItem>
                  <SelectItem value="logs">Logs</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Retention Period</Label>
              <span className="text-sm font-mono text-primary">{retention[0]} days</span>
            </div>
            <Slider
              value={retention}
              onValueChange={setRetention}
              max={730}
              min={7}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>7 days</span>
              <span>730 days</span>
            </div>
          </div>

          <div className="flex items-center justify-between py-3 px-4 bg-secondary rounded-lg">
            <div>
              <p className="text-sm font-medium">Require human approval</p>
              <p className="text-xs text-muted-foreground mt-0.5">Policy must be approved before execution</p>
            </div>
            <Switch checked={requireApproval} onCheckedChange={setRequireApproval} />
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={handleCreate}>
              Create Policy
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PolicyBuilderDialog;
