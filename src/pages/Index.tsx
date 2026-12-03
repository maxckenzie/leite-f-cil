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

  // Format currency as user types: R$ 0,00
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
      toast({
        title: "Campos incompletos",
        description: "Por favor, informe o valor e o seu nome completo.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitted(true);
    toast({
      title: "Redirecionando para pagamento",
      description: "Aguarde enquanto conectamos com o gateway de Vale-Refeição...",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EA] text-[#40583D]">
      {/* Top bar */}
      <header className="w-full bg-[#40583D] text-white text-xs md:text-sm font-semibold tracking-wider py-2 px-4 text-center uppercase">
        PAGAMENTO ONLINE | BK LANCHES
      </header>

      {/* Cabeçalho */}
      <div className="w-full bg-white border-b border-[#40583D]/10 py-3 px-4 shadow-sm">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#40583D] flex items-center justify-center text-[#F8D979] font-black text-xl shadow-sm">
              BK
            </div>
            <div>
              <h1 className="font-extrabold text-lg leading-tight tracking-tight text-[#40583D]">
                BK LANCHES
              </h1>
              <span className="text-[11px] text-[#40583D]/70 font-medium tracking-wide uppercase">
                Sabor e Qualidade
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs bg-[#F8D979]/30 text-[#40583D] px-2.5 py-1 rounded-full font-medium">
            <Utensils className="w-3.5 h-3.5 text-[#F47B32]" />
            <span>Vale-Refeição</span>
          </div>
        </div>
      </div>

      {/* Apresentação principal */}
      <main className="flex-1 max-w-md w-full mx-auto px-4 py-6 flex flex-col justify-start">
        <div className="text-center mb-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-[#40583D]/10 text-[#40583D] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <span>PAGAMENTO COM VALE-REFEIÇÃO</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#40583D] tracking-tight leading-tight">
            Seu pedido está quase pronto!
          </h2>
          <p className="text-sm text-[#40583D]/80 max-w-xs mx-auto">
            Finalize o pagamento do seu pedido de maneira simples e prática.
          </p>
        </div>

        {/* Área de pagamento */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#40583D]/10 p-5 md:p-6 mb-8">
          <h3 className="text-lg font-bold text-[#40583D] mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#F47B32]" />
            Pagar meu pedido
          </h3>

          {isSubmitted ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto animate-bounce" />
              <div className="space-y-1">
                <h4 className="font-bold text-lg text-[#40583D]">Dados confirmados!</h4>
                <p className="text-sm text-[#40583D]/70">
                  Preparando ambiente seguro para processar o seu Vale-Refeição para <span className="font-semibold">{clientName}</span> no valor de <span className="font-semibold">{amount}</span>.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsSubmitted(false)}
                className="mt-4 border-[#40583D]/20 text-[#40583D] hover:bg-[#F6F3EA]"
              >
                Fazer novo pagamento
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="amount" className="text-xs font-bold uppercase tracking-wider text-[#40583D]/80">
                  Valor do pedido (R$)
                </Label>
                <div className="relative">
                  <Input
                    id="amount"
                    type="text"
                    inputMode="numeric"
                    placeholder="R$ 0,00"
                    value={amount}
                    onChange={handleAmountChange}
                    className="h-12 text-lg font-bold bg-[#F6F3EA]/50 border-[#40583D]/20 focus-visible:ring-[#F47B32] rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="clientName" className="text-xs font-bold uppercase tracking-wider text-[#40583D]/80">
                  Nome completo do cliente
                </Label>
                <Input
                  id="clientName"
                  type="text"
                  placeholder="Digite seu nome completo"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="h-12 bg-[#F6F3EA]/50 border-[#40583D]/20 focus-visible:ring-[#F47B32] rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-[#40583D]/80">
                  Forma de pagamento
                </Label>
                <div className="h-12 px-3.5 bg-[#F6F3EA] rounded-xl border border-[#40583D]/20 flex items-center justify-between text-sm font-medium text-[#40583D]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#F47B32]/10 flex items-center justify-center text-[#F47B32]">
                      <Utensils className="w-4 h-4" />
                    </div>
                    <span>Vale-Refeição (VR / Sodexo / Ticket)</span>
                  </div>
                  <span className="text-xs bg-[#40583D] text-white px-2 py-0.5 rounded font-bold">Ativo</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full h-13 bg-[#F47B32] hover:bg-[#e06a26] text-white font-bold text-base rounded-xl shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2 py-3"
                >
                  <span>Continuar para pagamento</span>
                </Button>
              </div>
            </form>
          )}

          {/* Indicador de segurança */}
          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-[#40583D]/70 font-medium">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Ambiente de pagamento seguro</span>
          </div>
        </div>
      </main>

      {/* Rodapé */}
      <footer className="w-full bg-[#40583D] text-white py-4 px-4 text-center mt-auto">
        <div className="max-w-md mx-auto space-y-1">
          <p className="font-bold tracking-wide text-sm">BK LANCHES</p>
          <p className="text-xs text-white/80 flex items-center justify-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#F8D979]" />
            Precisa de ajuda? Entre em contato conosco.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
