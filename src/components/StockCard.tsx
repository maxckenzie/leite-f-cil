import { Milk } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StockCardProps {
  availableLiters: number;
}

export const StockCard = ({ availableLiters }: StockCardProps) => {
  return (
    <Card className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground border-none shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Milk className="h-5 w-5" />
          Estoque Disponível
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">{availableLiters}L</div>
        <p className="text-sm mt-1 text-primary-foreground/80">de leite em estoque</p>
      </CardContent>
    </Card>
  );
};
