import { useState } from 'react';
import { products, categories, branches } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Search } from 'lucide-react';

const ProductsPage = () => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = products.filter(p =>
    (categoryFilter === 'all' || p.category === categoryFilter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold">Products</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild><Button className="green-gradient border-0"><Plus className="h-4 w-4 mr-1" /> Add Product</Button></DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>Add Product</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Name</Label><Input placeholder="Product name" /></div>
                <div><Label>SKU</Label><Input placeholder="SKU-001" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Category</Label>
                  <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>{categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div><Label>Description</Label>
                  <Input placeholder="Short description" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Cost Price (KES)</Label><Input type="number" placeholder="0" /></div>
                <div><Label>Selling Price (KES)</Label><Input type="number" placeholder="0" /></div>
              </div>
              <div><Label>Description</Label><Input placeholder="Product description" /></div>
              <div className="flex items-center gap-2"><Switch /><Label>This is a package/bundle</Label></div>
              <Button className="w-full green-gradient border-0" onClick={() => setDialogOpen(false)}>Save Product</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search products..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">All Categories</SelectItem>{categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="pt-4 overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead><TableHead>Name</TableHead><TableHead>Category</TableHead>
                <TableHead>Cost</TableHead><TableHead>Price</TableHead>
                {branches.map(b => <TableHead key={b.id}>{b.name}</TableHead>)}
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(p => (
                <TableRow key={p.id}>
                  <TableCell className="text-muted-foreground text-xs font-mono">{p.sku}</TableCell>
                  <TableCell className="font-medium">
                    {p.name}
                    {p.isPackage && <Badge variant="secondary" className="ml-2 text-[10px]">Bundle</Badge>}
                  </TableCell>
                  <TableCell><Badge variant="secondary" className="text-xs">{p.category}</Badge></TableCell>
                  <TableCell>KES {p.costPrice.toLocaleString()}</TableCell>
                  <TableCell>KES {p.sellingPrice.toLocaleString()}</TableCell>
                  {branches.map(b => {
                    const stock = p.stock[b.id as keyof typeof p.stock] || 0;
                    return <TableCell key={b.id} className={stock <= 5 ? 'text-destructive font-semibold' : ''}>{stock}</TableCell>;
                  })}
                  <TableCell><Badge variant={p.status === 'active' ? 'default' : 'secondary'} className={p.status === 'active' ? 'bg-primary/10 text-primary border-0' : ''}>{p.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductsPage;
