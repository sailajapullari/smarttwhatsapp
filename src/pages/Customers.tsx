import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Plus, Users, Upload, FileUp, Search, Trash2 } from "lucide-react";
import Papa from "papaparse";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  tags: string[];
}

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  
  // Single Add form state
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newTags, setNewTags] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("smart_wa_customers");
    if (saved) {
      try {
        setCustomers(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load customers", e);
      }
    }
  }, []);

  // Save to localStorage whenever customers change
  useEffect(() => {
    localStorage.setItem("smart_wa_customers", JSON.stringify(customers));
  }, [customers]);

  const validatePhone = (phone: string) => {
    // Basic validation, allow +91 and 10 digits or just 10 digits and auto-append +91
    const raw = phone.replace(/[^0-9+]/g, '');
    if (raw.startsWith('+91') && raw.length === 13) return raw;
    if (raw.length === 10) return `+91${raw}`;
    return null;
  };

  const handleAddSingle = (e: React.FormEvent) => {
    e.preventDefault();
    const validatedPhone = validatePhone(newPhone);
    if (!validatedPhone) {
      toast.error("Phone number must be a valid 10-digit Indian number");
      return;
    }
    
    const newCustomer: Customer = {
      id: Date.now().toString(),
      name: newName,
      phone: validatedPhone,
      tags: newTags.split(',').map(t => t.trim()).filter(Boolean)
    };
    
    setCustomers([newCustomer, ...customers]);
    setNewName("");
    setNewPhone("");
    setNewTags("");
    toast.success("Customer added successfully");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const imported: Customer[] = [];
        let errors = 0;

        results.data.forEach((row: any) => {
          const name = row.name || row.Name;
          const phone = row.phone || row.Phone;
          const tagsStr = row.tags || row.Tags || "";
          
          if (name && phone) {
            const validPhone = validatePhone(phone);
            if (validPhone) {
              imported.push({
                id: Math.random().toString(),
                name,
                phone: validPhone,
                tags: tagsStr.split(',').map((t: string) => t.trim()).filter(Boolean)
              });
            } else {
              errors++;
            }
          } else {
            errors++;
          }
        });

        if (imported.length > 0) {
          setCustomers(prev => [...imported, ...prev]);
          toast.success(`Imported ${imported.length} customers!`);
        }
        if (errors > 0) {
          toast.error(`${errors} rows failed validation. Check phone numbers.`);
        }
      },
      error: (error) => {
        toast.error("Failed to parse CSV: " + error.message);
      }
    });
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const deleteCustomer = (id: string) => {
    setCustomers(customers.filter(c => c.id !== id));
    toast.success("Customer deleted");
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search) ||
    c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen p-4 pb-24 overflow-y-auto animate-slide-up">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
        <p className="text-sm text-muted-foreground">Manage your customer list and segments.</p>
      </header>

      {/* Add Single Customer */}
      <section className="glass-card p-4 mb-6">
        <h2 className="text-sm font-semibold mb-3 flex items-center">
          <Plus className="w-4 h-4 mr-2" /> Quick Add
        </h2>
        <form onSubmit={handleAddSingle} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input 
              placeholder="Name" 
              value={newName} 
              onChange={e => setNewName(e.target.value)} 
              required
              className="bg-background/50 text-sm"
            />
            <Input 
              placeholder="9876543210" 
              value={newPhone} 
              onChange={e => setNewPhone(e.target.value)} 
              required
              className="bg-background/50 text-sm"
            />
          </div>
          <div className="flex gap-3">
            <Input 
              placeholder="Tags (comma separated)" 
              value={newTags} 
              onChange={e => setNewTags(e.target.value)} 
              className="bg-background/50 text-sm flex-1"
            />
            <Button type="submit" size="sm">Add</Button>
          </div>
        </form>
      </section>

      {/* Bulk Import */}
      <section className="glass-card p-4 mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold flex items-center">
            <Upload className="w-4 h-4 mr-2" /> Bulk Import
          </h2>
          <p className="text-xs text-muted-foreground mt-1">Upload CSV with name, phone, tags columns</p>
        </div>
        <input 
          type="file" 
          accept=".csv" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={handleFileUpload}
        />
        <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
          <FileUp className="w-4 h-4 mr-2" /> Upload
        </Button>
      </section>

      {/* List */}
      <section>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, phone or tag..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 glass"
          />
        </div>

        <div className="space-y-3">
          {filteredCustomers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm glass-card">
              No customers found. Add your first customer above!
            </div>
          ) : (
            filteredCustomers.map(customer => (
              <div key={customer.id} className="glass-card p-3 flex justify-between items-center group">
                <div>
                  <h4 className="text-sm font-medium">{customer.name}</h4>
                  <div className="text-xs text-muted-foreground mt-0.5">{customer.phone}</div>
                  {customer.tags && customer.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {customer.tags.map((tag, i) => (
                        <span key={i} className="px-1.5 py-0.5 bg-primary/10 text-primary rounded text-[10px] uppercase font-semibold tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <Button variant="ghost" size="icon" onClick={() => deleteCustomer(customer.id)} className="text-destructive opacity-80 md:opacity-0 group-hover:opacity-100 transition-opacity">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
