import { useState } from 'react';
import { inventoryMovements, products, branches } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowDownToLine, ArrowUpFromLine, ArrowLeftRight, Wrench } from 'lucide-react';

const movementColors: Record<string, string> = { IN: 'bg-primary/10 text-primary', OUT: 'bg-destructive/10 text-destructive', TRANSFER: 'bg-info/10 text-info', ADJUSTMENT: 'bg-warning/10 text-warning', RETURN: 'bg-chart-5/10 text-chart-5' };

const InventoryPage = () => {
  const [branchFilter, setBranchFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const lowStockProducts = products.flatMap(p =>
    Object.entries(p.stock).filter(([, v]) => v <= 5).map(([bId, v]) => ({
      ...p, branchId: bId, branchName: branches.find(b => b.id === bId)?.name || '', branchStock: v,
    }))
  );

  const expiringProducts = products
    .filter(p => new Date(p.expiryDate) < new Date('2025-09-01'))
    .sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime());

  const filtered = inventoryMovements.filter(m =>
    (branchFilter === 'all' || m.branch === branches.find(b => b.id === branchFilter)?.name) &&
    (typeFilter === 'all' || m.type === typeFilter)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold">Inventory</h1>
        <div className="flex gap-2 flex-wrap">
          {[
            { label: 'Stock In', icon: ArrowDownToLine },
            { label: 'Stock Out', icon: ArrowUpFromLine },
            { label: 'Transfer', icon: ArrowLeftRight },
            { label: 'Adjustment', icon: Wrench },
          ].map(a => (
            <Dialog key={a.label}>
              <DialogTrigger asChild><Button variant="outline" size="sm"><a.icon className="h-3.5 w-3.5 mr-1" />{a.label}</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>{a.label}</DialogTitle></DialogHeader>
                <div className="space-y-4">
                  <div><Label>Product</Label><Select><SelectTrigger><SelectValue placeholder="Select product" /></SelectTrigger><SelectContent>{products.slice(0, 10).map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent></Select></div>
                  <div><Label>Branch</Label><Select><SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger><SelectContent>{branches.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select></div>
                  {a.label === 'Transfer' && <div><Label>To Branch</Label><Select><SelectTrigger><SelectValue placeholder="Destination" /></SelectTrigger><SelectContent>{branches.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select></div>}
                  <div><Label>Quantity</Label><Input type="number" placeholder="0" /></div>
                  <div><Label>Notes</Label><Input placeholder="Optional notes" /></div>
                  <Button className="w-full green-gradient border-0">Submit</Button>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>

      <Tabs defaultValue="ledger">
        <TabsList><TabsTrigger value="ledger">Stock Ledger</TabsTrigger><TabsTrigger value="low">Low Stock ({lowStockProducts.length})</TabsTrigger><TabsTrigger value="expiring">Expiring Soon ({expiringProducts.length})</TabsTrigger></TabsList>

        <TabsContent value="ledger">
          <div className="flex gap-3 mb-4 flex-wrap">
            <Select value={branchFilter} onValueChange={setBranchFilter}><SelectTrigger className="w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Branches</SelectItem>{branches.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}><SelectTrigger className="w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Types</SelectItem>{['IN','OUT','TRANSFER','ADJUSTMENT','RETURN'].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select>
          </div>
          <Card><CardContent className="pt-4 overflow-auto">
            <Table>
              <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Product</TableHead><TableHead>SKU</TableHead><TableHead>Branch</TableHead><TableHead>Type</TableHead><TableHead>Qty</TableHead><TableHead>Ref</TableHead><TableHead>Notes</TableHead></TableRow></TableHeader>
              <TableBody>
                {filtered.map(m => (
                  <TableRow key={m.id}>
                    <TableCell className="text-muted-foreground text-sm">{m.date}</TableCell>
                    <TableCell className="font-medium">{m.product}</TableCell>
                    <TableCell className="text-muted-foreground text-xs font-mono">{m.sku}</TableCell>
                    <TableCell>{m.branch}</TableCell>
                    <TableCell><Badge className={`border-0 ${movementColors[m.type] || ''}`}>{m.type}</Badge></TableCell>
                    <TableCell className={m.qty < 0 ? 'text-destructive' : ''}>{m.qty > 0 ? '+' : ''}{m.qty}</TableCell>
                    <TableCell className="text-xs font-mono text-muted-foreground">{m.reference}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{m.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="low">
          <Card><CardContent className="pt-4 overflow-auto">
            <Table>
              <TableHeader><TableRow><TableHead>Product</TableHead><TableHead>SKU</TableHead><TableHead>Branch</TableHead><TableHead>Stock</TableHead></TableRow></TableHeader>
              <TableBody>
                {lowStockProducts.map((p, i) => (
                  <TableRow key={i}><TableCell className="font-medium">{p.name}</TableCell><TableCell className="text-xs font-mono">{p.sku}</TableCell><TableCell>{p.branchName}</TableCell><TableCell className="text-destructive font-semibold">{p.branchStock}</TableCell></TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="expiring">
          <Card><CardContent className="pt-4 overflow-auto">
            <Table>
              <TableHeader><TableRow><TableHead>Product</TableHead><TableHead>SKU</TableHead><TableHead>Expiry Date</TableHead><TableHead>Total Stock</TableHead></TableRow></TableHeader>
              <TableBody>
                {expiringProducts.map(p => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="text-xs font-mono">{p.sku}</TableCell>
                    <TableCell><Badge variant="destructive" className="text-xs">{p.expiryDate}</Badge></TableCell>
                    <TableCell>{Object.values(p.stock).reduce((a, b) => a + b, 0)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InventoryPage;
