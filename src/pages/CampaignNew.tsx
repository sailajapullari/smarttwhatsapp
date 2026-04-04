import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Mic, CheckCircle2, ChevronRight, ChevronLeft, Sparkles, Copy, Send } from "lucide-react";
import { Customer } from "./Customers";

const TONES = [
  { value: "Friendly", label: "😊 Friendly" },
  { value: "Festive", label: "🎉 Festive" },
  { value: "Urgent", label: "⏳ Urgent" },
  { value: "Professional", label: "👔 Professional" },
];
const LANGUAGES = ["English", "Hindi", "Telugu"];

export default function CampaignNew() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [product, setProduct] = useState("");
  const [offer, setOffer] = useState("");
  const [tone, setTone] = useState("Friendly");
  const [language, setLanguage] = useState("English");
  const [generatedMessage, setGeneratedMessage] = useState("");
  
  // Customers Data
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>([]);
  const [sentCount, setSentCount] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("smart_wa_customers");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCustomers(parsed);
        // Default to selecting all
        setSelectedCustomerIds(parsed.map((c: Customer) => c.id));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleVoiceInput = (setter: React.Dispatch<React.SetStateAction<string>>) => {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Voice input not supported in your browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.start();
    toast.info("Listening...");
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setter(prev => prev ? `${prev} ${transcript}` : transcript);
      toast.success("Voice grabbed!");
    };

    recognition.onerror = () => {
      toast.error("Failed to capture voice.");
    };
  };

  const generateMessage = async () => {
    if (!product || !offer) {
      toast.error("Please provide both product and offer details.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-message', {
        body: { product, offer, tone, language }
      });
      
      if (error) throw error;
      if (data && data.message) {
        setGeneratedMessage(data.message);
      }
    } catch (e: any) {
      console.log("Mocking generation because real backend failed:", e.message);
      await new Promise(r => setTimeout(r, 1500));
      let msg = `Hey there! 👋\nAmazing offer on *${product}*! ${offer}.\nHurry up, visit our shop today! ✨`;
      if (language === "Hindi") msg = `नमस्ते! 👋\n*${product}* पर खास ऑफर! ${offer}।\nआज ही हमारी दुकान पर आएं! ✨`;
      if (language === "Telugu") msg = `నమస్కారం! 👋\n*${product}* పై అద్భుతమైన ఆఫర్! ${offer}.\nఈ రోజే మా దుకాణాన్ని సందర్శించండి! ✨`;
      setGeneratedMessage(msg);
    } finally {
      setLoading(false);
      setStep(3); // Jump right to review
    }
  };

  const toggleCustomer = (id: string) => {
    if (selectedCustomerIds.includes(id)) {
      setSelectedCustomerIds(prev => prev.filter(cId => cId !== id));
    } else {
      setSelectedCustomerIds(prev => [...prev, id]);
    }
  };

  const handleFinishCampaign = () => {
    const existingStr = localStorage.getItem("smart_wa_campaigns") || "[]";
    const existing = JSON.parse(existingStr);
    existing.unshift({
      id: Date.now(),
      title: `${product} Offer`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      status: "completed",
      sentTo: sentCount
    });
    localStorage.setItem("smart_wa_campaigns", JSON.stringify(existing));
    
    // Update total messages sent metric statically
    const totalSent = parseInt(localStorage.getItem("smart_wa_total_sent") || "0") + sentCount;
    localStorage.setItem("smart_wa_total_sent", totalSent.toString());

    toast.success("Campaign marked as completed!");
    navigate("/");
  };

  const selectedCustomers = customers.filter(c => selectedCustomerIds.includes(c.id));

  return (
    <div className="min-h-screen p-5 pb-24 max-w-3xl mx-auto animate-slide-up flex flex-col pt-24">
      <div className="flex-1">
        {step === 1 && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 mb-8">Create Campaign</h1>
            
            <div className="space-y-2.5">
              <label className="text-[14.5px] font-medium text-slate-700">Product / Service</label>
              <div className="flex gap-2">
                <Input 
                  value={product} 
                  onChange={e => setProduct(e.target.value)} 
                  placeholder="e.g. Basmati Rice 5kg"
                  className="bg-white border-slate-200 h-12 shadow-sm text-[14.5px] flex-1"
                />
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="h-12 w-12 shrink-0 border-slate-200 bg-white"
                  onClick={() => handleVoiceInput(setProduct)}
                  type="button"
                >
                  <Mic className="h-5 w-5 text-slate-600" />
                </Button>
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-[14.5px] font-medium text-slate-700">Offer / Discount</label>
              <div className="flex gap-2">
                <Input 
                  value={offer} 
                  onChange={e => setOffer(e.target.value)} 
                  placeholder="e.g. 20% off this Diwali"
                  className="bg-white border-slate-200 h-12 shadow-sm text-[14.5px] flex-1"
                />
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="h-12 w-12 shrink-0 border-slate-200 bg-white"
                  onClick={() => handleVoiceInput(setOffer)}
                  type="button"
                >
                  <Mic className="h-5 w-5 text-slate-600" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <label className="text-[14.5px] font-medium text-slate-700">Tone</label>
                <div className="relative">
                  <select 
                    title="Tone"
                    className="flex h-12 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-[14.5px] shadow-sm appearance-none text-slate-800"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                  >
                    {TONES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-[14.5px] font-medium text-slate-700">Language</label>
                <div className="relative">
                  <select 
                    title="Language"
                    className="flex h-12 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-[14.5px] shadow-sm appearance-none text-slate-800"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
              </div>
            </div>

            <Button 
               className="w-full h-14 mt-4 bg-primary hover:bg-primary/95 text-[16px] font-bold shadow-sm rounded-[5px]" 
               onClick={generateMessage}
               disabled={loading}
            >
              {loading ? "Generating..." : <><Sparkles className="mr-2.5 w-5 h-5 fill-white" /> Generate AI Message</>}
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="glass-card p-5 space-y-5 animate-slide-up">
            <h2 className="text-xl font-bold text-slate-800">Review Message</h2>
            
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-200 relative shadow-inner">
              <textarea 
                className="w-full bg-transparent outline-none resize-none min-h-[150px] text-[14.5px] leading-relaxed text-slate-700"
                value={generatedMessage}
                onChange={(e) => setGeneratedMessage(e.target.value)}
              />
              <Button 
                size="icon" 
                variant="ghost" 
                className="absolute top-2 right-2 text-slate-400 hover:text-primary hover:bg-primary/10"
                onClick={() => {
                  navigator.clipboard.writeText(generatedMessage);
                  toast.success("Copied to clipboard!");
                }}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-3 mt-4">
              <label className="text-[14.5px] font-medium flex items-center justify-between text-slate-800">
                <span>Select Customers</span>
                <span className="text-[12px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{selectedCustomerIds.length} selected</span>
              </label>
              <div className="max-h-[220px] overflow-y-auto space-y-2 border border-slate-200 p-2.5 rounded-xl bg-white shadow-sm">
                {customers.length === 0 ? (
                  <div className="text-[13px] text-center text-slate-500 p-5">
                    No customers found. Please add some in the Customers tab first.
                  </div>
                ) : (
                  customers.map(c => (
                    <label key={c.id} className="flex items-center gap-3 text-[14.5px] p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
                      <input 
                        type="checkbox" 
                        checked={selectedCustomerIds.includes(c.id)}
                        onChange={() => toggleCustomer(c.id)}
                        className="rounded border-slate-300 w-4 h-4 text-primary focus:ring-primary"
                      />
                      <span className="flex-1 truncate text-slate-700">{c.name} <span className="text-slate-400">({c.phone})</span></span>
                    </label>
                  ))
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={generateMessage} className="flex-1 h-12 text-[14.5px] border-slate-200 text-slate-700">
                <Sparkles className="mr-2 w-4 h-4" /> Regenerate
              </Button>
              <Button 
                className="flex-[2] h-12 text-[14.5px] bg-primary hover:bg-primary/95 shadow-sm" 
                onClick={() => {
                  if (selectedCustomerIds.length === 0) return toast.error("Select at least 1 customer");
                  setStep(4);
                }}
              >
                Next <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="glass-card p-6 space-y-6 animate-slide-up">
            <div className="text-center mb-2">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Dispatch Campaign</h2>
              <p className="text-[13.5px] text-slate-500 mt-1.5 px-4">
                Click each button below to securely open WhatsApp and send the message individually.
              </p>
            </div>
            
            <div className="max-h-[300px] overflow-y-auto space-y-3 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
              {selectedCustomers.map(c => (
                <div key={c.id} className="p-3 bg-white border border-slate-100 rounded-lg flex items-center justify-between shadow-sm">
                  <div className="truncate flex-1 pr-3">
                    <p className="text-[14px] font-semibold text-slate-800 truncate">{c.name}</p>
                    <p className="text-[12px] text-slate-500 mt-0.5">{c.phone}</p>
                  </div>
                  <a 
                    href={`https://wa.me/${c.phone}?text=${encodeURIComponent(generatedMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSentCount(prev => prev + 1)}
                    className="flex shrink-0 items-center gap-1.5 px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full text-[12.5px] font-bold transition-colors shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send
                  </a>
                </div>
              ))}
            </div>

            <Button 
              variant="outline" 
              className="w-full h-12 border-slate-200 text-slate-700 mt-2 font-medium" 
              onClick={handleFinishCampaign}
            >
              <CheckCircle2 className="mr-2 w-5 h-5 text-green-500" /> Finish & Return to Dashboard
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
