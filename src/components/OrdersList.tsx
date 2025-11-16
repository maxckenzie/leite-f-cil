import { MapPin, User, Droplet, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Order {
  id: string;
  name: string;
  address: string;
  liters: number;
}

interface OrdersListProps {
  orders: Order[];
  onDeleteOrder: (id: string) => void;
}

export const OrdersList = ({ orders, onDeleteOrder }: OrdersListProps) => {
  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          <Droplet className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Nenhum pedido cadastrado ainda.</p>
          <p className="text-sm mt-1">Adicione seu primeiro pedido acima!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold mb-4">Pedidos Ativos ({orders.length})</h3>
      {orders.map((order) => (
        <Card key={order.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-primary" />
                  <span className="font-medium">{order.name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{order.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplet className="h-4 w-4 text-secondary" />
                  <span className="font-semibold text-secondary">{order.liters}L</span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDeleteOrder(order.id)}
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
