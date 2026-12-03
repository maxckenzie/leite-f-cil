import { useState } from "react";
import { Lock, CreditCard, Utensils, CheckCircle2, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [amount, setAmount] = useState("");
  const [clientName, setClientName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    if (!rawValue) {
      setAmount("");
      return;
    }
    const numericValue = Number(rawValue) / 100;
    const formatted = numericValue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
    setAmount(formatted);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !clientName.trim()) {
      toast({ title: "Campos incompletos", description: "Por favor, informe o valor e o seu nome completo.", variant: "destructive" });
      return;
    }
    setIsSubmitted(true);
    toast({ title: "Redirecionando para pagamento", description: "Aguarde enquanto conectamos com o gateway de pagamento..." });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#353535]">
      <header className="w-full bg-[#353535] text-white text-xs md:text-sm font-semibold tracking-wider py-2 px-4 text-center uppercase">
        PAGAMENTO ONLINE | BK LANCHES
      </header>
      <div className="w-full bg-white border-b border-[#F3F3F4] py-3 px-4 shadow-sm">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <h1 className="font-extrabold text-lg leading-tight tracking-tight text-[#353535]">BK LANCHES</h1>
          <div className="flex items-center gap-1 bg-[#F0A202] text-[#353535] px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide">
            <Utensils className="w-2.5 h-2.5" />
            <span>Vale-Refeição</span>
          </div>
        </div>
      </div>
      <main className="flex-1 max-w-md w-full mx-auto px-4 py-10 flex flex-col justify-start">
        <div className="text-center mb-8 space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#353535] tracking-tight leading-tight">Seu pedido está quase pronto!</h2>
          <p className="text-sm text-[#848C8E] max-w-xs mx-auto">Finalize o pagamento do seu pedido.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-[#F3F3F4] p-5 md:p-6 mb-8">
          <h3 className="text-lg font-bold text-[#353535] mb-4 pb-2 border-b border-[#F3F3F4] flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#B3001B]" />
            Pagar meu pedido
          </h3>
          {isSubmitted ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[#B3001B] mx-auto animate-bounce" />
              <div className="space-y-1">
                <h4 className="font-bold text-lg text-[#353535]">Dados confirmados!</h4>
                <p className="text-sm text-[#848C8E]">Preparando ambiente seguro para processar o pagamento para <span className="font-semibold">{clientName}</span> no valor de <span className="font-semibold">{amount}</span>.</p>
              </div>
              <Button variant="outline" onClick={() => setIsSubmitted(false)} className="mt-4 border-[#848C8E] text-[#353535] hover:bg-[#F3F3F4]">Fazer novo pagamento</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="amount" className="text-xs font-bold uppercase tracking-wider text-[#848C8E]">Valor do pedido (R$)</Label>
                <Input id="amount" type="text" inputMode="numeric" placeholder="R$ 0,00" value={amount} onChange={handleAmountChange} className="h-12 text-lg font-bold bg-[#F3F3F4] border-[#F3F3F4] focus-visible:ring-[#B3001B] rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="clientName" className="text-xs font-bold uppercase tracking-wider text-[#848C8E]">Nome completo do cliente</Label>
                <Input id="clientName" type="text" placeholder="Digite seu nome completo" value={clientName} onChange={(e) => setClientName(e.target.value.toUpperCase())} className="h-12 bg-[#F3F3F4] border-[#F3F3F4] focus-visible:ring-[#B3001B] rounded-xl uppercase" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-[#848C8E]">Forma de Pagamento</Label>
                <div className="flex items-center justify-between p-3 bg-[#F3F3F4] border border-[#F3F3F4] rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg border border-[#F3F3F4]"><Utensils className="w-4 h-4 text-[#353535]" /></div>
                    <span className="text-sm font-semibold text-[#353535]">Vale-Refeição</span>
                  </div>
                  <span className="text-[10px] font-bold bg-[#F3F3F4] text-[#848C8E] px-2 py-0.5 rounded-full uppercase">Ativo</span>
                </div>
              </div>
              <div className="pt-2">
                <Button type="submit" className="w-full h-13 bg-[#B3001B] hover:bg-[#8a0015] text-white font-bold text-base rounded-xl shadow-md transition-all active:scale-[0.99]">Continuar para pagamento</Button>
              </div>
            </form>
          )}
          <div className="mt-5 pt-4 border-t border-[#F3F3F4] flex items-center justify-center gap-2 text-xs text-[#848C8E] font-medium">
            <Lock className="w-3.5 h-3.5 text-[#B3001B]" />
            <span>Ambiente de pagamento seguro</span>
          </div>
        </div>
      </main>
      <footer className="w-full bg-[#353535] text-white py-4 px-4 text-center mt-auto">
        <div className="max-w-md mx-auto space-y-1">
          <p className="font-bold tracking-wide text-sm">BK LANCHES</p>
          <p className="text-xs text-white/80 flex items-center justify-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#F0A202]" />
            Precisa de ajuda? Entre em contato conosco.
          </p>
        </div>
      </footer>
    </div>
  );
};
export default Index;