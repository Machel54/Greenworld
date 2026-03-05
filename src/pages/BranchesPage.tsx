import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { branches, branchStats, products, orders } from '@/data/mockData';
import { Building2, DollarSign, TrendingUp, Package, ShoppingCart, AlertTriangle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const BranchesPage = () => {
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);
  const branch = branches.find(b => b.id === selectedBranch);

  if (branch) {
    const stats = branchStats[branch.id];
    const branchProducts = products.map(p => ({ ...p, branchStock: p.stock[branch.id as keyof typeof p.stock] || 0 }));
    const branchOrders = orders.filter(o => o.branchId === branch.id);

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedBranch(null)} className="text-sm text-primary hover:underline">← Branches</button>
          <h1 className="text-2xl font-bold">{branch.name}</h1>
          <Badge variant="secondary">{branch.region}</Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'Sales', value: `KES ${stats.sales.toLocaleString()}`, icon: DollarSign },
            { label: 'Profit', value: `KES ${stats.profit.toLocaleString()}`, icon: TrendingUp },
            { label: 'Inventory', value: `KES ${stats.inventoryValue.toLocaleString()}`, icon: Package },
            { label: 'Orders', value: stats.orders.toString(), icon: ShoppingCart },
            { label: 'Low Stock', value: stats.lowStock.toString(), icon: AlertTriangle },
          ].map(k => (
            <Card key={k.label}>
              <CardContent className="pt-4 pb-3 px-4">
                <div className="flex items-center gap-2 mb-1"><k.icon className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">{k.label}</span></div>
                <p className="text-lg font-bold">{k.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="inventory">
          <TabsList><TabsTrigger value="inventory">Inventory</TabsTrigger><TabsTrigger value="orders">Orders</TabsTrigger><TabsTrigger value="staff">Staff</TabsTrigger></TabsList>
          <TabsContent value="inventory">
            <Card>
              <CardContent className="pt-4">
                <Table>
                  <TableHeader><TableRow><TableHead>Product</TableHead><TableHead>SKU</TableHead><TableHead>Stock</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {branchProducts.slice(0, 15).map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.name}</TableCell>
                        <TableCell className="text-muted-foreground">{p.sku}</TableCell>
                        <TableCell>{p.branchStock}</TableCell>
                        <TableCell><Badge variant={p.branchStock <= 5 ? 'destructive' : 'secondary'}>{p.branchStock <= 5 ? 'Low' : 'OK'}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="orders">
            <Card>
              <CardContent className="pt-4">
                <Table>
                  <TableHeader><TableRow><TableHead>Order</TableHead><TableHead>Customer</TableHead><TableHead>Total</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {branchOrders.slice(0, 10).map(o => (
                      <TableRow key={o.id}><TableCell className="font-medium">{o.id}</TableCell><TableCell>{o.customer}</TableCell><TableCell>KES {o.total.toLocaleString()}</TableCell><TableCell><Badge variant="secondary">{o.status}</Badge></TableCell></TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="staff">
            <Card><CardContent className="pt-4"><p className="text-sm text-muted-foreground">Manager: {branch.manager} · Staff: {branch.staff} members</p></CardContent></Card>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Branches</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {branches.map(b => {
          const s = branchStats[b.id];
          return (
            <Card key={b.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedBranch(b.id)}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{b.name}</CardTitle>
                </div>
                <p className="text-xs text-muted-foreground">{b.region}</p>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Sales</span><span className="font-medium">KES {s.sales.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Profit</span><span className="font-medium">KES {s.profit.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Inventory</span><span className="font-medium">KES {s.inventoryValue.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Orders</span><span className="font-medium">{s.orders}</span></div>
                {s.lowStock > 0 && <Badge variant="destructive" className="text-xs">{s.lowStock} low stock items</Badge>}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default BranchesPage;
