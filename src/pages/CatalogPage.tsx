import { products, categories, greenWorldInfo, branches } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Leaf, Package, DollarSign, TrendingUp, Star, BarChart3 } from 'lucide-react';
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';

const CatalogPage = () => {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    (categoryFilter === 'all' || p.category === categoryFilter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalStock = products.reduce((sum, p) => sum + Object.values(p.stock).reduce((a, b) => a + b, 0), 0);
  const totalValue = products.reduce((sum, p) => sum + p.sellingPrice * Object.values(p.stock).reduce((a, b) => a + b, 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
          <Leaf className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{greenWorldInfo.name}</h1>
          <p className="text-sm text-muted-foreground">{greenWorldInfo.tagline}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-4 gap-4">
        <Card><CardContent className="pt-4"><div className="flex items-center gap-2 mb-1"><Package className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Total Products</span></div><p className="text-lg font-bold">{greenWorldInfo.totalProducts}</p></CardContent></Card>
        <Card><CardContent className="pt-4"><div className="flex items-center gap-2 mb-1"><DollarSign className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Total Sales</span></div><p className="text-lg font-bold">KES {greenWorldInfo.totalSales.toLocaleString()}</p></CardContent></Card>
        <Card><CardContent className="pt-4"><div className="flex items-center gap-2 mb-1"><BarChart3 className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Total Stock Units</span></div><p className="text-lg font-bold">{totalStock.toLocaleString()}</p></CardContent></Card>
        <Card><CardContent className="pt-4"><div className="flex items-center gap-2 mb-1"><TrendingUp className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Inventory Value</span></div><p className="text-lg font-bold">KES {totalValue.toLocaleString()}</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base">Product Catalog</CardTitle>
            <div className="flex gap-2">
              <Input placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} className="w-48" />
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Price</TableHead>
                {branches.map(b => <TableHead key={b.id}>{b.name}</TableHead>)}
                <TableHead>Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(p => {
                const total = Object.values(p.stock).reduce((a, b) => a + b, 0);
                const lowStock = Object.values(p.stock).some(s => s < 5);
                return (
                  <TableRow key={p.id}>
                    <TableCell className="text-xs text-muted-foreground font-mono">{p.sku}</TableCell>
                    <TableCell className="font-medium flex items-center gap-1.5">
                      {p.isPackage && <Badge variant="outline" className="text-[10px] px-1">Bundle</Badge>}
                      {p.name}
                    </TableCell>
                    <TableCell><Badge variant="secondary">{p.category}</Badge></TableCell>
                    <TableCell>KES {p.costPrice}</TableCell>
                    <TableCell>KES {p.sellingPrice}</TableCell>
                    {branches.map(b => (
                      <TableCell key={b.id} className={p.stock[b.id as keyof typeof p.stock] < 5 ? 'text-destructive font-semibold' : ''}>
                        {p.stock[b.id as keyof typeof p.stock]}
                      </TableCell>
                    ))}
                    <TableCell className={lowStock ? 'text-destructive font-semibold' : 'font-medium'}>{total}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Categories Breakdown</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {categories.map(cat => {
                const count = products.filter(p => p.category === cat).length;
                return (
                  <div key={cat} className="flex items-center justify-between text-sm">
                    <span>{cat}</span>
                    <Badge variant="secondary">{count} products</Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Low Stock Alerts</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {products.filter(p => Object.values(p.stock).some(s => s < 5)).map(p => (
                <div key={p.id} className="flex items-center justify-between text-sm">
                  <span>{p.name}</span>
                  <Badge variant="destructive" className="text-[10px]">Low Stock</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CatalogPage;
