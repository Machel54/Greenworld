import { LayoutDashboard, Building2, Package, Warehouse, ShoppingCart, Truck, CreditCard, Star, Users, Store, BarChart3, UserCog, Settings, LogOut, Leaf } from 'lucide-react';
import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/contexts/AuthContext';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';

const navItems = [
  { title: 'Dashboard', url: '/', icon: LayoutDashboard },
  { title: 'Branches', url: '/branches', icon: Building2 },
  { title: 'Products', url: '/products', icon: Package },
  { title: 'Inventory', url: '/inventory', icon: Warehouse },
  { title: 'Orders', url: '/orders', icon: ShoppingCart },
  { title: 'Deliveries & Pickup', url: '/deliveries', icon: Truck },
  { title: 'Payments', url: '/payments', icon: CreditCard },
  { title: 'Reviews', url: '/reviews', icon: Star },
  { title: 'Our Catalog', url: '/catalog', icon: Leaf },
  { title: 'Mini-sites', url: '/mini-sites', icon: Store },
  { title: 'Analytics', url: '/analytics', icon: BarChart3 },
  { title: 'Users & Roles', url: '/users', icon: UserCog },
  { title: 'Settings', url: '/settings', icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  const { logout, userName, role } = useAuth();

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <div className="flex items-center gap-2 px-4 py-5 border-b border-sidebar-border">
        <Leaf className="h-7 w-7 text-sidebar-primary shrink-0" />
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-bold text-sidebar-primary-foreground tracking-tight">GreenWorld</span>
            <span className="text-[10px] text-sidebar-foreground/60 uppercase tracking-widest">Admin</span>
          </div>
        )}
      </div>
      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-9">
                    <NavLink
                      to={item.url}
                      end={item.url === '/'}
                      className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-semibold"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border px-3 py-3">
        {!collapsed && (
          <div className="mb-2 px-2">
            <p className="text-xs font-medium text-sidebar-foreground truncate">{userName}</p>
            <p className="text-[10px] text-sidebar-foreground/50">{role}</p>
          </div>
        )}
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={logout} className="h-9 text-sidebar-foreground/70 hover:text-sidebar-foreground">
              <LogOut className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="text-sm">Sign Out</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
