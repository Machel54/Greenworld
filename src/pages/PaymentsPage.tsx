import { orders } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const PaymentsPage = () => {
  const methods = ['M-Pesa', 'Card', 'PayPal', 'Cash'];
  const unpaidOrders = orders.filter(o => o.paymentStatus === 'Unpaid');
  const paidOrders = orders.filter(o => o.paymentStatus === 'Paid');
  const totalPaid = paidOrders.reduce((s, o) => s + o.total, 0);
  const totalUnpaid = unpaidOrders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Payments</h1>

      <div className="grid sm:grid-cols-4 gap-4">
        {methods.map(m => {
          const count = orders.filter(o => o.paymentMethod === m).length;
          const total = orders.filter(o => o.paymentMethod === m && o.paymentStatus === 'Paid').reduce((s, o) => s + o.total, 0);
          return (
            <Card key={m}><CardContent className="pt-4 pb-3"><p className="text-sm font-medium">{m}</p><p className="text-lg font-bold">KES {total.toLocaleString()}</p><p className="text-xs text-muted-foreground">{count} transactions</p></CardContent></Card>
          );
        })}
      </div>

      <Tabs defaultValue="parcel-fees">
        <TabsList><TabsTrigger value="parcel-fees">Parcel Fee Payments</TabsTrigger><TabsTrigger value="reconciliation">Reconciliation</TabsTrigger></TabsList>
        <TabsContent value="parcel-fees">
          <Card><CardContent className="pt-4 overflow-auto">
            <Table>
              <TableHeader><TableRow><TableHead>Order</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead><TableHead>Method</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
              <TableBody>
                {orders.slice(0, 20).map(o => (
                  <TableRow key={o.id}><TableCell className="font-mono">{o.id}</TableCell><TableCell>KES {o.parcelFee}</TableCell><TableCell><Badge variant={o.paymentStatus === 'Paid' ? 'default' : 'destructive'} className={o.paymentStatus === 'Paid' ? 'bg-primary/10 text-primary border-0' : ''}>{o.paymentStatus}</Badge></TableCell><TableCell>{o.paymentMethod}</TableCell><TableCell className="text-muted-foreground">{o.date}</TableCell></TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="reconciliation">
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Card><CardContent className="pt-4"><p className="text-sm text-muted-foreground">Total Paid</p><p className="text-2xl font-bold text-primary">KES {totalPaid.toLocaleString()}</p></CardContent></Card>
            <Card><CardContent className="pt-4"><p className="text-sm text-muted-foreground">Total Unpaid</p><p className="text-2xl font-bold text-destructive">KES {totalUnpaid.toLocaleString()}</p></CardContent></Card>
          </div>
          <Card><CardHeader className="pb-2"><CardTitle className="text-base">Unpaid Orders</CardTitle></CardHeader><CardContent className="overflow-auto">
            <Table>
              <TableHeader><TableRow><TableHead>Order</TableHead><TableHead>Customer</TableHead><TableHead>Amount</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
              <TableBody>{unpaidOrders.map(o => <TableRow key={o.id}><TableCell className="font-mono">{o.id}</TableCell><TableCell>{o.customer}</TableCell><TableCell>KES {o.total.toLocaleString()}</TableCell><TableCell className="text-muted-foreground">{o.date}</TableCell></TableRow>)}</TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PaymentsPage;
