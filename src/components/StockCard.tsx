import { useState } from "react";
import { Milk, Pencil, Check, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

interface StockCardProps {
  availableLiters: number;
  onUpdateStock: (newStock: number) => void;
}

export const StockCard = ({ availableLiters, onUpdateStock }: StockCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState("");

  const handleEdit = () => {
    setEditValue(availableLiters.toString());
    setIsEditing(true);
  };

  const handleSave = () => {
    const newStock = parseInt(editValue);
    
    if (isNaN(newStock) || editValue.trim() === "") {
      toast({
        title: "Erro",
        description: "Digite um valor válido para o estoque",
        variant: "destructive",
      });
      return;
    }

    if (newStock < 0) {
      toast({
        title: "Erro",
        description: "O estoque não pode ser negativo",
        variant: "destructive",
      });
      return;
    }

    onUpdateStock(newStock);
    setIsEditing(false);
    toast({
      title: "Sucesso",
      description: "Estoque atualizado com sucesso!",
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditValue("");
  };

  return (
    <Card className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground border-none shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Milk className="h-5 w-5" />
          Estoque Disponível
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-3">
            <Input
              type="number"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="text-2xl font-bold h-14 bg-background/20 border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50"
              placeholder="Digite a quantidade"
              min="0"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                size="sm"
                className="flex-1 bg-background/20 hover:bg-background/30 text-primary-foreground"
              >
                <Check className="h-4 w-4 mr-1" />
                Salvar
              </Button>
              <Button
                onClick={handleCancel}
                size="sm"
                variant="outline"
                className="flex-1 border-primary-foreground/30 text-primary-foreground hover:bg-background/20"
              >
                <X className="h-4 w-4 mr-1" />
                Cancelar
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-end justify-between">
            <div>
              <div className="text-4xl font-bold">{availableLiters}L</div>
              <p className="text-sm mt-1 text-primary-foreground/80">de leite em estoque</p>
            </div>
            <Button
              onClick={handleEdit}
              size="icon"
              variant="ghost"
              className="hover:bg-background/20 text-primary-foreground"
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
