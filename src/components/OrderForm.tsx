import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface OrderFormProps {
  onAddOrder: (name: string, address: string, liters: number) => void;
  availableStock: number;
}

export const OrderForm = ({ onAddOrder, availableStock }: OrderFormProps) => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [liters, setLiters] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const litersNum = parseFloat(liters);
    
    if (!name.trim() || !address.trim() || !liters) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }

    if (litersNum <= 0) {
      toast({
        title: "Quantidade inválida",
        description: "A quantidade deve ser maior que zero.",
        variant: "destructive",
      });
      return;
    }

    if (litersNum > availableStock) {
      toast({
        title: "Estoque insuficiente",
        description: `Apenas ${availableStock}L disponíveis em estoque.`,
        variant: "destructive",
      });
      return;
    }

    onAddOrder(name, address, litersNum);
    setName("");
    setAddress("");
    setLiters("");
    
    toast({
      title: "Pedido adicionado!",
      description: `${litersNum}L para ${name}`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Novo Pedido
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome do Cliente</Label>
            <Input
              id="name"
              placeholder="Ex: João Silva"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address">Endereço</Label>
            <Input
              id="address"
              placeholder="Ex: Rua das Flores, 123"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="liters">Quantidade (Litros)</Label>
            <Input
              id="liters"
              type="number"
              step="0.5"
              min="0"
              placeholder="Ex: 5"
              value={liters}
              onChange={(e) => setLiters(e.target.value)}
            />
          </div>
          
          <Button type="submit" className="w-full">
            Adicionar Pedido
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
