import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import { Button } from './ui/button';
import { Avatar } from './ui/avatar';
import { Input } from './ui/input';
import {
  User,
  List,
  ClipboardList,
  BarChart3,
  Settings,
  Bell,
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { NewTicketModal } from './NewTicketModal';
import { NotificationsDrawer } from './NotificationsDrawer';
import { currentUser, mockNotifications } from '../lib/mock-data';
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from './ui/tooltip';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './ui/breadcrumb';

const breadcrumbMap: Record<string, { label: string, path: string }[]> = {
  '/my-tickets': [{ label: 'My Tickets', path: '/my-tickets' }],
  '/all-tickets': [{ label: 'All Tickets', path: '/all-tickets' }],
  '/triage-queue': [{ label: 'Triage Queue', path: '/triage-queue' }],
  '/analytics': [{ label: 'Analytics', path: '/analytics' }],
  '/settings': [{ label: 'Settings', path: '/settings' }],
};

const navItems: { path: string; icon: any; label: string; roleGated?: boolean }[] = [
  { path: '/my-tickets', icon: User, label: 'My Tickets' },
  { path: '/all-tickets', icon: List, label: 'All Tickets' },
  { path: '/triage-queue', icon: ClipboardList, label: 'Triage Queue' },
  // { path: '/analytics', icon: BarChart3, label: 'Analytics', roleGated: true },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export function Layout() {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [newTicketOpen, setNewTicketOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const unreadCount = mockNotifications.filter(n => !n.read).length;
  const canAccessAnalytics = ['Manager', 'CS Lead', 'Admin'].includes(currentUser.role);

  return (
    <TooltipProvider delayDuration={400}>
      <div className="flex h-screen bg-white overflow-hidden">
        {/* Sidebar */}
        <aside
        className={`${
          sidebarCollapsed ? 'w-[56px]' : 'w-[240px]'
        } bg-white border-r border-[#e5e5e5] flex flex-col transition-all duration-300`}
      >
        {/* Logo */}
        <div className="h-[64px] flex items-center justify-between px-4 border-b border-[#e5e5e5]">
          {!sidebarCollapsed && (
            <div>
              <h1 className="text-lg font-semibold text-[#ba2926]">KTern.AI</h1>
              <p className="text-xs text-[#737373]">Ticket Center</p>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 rounded-md hover:bg-[#f9f9f9] text-[#737373]"
          >
            {sidebarCollapsed ? <ChevronRight size={20} strokeWidth={2.5} /> : <ChevronLeft size={20} strokeWidth={2.5} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            const isAccessible = !item.roleGated || canAccessAnalytics;

            if (!isAccessible) return null;

            const navLink = (
              <Link to={item.path}>
                <div
                  className={`flex items-center transition-all duration-200 ${
                    sidebarCollapsed ? 'justify-center py-3 mx-1' : 'gap-3 px-4 py-2.5 mx-2'
                  } rounded-md ${
                    isActive
                      ? 'bg-[#fff3f0] text-[#ba2926] border-l-2 border-[#ba2926]'
                      : 'text-[#0a0a0a] hover:bg-[#f9f9f9]'
                  }`}
                >
                  <Icon size={22} strokeWidth={2.2} />
                  {!sidebarCollapsed && (
                    <span className="text-sm font-medium">{item.label}</span>
                  )}
                </div>
              </Link>
            );

            if (sidebarCollapsed) {
              return (
                <Tooltip key={`${item.path}-collapsed`}>
                  <TooltipTrigger asChild>
                    {navLink}
                  </TooltipTrigger>
                  <TooltipContent side="right" sideOffset={12} className="bg-[#1a1a1a] text-white">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return <div key={item.path}>{navLink}</div>;
          })}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-[#e5e5e5]">
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 bg-[#ba2926] text-white">
                <div className="flex items-center justify-center w-full h-full text-sm font-medium">
                  {currentUser.name.split(' ').map(n => n[0]).join('')}
                </div>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#0a0a0a] truncate">{currentUser.name}</p>
                <p className="text-xs text-[#737373]">{currentUser.role}</p>
              </div>
              <button className="text-[#737373] hover:text-[#dc2626]">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="flex justify-center">
              <Avatar className="h-10 w-10 bg-[#ba2926] text-white">
                <div className="flex items-center justify-center w-full h-full text-xs font-medium">
                  {currentUser.name.split(' ').map(n => n[0]).join('')}
                </div>
              </Avatar>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-[52px] bg-white border-b border-[#e5e5e5] flex items-center justify-between px-6">
          <div className="flex items-center gap-4 flex-1">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/all-tickets" className="text-xs text-[#737373] hover:text-[#0a0a0a]">Ticket Center</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="opacity-40" />
                {location.pathname.startsWith('/ticket/') ? (
                  <>
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link to="/all-tickets" className="text-xs text-[#737373] hover:text-[#0a0a0a]">All Tickets</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="opacity-40" />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="text-xs font-semibold text-[#0a0a0a]">
                        {location.pathname.split('/').pop()}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                ) : breadcrumbMap[location.pathname] ? (
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-xs font-semibold text-[#0a0a0a]">
                      {breadcrumbMap[location.pathname][0].label}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                ) : null}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-3">
            <div id="header-actions" className="flex items-center gap-2" />
            
            <button
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2 rounded-md hover:bg-[#f9f9f9]"
            >
              <Bell size={22} className="text-[#737373]" strokeWidth={2} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#dc2626] text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <Button
              onClick={() => setNewTicketOpen(true)}
              className="bg-[#ba2926] hover:bg-[#9a211e] text-white font-medium"
            >
              <Plus size={20} className="mr-1" strokeWidth={2.5} />
              New Ticket
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="max-w-[1280px] mx-auto p-6">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Modals */}
      <NewTicketModal open={newTicketOpen} onClose={() => setNewTicketOpen(false)} />
      <NotificationsDrawer
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={mockNotifications}
      />
      </div>
    </TooltipProvider>
  );
}
