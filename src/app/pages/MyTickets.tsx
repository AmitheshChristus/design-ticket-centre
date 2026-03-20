import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { TicketIdBadge, StatusBadge, PriorityBadge, CategoryBadge } from '../components/TicketBadges';
import { mockTickets, currentUser, TicketStatus, Ticket } from '../lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import { Clock, LayoutGrid, ListFilter, Filter, List } from 'lucide-react';
import { FilterBar } from '../components/FilterBar';

export function MyTickets() {
  const [viewMode, setViewMode] = useState<'priority' | 'status'>('priority');
  const [viewType, setViewType] = useState<'card' | 'table'>('card');
  const myTickets = mockTickets.filter(t => t.assignedTo?.id === currentUser.id);
  const [selectedKPIFilter, setSelectedKPIFilter] = useState<{ type: 'priority' | 'status' | 'all', value: string } | null>(null);
  const [filteredMyTickets, setFilteredMyTickets] = useState<Ticket[]>(myTickets);
  const openTickets = myTickets.filter(t => !['COMPLETED', 'CLOSED'].includes(t.status));
  const [showFilters, setShowFilters] = useState(false);

  const displayTickets = useMemo(() => {
    let result = filteredMyTickets;
    
    // Apply KPI filter
    if (selectedKPIFilter && selectedKPIFilter.type !== 'all') {
      result = result.filter(t => {
        if (selectedKPIFilter.type === 'priority') return t.priority === selectedKPIFilter.value;
        if (selectedKPIFilter.type === 'status') return t.status === selectedKPIFilter.value;
        return true;
      });
    }

    return result;
  }, [filteredMyTickets, selectedKPIFilter]);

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
          <h1 className="text-2xl font-semibold text-[#0a0a0a]">My Tickets</h1>
          <p className="text-sm text-[#737373] mt-1">Tickets assigned to you</p>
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
                  value={myTickets.length} 
                  color="#737373" 
                  isActive={selectedKPIFilter?.type === 'all'}
                  onClick={() => setSelectedKPIFilter({ type: 'all', value: 'all' })}
                />
                <KPICard 
                  label="New" 
                  value={myTickets.filter(t => t.status === 'NEW').length} 
                  color="#0284c7" 
                  isActive={selectedKPIFilter?.value === 'NEW'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'NEW' ? { type: 'all', value: 'all' } : { type: 'status', value: 'NEW' })}
                />
                <KPICard 
                  label="Active" 
                  value={myTickets.filter(t => t.status === 'ACTIVE').length} 
                  color="#2563eb" 
                  isActive={selectedKPIFilter?.value === 'ACTIVE'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'ACTIVE' ? { type: 'all', value: 'all' } : { type: 'status', value: 'ACTIVE' })}
                />
                <KPICard 
                  label="Completed" 
                  value={myTickets.filter(t => t.status === 'COMPLETED').length} 
                  color="#16a34a" 
                  isActive={selectedKPIFilter?.value === 'COMPLETED'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'COMPLETED' ? { type: 'all', value: 'all' } : { type: 'status', value: 'COMPLETED' })}
                />
                <KPICard 
                  label="Closed" 
                  value={myTickets.filter(t => t.status === 'CLOSED').length} 
                  color="#7c3aed" 
                  isActive={selectedKPIFilter?.value === 'CLOSED'}
                  onClick={() => setSelectedKPIFilter(selectedKPIFilter?.value === 'CLOSED' ? { type: 'all', value: 'all' } : { type: 'status', value: 'CLOSED' })}
                />
              </>
            )}
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <FilterBar 
              tickets={myTickets} 
              onFilterChange={setFilteredMyTickets} 
            />
          </div>
        )}
      </div>

      {/* Open Work Items List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#0a0a0a]">Open Work Items</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-white border border-[#e5e5e5] p-1 rounded-md shadow-sm">
              <button 
                onClick={() => setViewType('card')}
                className={`p-1.5 rounded transition-all ${viewType === 'card' ? 'bg-[#f3f4f6] text-[#ba2926] shadow-sm' : 'text-[#737373] hover:text-[#0a0a0a]'}`}
                title="Card View"
              >
                <LayoutGrid size={16} />
              </button>
              <button 
                onClick={() => setViewType('table')}
                className={`p-1.5 rounded transition-all ${viewType === 'table' ? 'bg-[#f3f4f6] text-[#ba2926] shadow-sm' : 'text-[#737373] hover:text-[#0a0a0a]'}`}
                title="Table View"
              >
                <List size={16} />
              </button>
            </div>
            <p className="text-sm text-[#737373]">
              Showing <span className="font-medium text-[#0a0a0a]">{displayTickets.filter(t => !['COMPLETED', 'CLOSED'].includes(t.status)).length}</span> tickets
            </p>
          </div>
        </div>

        {viewType === 'card' ? (
          <div className="grid gap-4 animate-in fade-in duration-500">
            {displayTickets.filter(t => !['COMPLETED', 'CLOSED'].includes(t.status)).map((ticket) => (
              <Link key={ticket.id} to={`/ticket/${ticket.ticketId}`}>
                <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm hover:bg-[#f9f9f9] transition-colors cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <TicketIdBadge ticketId={ticket.ticketId} />
                      <CategoryBadge category={ticket.category} />
                    </div>
                    <PriorityBadge priority={ticket.priority} />
                  </div>
                  <h3 className="text-base font-medium text-[#0a0a0a] mb-2">{ticket.subject}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <StatusBadge status={ticket.status} lifecycleState={ticket.lifecycleState} />
                      <span className="text-xs text-[#737373]">{ticket.customerAccount}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-[#737373]">
                      {ticket.timeRemaining && (
                        <div className="flex items-center gap-1">
                          <Clock size={14} className="text-[#d97706]" />
                          <span>{ticket.timeRemaining.toFixed(1)}h SLA remaining</span>
                        </div>
                      )}
                      <span>{formatDistanceToNow(ticket.createdAt, { addSuffix: true })}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="border border-[#e5e5e5] shadow-sm overflow-hidden animate-in fade-in duration-500">
            <Table>
              <TableHeader className="bg-[#fcfcfc]">
                <TableRow className="hover:bg-transparent border-b border-[#e5e5e5]">
                  <TableHead className="w-[120px] text-[11px] font-bold text-[#737373] uppercase tabular-nums">Ticket ID</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#737373] uppercase">Subject</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#737373] uppercase">Customer</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#737373] uppercase">Module</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#737373] uppercase">Status</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#737373] uppercase">Lifecycle State</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#737373] uppercase tabular-nums">Priority</TableHead>
                  <TableHead className="text-[11px] font-bold text-[#737373] uppercase">SLA</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayTickets.filter(t => !['COMPLETED', 'CLOSED'].includes(t.status)).map((ticket) => (
                  <TableRow 
                    key={ticket.id} 
                    className="group cursor-pointer hover:bg-[#f9fafb] transition-colors border-b border-[#f3f4f6] last:border-0"
                  >
                    <TableCell className="py-4">
                      <Link to={`/ticket/${ticket.ticketId}`}>
                        <TicketIdBadge ticketId={ticket.ticketId} />
                      </Link>
                    </TableCell>
                    <TableCell className="py-4">
                      <Link to={`/ticket/${ticket.ticketId}`} className="block">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm font-semibold text-[#0a0a0a] group-hover:text-[#ba2926] transition-colors line-clamp-1">
                            {ticket.subject}
                          </span>
                          <div className="flex items-center gap-2">
                            <CategoryBadge category={ticket.category} />
                            <span className="text-[11px] text-[#737373]">• {formatDistanceToNow(ticket.createdAt, { addSuffix: true })}</span>
                          </div>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell className="py-4 text-sm text-[#404040]">{ticket.customerAccount}</TableCell>
                    <TableCell className="py-4">
                      <span className="px-2 py-0.5 rounded-full bg-[#f3f4f6] text-[#4b5563] text-[9px] font-bold uppercase tracking-wider">
                        {ticket.module}
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      <StatusBadge status={ticket.status} lifecycleState={ticket.lifecycleState} />
                    </TableCell>
                    <TableCell className="py-4 text-xs text-[#737373] italic font-medium whitespace-nowrap overflow-hidden text-ellipsis max-w-[140px]" title={ticket.lifecycleState}>
                      {ticket.lifecycleState}
                    </TableCell>
                    <TableCell className="py-4"><PriorityBadge priority={ticket.priority} /></TableCell>
                    <TableCell className="py-4 text-xs font-medium">
                      {ticket.timeRemaining ? (
                        <div className="flex items-center gap-1.5 text-orange-600">
                          <Clock className="size-3.5" />
                          <span>{ticket.timeRemaining.toFixed(1)}h</span>
                        </div>
                      ) : (
                        <span className="text-[#a3a3a3]">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </div>
    </div>
  );
}
