import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Avatar } from '../components/ui/avatar';
import { TicketIdBadge, StatusBadge, PriorityBadge, CategoryBadge } from '../components/TicketBadges';
import { mockTickets, mockUsers, Ticket, TicketStatus } from '../lib/mock-data';
import { Search, MoreVertical, Clock, TrendingUp, AlertTriangle, LayoutGrid, ListFilter, Filter } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { FilterBar } from '../components/FilterBar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';

export function AllTickets() {
  const [viewMode, setViewMode] = useState<'priority' | 'status'>('priority');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKPIFilter, setSelectedKPIFilter] = useState<{ type: 'priority' | 'status' | 'all', value: string } | null>(null);
  const [filteredTickets, setFilteredTickets] = useState(mockTickets);

  const openTickets = mockTickets.filter(t => !['COMPLETED', 'CLOSED'].includes(t.status));

  const displayTickets = useMemo(() => {
    let result = filteredTickets;
    
    // Apply KPI filter
    if (selectedKPIFilter && selectedKPIFilter.type !== 'all') {
      result = result.filter(t => {
        if (selectedKPIFilter.type === 'priority') return t.priority === selectedKPIFilter.value;
        if (selectedKPIFilter.type === 'status') return t.status === selectedKPIFilter.value;
        return true;
      });
    }

    // Apply Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => 
        t.ticketId.toLowerCase().includes(q) || 
        t.subject.toLowerCase().includes(q)
      );
    }

    return result;
  }, [filteredTickets, selectedKPIFilter, searchQuery]);

  const priorityColors = {
    Critical: { bg: '#fef2f2', text: '#dc2626', bar: '#dc2626' },
    High: { bg: '#fffbeb', text: '#d97706', bar: '#d97706' },
    Medium: { bg: '#eff6ff', text: '#2563eb', bar: '#2563eb' },
    Low: { bg: '#f5f5f5', text: '#737373', bar: '#737373' },
  };

  const statusColors: Record<TicketStatus, { bg: string, text: string, border: string }> = {
    'NEW': { bg: '#f0f9ff', text: '#0284c7', border: '#0284c7' },
    'ACTIVE': { bg: '#eff6ff', text: '#2563eb', border: '#3b82f6' },
    'COMPLETED': { bg: '#f0fdf4', text: '#16a34a', border: '#22c55e' },
    'CLOSED': { bg: '#faf5ff', text: '#7c3aed', border: '#a855f7' },
    'ADDED TO BACKLOG': { bg: '#fdf2f8', text: '#db2777', border: '#ec4899' },
    'PLANNED IN ROADMAP': { bg: '#f5f3ff', text: '#7c3aed', border: '#8b5cf6' },
    'DEFERRED': { bg: '#fff1f2', text: '#e11d48', border: '#f43f5e' },
  };



  const getSLAColor = (ticket: Ticket) => {
    if (!ticket.timeRemaining) return '#737373';
    const percentage = (ticket.timeRemaining / ticket.slaResolution) * 100;
    if (percentage > 50) return '#16a34a'; // Healthy
    if (percentage > 20) return '#d97706'; // Warning
    return '#dc2626'; // Critical
  };

  const formatSLA = (hours?: number) => {
    if (!hours) return 'N/A';
    if (hours < 1) return `${Math.round(hours * 60)}m`;
    return `${hours.toFixed(1)}h`;
  };

  const getRowBorderClass = (ticket: Ticket) => {
    if (!ticket.assignedTo) return 'border-l-4 border-l-[#d97706]';
    if (ticket.status === 'ACTIVE' && ticket.lifecycleState.includes('At Risk')) return 'border-l-4 border-l-[#d97706] bg-[#fffbeb]/30';
    return '';
  };

  const getRowOpacity = (ticket: Ticket) => {
    return ['COMPLETED', 'CLOSED'].includes(ticket.status) ? 'opacity-60' : '';
  };

  const [showFilters, setShowFilters] = useState(false);

  const KPICard = ({ label, value, color, isActive, onClick }: { 
    label: string, 
    value: number, 
    color: string, 
    isActive?: boolean,
    onClick?: () => void 
  }) => (
    <Card 
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-4 border rounded-lg shadow-sm transition-all cursor-pointer group h-24 relative overflow-hidden ${
        isActive 
          ? 'bg-white border-[#ba2926] ring-2 ring-[#ba2926]/10 scale-[1.02] z-10' 
          : 'bg-white border-[#e5e5e5] hover:border-[#ba2926]/50 hover:shadow-md'
      }`}
    >
      <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: color }} />
      <span className={`text-[11px] font-bold uppercase tracking-wider mb-1 transition-colors ${isActive ? 'text-[#ba2926]' : 'text-[#737373]'}`}>
        {label}
      </span>
      <span className="text-2xl font-bold" style={{ color: isActive ? '#ba2926' : color }}>{value}</span>
      {isActive && (
        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#ba2926] animate-pulse" />
      )}
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#0a0a0a]">All Tickets</h1>
          <p className="text-sm text-[#737373] mt-1">Manage and track all support tickets</p>
        </div>
        <div className="flex items-center gap-2 bg-[#f3f4f6] p-1 rounded-lg">
          <button
            onClick={() => {
              setViewMode('priority');
              setShowFilters(false);
            }}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              viewMode === 'priority' && !showFilters
                ? 'bg-white text-[#ba2926] shadow-sm'
                : 'text-[#6b7280] hover:text-[#374151]'
            }`}
          >
            <LayoutGrid size={14} />
            By Priority
          </button>
          <button
            onClick={() => {
              setViewMode('status');
              setShowFilters(false);
            }}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              viewMode === 'status' && !showFilters
                ? 'bg-white text-[#ba2926] shadow-sm'
                : 'text-[#6b7280] hover:text-[#374151]'
            }`}
          >
            <ListFilter size={14} />
            By Status
          </button>
          <div className="w-[1px] h-4 bg-[#e5e5e5] mx-1" />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              showFilters
                ? 'bg-[#ba2926] text-white shadow-sm'
                : 'text-[#6b7280] hover:text-[#374151]'
            }`}
          >
            <Filter size={14} />
            Filters
          </button>
        </div>
      </div>

      {/* Conditional: Distribution Cards or Filters */}
      <div className="relative overflow-hidden min-h-[96px]">
        {!showFilters ? (
          <div className="grid grid-cols-5 gap-4 animate-in fade-in slide-in-from-left-4 duration-500">
            {viewMode === 'priority' ? (
              <>
                <KPICard 
                  label="Total" 
                  value={openTickets.length} 
                  color="#737373" 
                  isActive={selectedKPIFilter?.type === 'all'}
                  onClick={() => setSelectedKPIFilter({ type: 'all', value: 'all' })}
                />
                <KPICard 
                  label="Critical" 
                  value={openTickets.filter(t => t.priority === 'Critical').length} 
                  color="#dc2626" 
                  isActive={selectedKPIFilter?.value === 'Critical'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'Critical' ? { type: 'all', value: 'all' } : { type: 'priority', value: 'Critical' })}
                />
                <KPICard 
                  label="High" 
                  value={openTickets.filter(t => t.priority === 'High').length} 
                  color="#d97706" 
                  isActive={selectedKPIFilter?.value === 'High'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'High' ? { type: 'all', value: 'all' } : { type: 'priority', value: 'High' })}
                />
                <KPICard 
                  label="Medium" 
                  value={openTickets.filter(t => t.priority === 'Medium').length} 
                  color="#2563eb" 
                  isActive={selectedKPIFilter?.value === 'Medium'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'Medium' ? { type: 'all', value: 'all' } : { type: 'priority', value: 'Medium' })}
                />
                <KPICard 
                  label="Low" 
                  value={openTickets.filter(t => t.priority === 'Low').length} 
                  color="#737373" 
                  isActive={selectedKPIFilter?.value === 'Low'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'Low' ? { type: 'all', value: 'all' } : { type: 'priority', value: 'Low' })}
                />
              </>
            ) : (
              <>
                <KPICard 
                  label="Total" 
                  value={mockTickets.length} 
                  color="#737373" 
                  isActive={selectedKPIFilter?.type === 'all'}
                  onClick={() => setSelectedKPIFilter({ type: 'all', value: 'all' })}
                />
                <KPICard 
                  label="New" 
                  value={mockTickets.filter(t => t.status === 'NEW').length} 
                  color="#0284c7" 
                  isActive={selectedKPIFilter?.value === 'NEW'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'NEW' ? { type: 'all', value: 'all' } : { type: 'status', value: 'NEW' })}
                />
                <KPICard 
                  label="Active" 
                  value={mockTickets.filter(t => t.status === 'ACTIVE').length} 
                  color="#2563eb" 
                  isActive={selectedKPIFilter?.value === 'ACTIVE'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'ACTIVE' ? { type: 'all', value: 'all' } : { type: 'status', value: 'ACTIVE' })}
                />
                <KPICard 
                  label="Completed" 
                  value={mockTickets.filter(t => t.status === 'COMPLETED').length} 
                  color="#16a34a" 
                  isActive={selectedKPIFilter?.value === 'COMPLETED'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'COMPLETED' ? { type: 'all', value: 'all' } : { type: 'status', value: 'COMPLETED' })}
                />
                <KPICard 
                  label="Closed" 
                  value={mockTickets.filter(t => t.status === 'CLOSED').length} 
                  color="#7c3aed" 
                  isActive={selectedKPIFilter?.value === 'CLOSED'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'CLOSED' ? { type: 'all', value: 'all' } : { type: 'status', value: 'CLOSED' })}
                />
              </>
            )}
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <FilterBar tickets={mockTickets} onFilterChange={setFilteredTickets} />
          </div>
        )}
      </div>

      {/* Basic Search Bar & Total Items */}
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737373]" size={18} />
          <Input
            placeholder="Quick focus by ticket ID, subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-[#e5e5e5] bg-white h-10 shadow-sm focus:border-[#ba2926] transition-all"
          />
        </div>
        <p className="text-sm text-[#737373]">
          Total Items : <span className="font-medium text-[#0a0a0a]">{mockTickets.length}</span>
        </p>
      </div>

      {/* Table */}
      <div className="border border-[#e5e5e5] rounded-lg overflow-hidden bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#f9f9f9] hover:bg-[#f9f9f9]">
              <TableHead className="font-semibold text-[#0a0a0a]">Ticket ID</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Category</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Subject</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Customer</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Module</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Priority</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Status</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Lifecycle State</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Created</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">SLA</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]">Assigned To</TableHead>
              <TableHead className="font-semibold text-[#0a0a0a]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayTickets.map((ticket) => (
              <TableRow
                key={ticket.id}
                className={`hover:bg-[#f9f9f9] cursor-pointer ${getRowBorderClass(ticket)} ${getRowOpacity(ticket)}`}
              >
                <TableCell>
                  <Link to={`/ticket/${ticket.ticketId}`}>
                    <TicketIdBadge ticketId={ticket.ticketId} />
                  </Link>
                </TableCell>
                <TableCell>
                  <CategoryBadge category={ticket.category} />
                </TableCell>
                <TableCell className="max-w-xs">
                  <Link to={`/ticket/${ticket.ticketId}`}>
                    <p className="truncate text-sm text-[#0a0a0a]" title={ticket.subject}>
                      {ticket.subject}
                    </p>
                  </Link>
                </TableCell>
                <TableCell className="text-sm text-[#0a0a0a]">{ticket.customerAccount}</TableCell>
                <TableCell className="text-sm text-[#0a0a0a]">
                  <span className="px-2 py-0.5 rounded-full bg-[#f3f4f6] text-[#4b5563] text-[10px] font-bold uppercase tracking-wider">
                    {ticket.module}
                  </span>
                </TableCell>
                <TableCell>
                  <PriorityBadge priority={ticket.priority} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={ticket.status} lifecycleState={ticket.lifecycleState} />
                </TableCell>
                <TableCell className="text-xs text-[#737373] italic font-medium whitespace-nowrap overflow-hidden text-ellipsis max-w-[140px]" title={ticket.lifecycleState}>
                  {ticket.lifecycleState}
                </TableCell>
                <TableCell className="text-sm text-[#737373]" title={ticket.createdAt.toLocaleString()}>
                  {formatDistanceToNow(ticket.createdAt, { addSuffix: true })}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} style={{ color: getSLAColor(ticket) }} />
                    <span
                      className="text-sm font-medium"
                      style={{ color: getSLAColor(ticket) }}
                    >
                      {formatSLA(ticket.timeRemaining)}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  {ticket.assignedTo ? (
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6 bg-[#ba2926] text-white text-xs">
                        {ticket.assignedTo.name.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                      <span className="text-sm text-[#0a0a0a]">{ticket.assignedTo.name}</span>
                    </div>
                  ) : (
                    <span className="text-sm text-[#d97706] font-medium">Unassigned</span>
                  )}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-white">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Assign</DropdownMenuItem>
                      <DropdownMenuItem>Reassign</DropdownMenuItem>
                      <DropdownMenuItem>Copy Link</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#737373]">
          Showing <span className="font-medium text-[#0a0a0a]">{displayTickets.length}</span> tickets
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled className="border-[#e5e5e5]">
            Previous
          </Button>
          <Button variant="outline" size="sm" className="border-[#e5e5e5] bg-[#ba2926] text-white hover:bg-[#9a211e] hover:text-white">
            1
          </Button>
          <Button variant="outline" size="sm" className="border-[#e5e5e5]">
            2
          </Button>
          <Button variant="outline" size="sm" className="border-[#e5e5e5]">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
