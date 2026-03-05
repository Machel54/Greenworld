import { pickupPoints, carriers, parcelFeeRules, orders, branches } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Truck, Receipt, CalendarDays } from 'lucide-react';

const DeliveriesPage = () => {
  const readyForPickup = orders.filter(o => o.status === 'Ready for Pickup');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Deliveries & Pickup</h1>
      <Tabs defaultValue="pickup-points">
        <TabsList className="flex-wrap">
          <TabsTrigger value="pickup-points"><MapPin className="h-3.5 w-3.5 mr-1" />Pickup Points</TabsTrigger>
          <TabsTrigger value="carriers"><Truck className="h-3.5 w-3.5 mr-1" />Carriers</TabsTrigger>
          <TabsTrigger value="fees"><Receipt className="h-3.5 w-3.5 mr-1" />Parcel Fee Rules</TabsTrigger>
          <TabsTrigger value="ready"><CalendarDays className="h-3.5 w-3.5 mr-1" />Ready ({readyForPickup.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pickup-points">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pickupPoints.map(pp => (
              <Card key={pp.id}>
                <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{pp.name}</CardTitle></CardHeader>
                <CardContent className="text-sm space-y-1">
                  <div className="flex justify-between"><span className="text-muted-foreground">Area</span><span>{pp.area}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Branch</span><span>{branches.find(b => b.id === pp.branchId)?.name}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Hours</span><span className="text-xs">{pp.hours}</span></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="carriers">
          <div className="grid sm:grid-cols-3 gap-4">
            {carriers.map(c => (
              <Card key={c.id}>
                <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Truck className="h-4 w-4 text-primary" />{c.name}</CardTitle></CardHeader>
                <CardContent className="text-sm space-y-1">
                  <div className="flex justify-between"><span className="text-muted-foreground">Zones</span><div className="flex gap-1 flex-wrap">{c.zones.map(z => <Badge key={z} variant="secondary" className="text-xs">{z}</Badge>)}</div></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Pricing</span><span>{c.pricingType}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Base Rate</span><span>KES {c.baseRate}</span></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="fees">
          <Card><CardContent className="pt-4">
            <Table>
              <TableHeader><TableRow><TableHead>Rule</TableHead><TableHead>Zone</TableHead><TableHead>Weight</TableHead><TableHead>Fee</TableHead></TableRow></TableHeader>
              <TableBody>{parcelFeeRules.map(r => <TableRow key={r.id}><TableCell className="font-medium">{r.name}</TableCell><TableCell>{r.zone}</TableCell><TableCell>{r.weightBracket}</TableCell><TableCell>KES {r.fee}</TableCell></TableRow>)}</TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="ready">
          <Card><CardContent className="pt-4">
            <Table>
              <TableHeader><TableRow><TableHead>Order</TableHead><TableHead>Customer</TableHead><TableHead>Pickup</TableHead><TableHead>Carrier</TableHead><TableHead>Pickup Code</TableHead></TableRow></TableHeader>
              <TableBody>
                {readyForPickup.map(o => (
                  <TableRow key={o.id}><TableCell className="font-mono font-medium">{o.id}</TableCell><TableCell>{o.customer}</TableCell><TableCell>{o.pickupPoint}</TableCell><TableCell>{o.carrier}</TableCell><TableCell><Badge variant="secondary" className="font-mono">{o.id.slice(-4)}-{Math.floor(Math.random() * 9000 + 1000)}</Badge></TableCell></TableRow>
                ))}
                {readyForPickup.length === 0 && <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No orders ready for pickup</TableCell></TableRow>}
              </TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DeliveriesPage;
