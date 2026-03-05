import { useState } from 'react';
import { users, rolePermissions } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Check, X, Minus } from 'lucide-react';

const roleBadgeColors: Record<string, string> = {
  Admin: 'bg-primary/10 text-primary border-0',
  'Branch Manager': 'bg-info/10 text-info border-0',
  Vendor: 'bg-warning/10 text-warning border-0',
  'Mini-site Owner': 'bg-chart-5/10 text-chart-5 border-0',
  Customer: 'bg-secondary text-secondary-foreground border-0',
};

const permissionKeys = ['dashboard', 'branches', 'products', 'inventory', 'orders', 'deliveries', 'payments', 'reviews', 'vendors', 'miniSites', 'analytics', 'users', 'settings'] as const;

const UsersPage = () => {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Users & Roles</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild><Button className="green-gradient border-0"><Plus className="h-4 w-4 mr-1" /> Add User</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add User</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Name</Label><Input placeholder="Full name" /></div>
              <div><Label>Email</Label><Input type="email" placeholder="email@example.com" /></div>
              <div><Label>Role</Label><Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger><SelectContent>{Object.keys(rolePermissions).map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent></Select></div>
              <div><Label>Branch</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="Eldoret">Eldoret</SelectItem><SelectItem value="Bomet">Bomet</SelectItem><SelectItem value="Siaya">Siaya</SelectItem><SelectItem value="Narok">Narok</SelectItem></SelectContent></Select></div>
              <Button className="w-full green-gradient border-0" onClick={() => setDialogOpen(false)}>Create User</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card><CardContent className="pt-4 overflow-auto">
        <Table>
          <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead><TableHead>Branch</TableHead><TableHead>Status</TableHead><TableHead>Last Login</TableHead></TableRow></TableHeader>
          <TableBody>
            {users.map(u => (
              <TableRow key={u.id}>
                <TableCell className="font-medium">{u.name}</TableCell>
                <TableCell className="text-muted-foreground text-sm">{u.email}</TableCell>
                <TableCell><Badge className={roleBadgeColors[u.role] || ''}>{u.role}</Badge></TableCell>
                <TableCell>{u.branch}</TableCell>
                <TableCell><Badge variant={u.status === 'active' ? 'default' : 'secondary'} className={u.status === 'active' ? 'bg-primary/10 text-primary border-0' : ''}>{u.status}</Badge></TableCell>
                <TableCell className="text-muted-foreground text-sm">{u.lastLogin}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent></Card>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-base">Permissions Matrix</CardTitle></CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Module</TableHead>
                {Object.keys(rolePermissions).map(r => <TableHead key={r} className="text-center text-xs">{r}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {permissionKeys.map(key => (
                <TableRow key={key}>
                  <TableCell className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</TableCell>
                  {Object.values(rolePermissions).map((perms, i) => {
                    const val = perms[key as keyof typeof perms];
                    return (
                      <TableCell key={i} className="text-center">
                        {val === true ? <Check className="h-4 w-4 text-primary mx-auto" /> : val === false ? <X className="h-4 w-4 text-muted-foreground/30 mx-auto" /> : <Minus className="h-4 w-4 text-warning mx-auto" />}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="text-xs text-muted-foreground mt-2"><Check className="h-3 w-3 inline text-primary" /> Full access · <Minus className="h-3 w-3 inline text-warning" /> Own data only · <X className="h-3 w-3 inline text-muted-foreground/30" /> No access</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default UsersPage;
