import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { branches, branchStats, orders, products, salesTrend7Days } from '@/data/mockData';
import { DollarSign, TrendingUp, Package, ShoppingCart, AlertTriangle, Truck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

const kpiConfig = [
  { key: 'sales', label: 'Total Sales', icon: DollarSign, format: 'currency' },
  { key: 'profit', label: 'Total Profit', icon: TrendingUp, format: 'currency' },
  { key: 'inventoryValue', label: 'Capital (Inventory)', icon: Package, format: 'currency' },
  { key: 'orders', label: 'Orders', icon: ShoppingCart, format: 'number' },
  { key: 'lowStock', label: 'Low Stock Items', icon: AlertTriangle, format: 'number' },
] as const;

const fmt = (n: number, type: string) => type === 'currency' ? `KES ${n.toLocaleString()}` : n.toLocaleString();

const DashboardPage = () => {
  const [selectedBranch, setSelectedBranch] = useState('all');

  const kpis = useMemo(() => {
    if (selectedBranch === 'all') {
      return Object.values(branchStats).reduce(
        (acc, s) => ({ sales: acc.sales + s.sales, profit: acc.profit + s.profit, inventoryValue: acc.inventoryValue + s.inventoryValue, orders: acc.orders + s.orders, lowStock: acc.lowStock + s.lowStock }),
        { sales: 0, profit: 0, inventoryValue: 0, orders: 0, lowStock: 0 }
      );
    }
    return branchStats[selectedBranch] || { sales: 0, profit: 0, inventoryValue: 0, orders: 0, lowStock: 0 };
  }, [selectedBranch]);

  const deliveriesPending = orders.filter(o => o.status === 'In Transit' || o.status === 'Packed').length;

  const profitByBranch = branches.map(b => ({ name: b.name, profit: branchStats[b.id].profit }));

  const topProducts = products.slice(0, 8).map(p => ({
    name: p.name.length > 18 ? p.name.slice(0, 18) + '…' : p.name,
    revenue: p.sellingPrice * (Object.values(p.stock).reduce((a, b) => a + b, 0)),
  })).sort((a, b) => b.revenue - a.revenue).slice(0, 5);

  const alerts = [
    ...products.filter(p => Object.entries(p.stock).some(([, v]) => v <= 5)).map(p => ({ type: 'Low Stock', message: `${p.name} is low in some branches`, severity: 'warning' as const })),
    ...products.filter(p => new Date(p.expiryDate) < new Date('2025-07-01')).slice(0, 3).map(p => ({ type: 'Expiring Soon', message: `${p.name} expires ${p.expiryDate}`, severity: 'destructive' as const })),
    { type: 'Unpaid Fees', message: `${orders.filter(o => o.paymentStatus === 'Unpaid').length} orders with unpaid parcel fees`, severity: 'warning' as const },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview of your marketplace performance</p>
        </div>
        <Select value={selectedBranch} onValueChange={setSelectedBranch}>
          <SelectTrigger className="w-48"><SelectValue placeholder="All Branches" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Branches</SelectItem>
            {branches.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiConfig.map(k => (
          <Card key={k.key}>
            <CardContent className="pt-4 pb-3 px-4">
              <div className="flex items-center gap-2 mb-1">
                <k.icon className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">{k.label}</span>
              </div>
              <p className="text-lg font-bold">{fmt(kpis[k.key], k.format)}</p>
            </CardContent>
          </Card>
        ))}
        <Card>
          <CardContent className="pt-4 pb-3 px-4">
            <div className="flex items-center gap-2 mb-1">
              <Truck className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Deliveries Pending</span>
            </div>
            <p className="text-lg font-bold">{deliveriesPending}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Sales Trend (7 Days)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={salesTrend7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} />
                <Legend />
                {(selectedBranch === 'all' ? ['Eldoret', 'Bomet', 'Siaya', 'Narok'] : [branches.find(b => b.id === selectedBranch)!.name]).map((name, i) => (
                  <Line key={name} type="monotone" dataKey={name} stroke={['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'][i]} strokeWidth={2} dot={false} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Profit by Branch</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={profitByBranch}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} />
                <Bar dataKey="profit" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Top Products</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={topProducts} layout="vertical">
                <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => `KES ${v.toLocaleString()}`} />
                <Bar dataKey="revenue" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-base">Alerts</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[200px] overflow-auto">
              {alerts.map((a, i) => (
                <div key={i} className="flex items-start gap-3 p-2 rounded-md bg-secondary/50">
                  <Badge variant={a.severity === 'warning' ? 'secondary' : 'destructive'} className="shrink-0 text-xs">{a.type}</Badge>
                  <span className="text-sm">{a.message}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
