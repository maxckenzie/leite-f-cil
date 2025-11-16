import { useState } from "react";
import { Milk } from "lucide-react";
import { StockCard } from "@/components/StockCard";
import { OrderForm } from "@/components/OrderForm";
import { OrdersList } from "@/components/OrdersList";

interface Order {
  id: string;
  name: string;
  address: string;
  liters: number;
}

const Index = () => {
  const [stock, setStock] = useState(100);
  const [orders, setOrders] = useState<Order[]>([]);

  const handleAddOrder = (name: string, address: string, liters: number) => {
    const newOrder: Order = {
      id: Date.now().toString(),
      name,
      address,
      liters,
    };
    setOrders([newOrder, ...orders]);
    setStock(stock - liters);
  };

  const handleDeleteOrder = (id: string) => {
    const order = orders.find(o => o.id === id);
    if (order) {
      setStock(stock + order.liters);
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  const handleUpdateStock = (newStock: number) => {
    setStock(newStock);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <Milk className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gestão de Vendas</h1>
              <p className="text-sm text-muted-foreground">Controle seu estoque de leite</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-6">
              <StockCard availableLiters={stock} onUpdateStock={handleUpdateStock} />
              <OrderForm onAddOrder={handleAddOrder} availableStock={stock} />
            </div>
          </div>
          
          <div className="md:col-span-1 lg:col-span-2">
            <OrdersList orders={orders} onDeleteOrder={handleDeleteOrder} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
