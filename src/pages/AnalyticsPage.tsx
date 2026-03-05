import { useState } from 'react';
import { branches, branchStats, products, orders } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['hsl(152,60%,36%)', 'hsl(200,70%,50%)', 'hsl(38,92%,50%)', 'hsl(340,65%,47%)'];

const AnalyticsPage = () => {
  const [branchFilter, setBranchFilter] = useState('all');

  const salesByBranch = branches.map(b => ({ name: b.name, sales: branchStats[b.id].sales, profit: branchStats[b.id].profit, capital: branchStats[b.id].inventoryValue }));

  const topProds = products.slice(0, 8).map(p => ({
    name: p.name.length > 20 ? p.name.slice(0, 20) + '…' : p.name,
    revenue: p.sellingPrice * Object.values(p.stock).reduce((a, b) => a + b, 0),
  })).sort((a, b) => b.revenue - a.revenue).slice(0, 6);

  const totalOrders = orders.length;
  const returnedOrders = orders.filter(o => o.status === 'Cancelled').length;
  const deliveredOrders = orders.filter(o => o.status === 'Completed').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <Select value={branchFilter} onValueChange={setBranchFilter}><SelectTrigger className="w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Branches</SelectItem>{branches.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card><CardHeader className="pb-2"><CardTitle className="text-base">Sales by Branch</CardTitle></CardHeader><CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={salesByBranch}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} /><Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} /><Bar dataKey="sales" fill="hsl(var(--chart-1))" radius={[4,4,0,0]} /></BarChart>
          </ResponsiveContainer>
        </CardContent></Card>

        <Card><CardHeader className="pb-2"><CardTitle className="text-base">Profit by Branch</CardTitle></CardHeader><CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={salesByBranch}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} /><Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} /><Bar dataKey="profit" fill="hsl(var(--chart-2))" radius={[4,4,0,0]} /></BarChart>
          </ResponsiveContainer>
        </CardContent></Card>

        <Card><CardHeader className="pb-2"><CardTitle className="text-base">Capital (Inventory Value)</CardTitle></CardHeader><CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart><Pie data={salesByBranch} dataKey="capital" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name}: ${(value/1000).toFixed(0)}k`}>
              {salesByBranch.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie><Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} /><Legend /></PieChart>
          </ResponsiveContainer>
        </CardContent></Card>

        <Card><CardHeader className="pb-2"><CardTitle className="text-base">Top Products by Revenue</CardTitle></CardHeader><CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topProds} layout="vertical"><XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} /><YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 11 }} /><Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} /><Bar dataKey="revenue" fill="hsl(var(--chart-3))" radius={[0,4,4,0]} /></BarChart>
          </ResponsiveContainer>
        </CardContent></Card>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Card><CardContent className="pt-4"><p className="text-sm text-muted-foreground mb-1">Returns Rate</p><p className="text-3xl font-bold">{((returnedOrders / totalOrders) * 100).toFixed(1)}%</p><p className="text-xs text-muted-foreground">{returnedOrders} of {totalOrders} orders</p></CardContent></Card>
        <Card><CardContent className="pt-4"><p className="text-sm text-muted-foreground mb-1">Delivery Success Rate</p><p className="text-3xl font-bold text-primary">{((deliveredOrders / (totalOrders - returnedOrders)) * 100).toFixed(1)}%</p><p className="text-xs text-muted-foreground">{deliveredOrders} completed</p></CardContent></Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;
