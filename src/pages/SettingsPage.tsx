import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';

const SettingsPage = () => {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">Settings</h1>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-base">General</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div><Label>Company Name</Label><Input defaultValue="GreenWorld Marketplace" /></div>
          <div><Label>Support Email</Label><Input defaultValue="support@greenworld.co.ke" /></div>
          <div><Label>Currency</Label><Input defaultValue="KES" disabled /></div>
          <Button className="green-gradient border-0">Save</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-base">Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Low Stock Alerts</p><p className="text-xs text-muted-foreground">Notify when stock falls below threshold</p></div><Switch defaultChecked /></div>
          <Separator />
          <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Order Notifications</p><p className="text-xs text-muted-foreground">Email on new orders</p></div><Switch defaultChecked /></div>
          <Separator />
          <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Expiry Reminders</p><p className="text-xs text-muted-foreground">30/60/90 day expiry alerts</p></div><Switch defaultChecked /></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-base">Inventory Thresholds</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div><Label>Low Stock Threshold</Label><Input type="number" defaultValue="5" /></div>
          <div><Label>Reorder Point</Label><Input type="number" defaultValue="20" /></div>
          <Button className="green-gradient border-0">Update</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
