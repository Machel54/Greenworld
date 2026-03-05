import { useState } from 'react';
import { orders, branches } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, ArrowLeft, QrCode, UserPlus } from 'lucide-react';

const statusColors: Record<string, string> = {
  Pending: 'bg-warning/10 text-warning border-0',
  Paid: 'bg-info/10 text-info border-0',
  Packed: 'bg-accent text-accent-foreground border-0',
  'In Transit': 'bg-chart-5/10 text-chart-5 border-0',
  'Ready for Pickup': 'bg-primary/10 text-primary border-0',
  Completed: 'bg-success/10 text-success border-0',
  Cancelled: 'bg-destructive/10 text-destructive border-0',
};

const timeline = ['Pending', 'Paid', 'Packed', 'In Transit', 'Ready for Pickup', 'Completed'];

const OrdersPage = () => {
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const order = orders.find(o => o.id === selectedOrder);

  if (order) {
    const currentStep = timeline.indexOf(order.status);
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedOrder(null)} className="text-sm text-primary hover:underline flex items-center gap-1"><ArrowLeft className="h-3.5 w-3.5" /> Orders</button>
          <h1 className="text-2xl font-bold">{order.id}</h1>
          <Badge className={statusColors[order.status]}>{order.status}</Badge>
        </div>

        <Card>
          <CardContent className="pt-6">
            <h3 className="text-sm font-semibold mb-4">Order Timeline</h3>
            <div className="flex items-center gap-1">
              {timeline.map((step, i) => (
                <div key={step} className="flex-1 flex flex-col items-center">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${i <= currentStep ? 'green-gradient text-primary-foreground' : 'bg-secondary text-muted-foreground'}`}>{i + 1}</div>
                  <span className={`text-[10px] mt-1 text-center ${i <= currentStep ? 'text-primary font-medium' : 'text-muted-foreground'}`}>{step}</span>
                  {i < timeline.length - 1 && <div className="hidden" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="pt-4 space-y-3">
              <h3 className="font-semibold text-sm">Order Details</h3>
              <div className="text-sm space-y-2">
                <div className="flex justify-between"><span className="text-muted-foreground">Customer</span><span>{order.customer}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Branch</span><span>{order.branchName}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span>{order.date}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Payment</span><Badge variant="secondary" className="text-xs">{order.paymentStatus} · {order.paymentMethod}</Badge></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Carrier</span><span>{order.carrier}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Pickup Point</span><span>{order.pickupPoint}</span></div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 space-y-3">
              <h3 className="font-semibold text-sm">Items</h3>
              <Table>
                <TableHeader><TableRow><TableHead>Product</TableHead><TableHead>Qty</TableHead><TableHead>Price</TableHead><TableHead>Total</TableHead></TableRow></TableHeader>
                <TableBody>
                  {order.items.map((it, i) => <TableRow key={i}><TableCell className="text-sm">{it.name}</TableCell><TableCell>{it.qty}</TableCell><TableCell>KES {it.price.toLocaleString()}</TableCell><TableCell className="font-medium">KES {it.total.toLocaleString()}</TableCell></TableRow>)}
                </TableBody>
              </Table>
              <div className="border-t pt-2 space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>KES {order.subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Parcel Fee</span><span>KES {order.parcelFee.toLocaleString()}</span></div>
                <div className="flex justify-between font-bold"><span>Total</span><span>KES {order.total.toLocaleString()}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-3">
          <Button variant="outline"><UserPlus className="h-4 w-4 mr-1" /> Assign Carrier</Button>
          <Button variant="outline"><QrCode className="h-4 w-4 mr-1" /> Generate Pickup Code</Button>
        </div>
      </div>
    );
  }

  const filtered = orders.filter(o =>
    (branchFilter === 'all' || o.branchId === branchFilter) &&
    (statusFilter === 'all' || o.status === statusFilter) &&
    (o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Orders</h1>
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search orders..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} /></div>
        <Select value={branchFilter} onValueChange={setBranchFilter}><SelectTrigger className="w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Branches</SelectItem>{branches.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="w-40"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Statuses</SelectItem>{['Pending','Paid','Packed','In Transit','Ready for Pickup','Completed','Cancelled'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
      </div>
      <Card><CardContent className="pt-4 overflow-auto">
        <Table>
          <TableHeader><TableRow><TableHead>Order ID</TableHead><TableHead>Customer</TableHead><TableHead>Branch</TableHead><TableHead>Total</TableHead><TableHead>Parcel Fee</TableHead><TableHead>Payment</TableHead><TableHead>Status</TableHead><TableHead>Carrier</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
          <TableBody>
            {filtered.map(o => (
              <TableRow key={o.id} className="cursor-pointer hover:bg-secondary/50" onClick={() => setSelectedOrder(o.id)}>
                <TableCell className="font-medium font-mono text-sm">{o.id}</TableCell>
                <TableCell>{o.customer}</TableCell>
                <TableCell>{o.branchName}</TableCell>
                <TableCell>KES {o.total.toLocaleString()}</TableCell>
                <TableCell>KES {o.parcelFee}</TableCell>
                <TableCell><Badge variant={o.paymentStatus === 'Paid' ? 'default' : 'destructive'} className={o.paymentStatus === 'Paid' ? 'bg-primary/10 text-primary border-0' : ''}>{o.paymentStatus}</Badge></TableCell>
                <TableCell><Badge className={statusColors[o.status]}>{o.status}</Badge></TableCell>
                <TableCell className="text-sm">{o.carrier}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent></Card>
    </div>
  );
};

export default OrdersPage;
