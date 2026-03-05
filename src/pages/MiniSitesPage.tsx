import { miniSites, products } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Store, MousePointer, ShoppingCart, Eye } from 'lucide-react';
import { useState } from 'react';

const MiniSitesPage = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const site = miniSites.find(s => s.id === selected);

  if (site) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelected(null)} className="text-sm text-primary hover:underline">← Mini-sites</button>
          <h1 className="text-2xl font-bold">{site.name}</h1>
          <Badge variant={site.status === 'active' ? 'default' : 'secondary'} className={site.status === 'active' ? 'bg-primary/10 text-primary border-0' : ''}>{site.status}</Badge>
        </div>

        <Tabs defaultValue="editor">
          <TabsList><TabsTrigger value="editor">Editor</TabsTrigger><TabsTrigger value="analytics">Analytics</TabsTrigger></TabsList>
          <TabsContent value="editor">
            <Card><CardContent className="pt-4 space-y-4">
              <div><Label>Banner Text</Label><Input defaultValue={site.banner} /></div>
              <div><Label>Promotion</Label><Input defaultValue={site.promotion} /></div>
              <div><Label>Announcement</Label><Input defaultValue={site.announcement} placeholder="Announcement text" /></div>
              <div>
                <Label>Featured Products</Label>
                <div className="flex gap-2 flex-wrap mt-2">
                  {site.featured.map(pid => {
                    const p = products.find(pr => pr.id === pid);
                    return p ? <Badge key={pid} variant="secondary">{p.name}</Badge> : null;
                  })}
                </div>
              </div>
              <Button className="green-gradient border-0">Save Changes</Button>
            </CardContent></Card>
          </TabsContent>
          <TabsContent value="analytics">
            <div className="grid sm:grid-cols-3 gap-4">
              <Card><CardContent className="pt-4"><div className="flex items-center gap-2 mb-1"><MousePointer className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Total Clicks</span></div><p className="text-2xl font-bold">{site.clicks.toLocaleString()}</p></CardContent></Card>
              <Card><CardContent className="pt-4"><div className="flex items-center gap-2 mb-1"><ShoppingCart className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Orders Attributed</span></div><p className="text-2xl font-bold">{site.ordersAttributed}</p></CardContent></Card>
              <Card><CardContent className="pt-4"><div className="flex items-center gap-2 mb-1"><Eye className="h-4 w-4 text-primary" /><span className="text-xs text-muted-foreground">Conversion Rate</span></div><p className="text-2xl font-bold">{((site.ordersAttributed / site.clicks) * 100).toFixed(1)}%</p></CardContent></Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Mini-sites</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {miniSites.map(s => (
          <Card key={s.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelected(s.id)}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2"><Store className="h-4 w-4 text-primary" />{s.name}</CardTitle>
                <Badge variant={s.status === 'active' ? 'default' : 'secondary'} className={s.status === 'active' ? 'bg-primary/10 text-primary border-0 text-xs' : 'text-xs'}>{s.status}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">By {s.owner}</p>
            </CardHeader>
            <CardContent className="text-sm space-y-1">
              <p className="text-muted-foreground">{s.banner}</p>
              <div className="flex justify-between pt-2"><span className="text-muted-foreground">Clicks</span><span className="font-medium">{s.clicks}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Orders</span><span className="font-medium">{s.ordersAttributed}</span></div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MiniSitesPage;
