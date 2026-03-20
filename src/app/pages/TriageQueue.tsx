import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { TicketIdBadge, StatusBadge, PriorityBadge, CategoryBadge } from '../components/TicketBadges';
import { mockTickets, currentUser } from '../lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import { AlertTriangle, Clock, List, User, LayoutGrid } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';

export function TriageQueue() {
  const [viewType, setViewType] = useState<'card' | 'table'>('card');
  const triageTickets = mockTickets.filter(t => t.status === 'NEW');
  const myTriageTickets = triageTickets.filter(t => t.assignedTo?.id === currentUser.id);
  const urgentTickets = triageTickets.filter(t => t.priority === 'Critical' || t.priority === 'High');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#0a0a0a]">Triage Queue</h1>
        <p className="text-sm text-[#737373] mt-1">Tickets awaiting triage and initial assessment</p>
      </div>

      {/* Alert Banner */}
      {urgentTickets.length > 0 && (
        <div className="p-4 bg-[#fffbeb] border border-[#fde68a] rounded-lg flex items-center gap-3">
          <AlertTriangle className="text-[#d97706]" size={20} />
          <div className="flex-1">
            <p className="text-sm font-medium text-[#d97706]">
              {urgentTickets.length} urgent {urgentTickets.length === 1 ? 'ticket' : 'tickets'} requiring immediate triage
            </p>
          </div>
        </div>
      )}

      {/* Triage Queue List - Tabs */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-[#0a0a0a]">Tickets in Queue</h2>
        <div className="flex items-center gap-2 bg-[#f3f4f6] p-1 rounded-lg">
          <button 
            onClick={() => setViewType('card')}
            className={`p-1.5 rounded transition-all ${viewType === 'card' ? 'bg-white text-[#ba2926] shadow-sm' : 'text-[#737373] hover:text-[#0a0a0a]'}`}
            title="Card View"
          >
            <LayoutGrid size={16} />
          </button>
          <button 
            onClick={() => setViewType('table')}
            className={`p-1.5 rounded transition-all ${viewType === 'table' ? 'bg-white text-[#ba2926] shadow-sm' : 'text-[#737373] hover:text-[#0a0a0a]'}`}
            title="Table View"
          >
            <List size={16} />
          </button>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-6 bg-[#f5f5f5] p-1 rounded-lg">
          <TabsTrigger value="my" className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-6">
            <User size={14} className="mr-2" />
            My Triage ({myTriageTickets.length})
          </TabsTrigger>
          <TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:shadow-sm px-6">
            <List size={14} className="mr-2" />
            All Triage ({triageTickets.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my" className="mt-0">
          {viewType === 'card' ? (
            <div className="space-y-3">
              {myTriageTickets.map((ticket) => (
                <TriageCard key={ticket.id} ticket={ticket} />
              ))}
              {myTriageTickets.length === 0 && (
                <EmptyQueue message="No tickets currently assigned to you for triage." />
              )}
            </div>
          ) : (
            <TriageTable tickets={myTriageTickets} emptyMessage="No tickets currently assigned to you for triage." />
          )}
        </TabsContent>

        <TabsContent value="all" className="mt-0">
          {viewType === 'card' ? (
            <div className="space-y-3">
              {triageTickets.map((ticket) => (
                <TriageCard key={ticket.id} ticket={ticket} />
              ))}
              {triageTickets.length === 0 && (
                <EmptyQueue message="No tickets are currently awaiting triage. Great work!" />
              )}
            </div>
          ) : (
            <TriageTable tickets={triageTickets} emptyMessage="No tickets are currently awaiting triage. Great work!" />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TriageCard({ ticket }: { ticket: any }) {
  return (
    <Card
      key={ticket.id}
      className={`p-5 border rounded-lg shadow-sm hover:bg-[#f9f9f9] transition-colors ${
        ticket.priority === 'Critical'
          ? 'border-l-4 border-l-[#dc2626] bg-[#fef2f2]/30'
          : ticket.priority === 'High'
          ? 'border-l-4 border-l-[#d97706] bg-[#fffbeb]/30'
          : 'border-[#e5e5e5]'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <Link to={`/ticket/${ticket.ticketId}`}>
            <TicketIdBadge ticketId={ticket.ticketId} />
          </Link>
          <CategoryBadge category={ticket.category} />
          <PriorityBadge priority={ticket.priority} />
        </div>
        <div className="flex items-center gap-2">
          {ticket.assignedTo?.id === currentUser.id && (
            <Button
              size="sm"
              className="bg-[#ba2926] hover:bg-[#9a211e] text-white"
              onClick={() => window.location.href = `/ticket/${ticket.ticketId}`}
            >
              Start Triage
            </Button>
          )}
        </div>
      </div>

      <Link to={`/ticket/${ticket.ticketId}`}>
        <h3 className="text-base font-medium text-[#0a0a0a] mb-2 hover:text-[#ba2926]">
          {ticket.subject}
        </h3>
      </Link>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <StatusBadge status={ticket.status} lifecycleState={ticket.lifecycleState} />
          <span className="text-[#737373]">{ticket.customerAccount}</span>
          <span className="text-[#737373]">
            Reported by {ticket.reporter.name}
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#737373]">
          {ticket.timeRemaining && (
            <div className="flex items-center gap-1">
              <Clock size={14} className="text-[#d97706]" />
              <span>SLA: {ticket.slaFirstResponse}h first response</span>
            </div>
          )}
          <span>{formatDistanceToNow(ticket.createdAt, { addSuffix: true })}</span>
        </div>
      </div>
    </Card>
  );
}

function EmptyQueue({ message }: { message: string }) {
  return (
    <Card className="p-12 border border-[#e5e5e5] rounded-lg shadow-sm text-center">
      <div className="w-16 h-16 rounded-full bg-[#f0fdf4] flex items-center justify-center mx-auto mb-4">
        <Clock size={32} className="text-[#16a34a]" />
      </div>
      <h3 className="text-lg font-semibold text-[#0a0a0a] mb-2">All Caught Up!</h3>
      <p className="text-sm text-[#737373]">
        {message}
      </p>
    </Card>
  );
}

function TriageTable({ tickets, emptyMessage }: { tickets: any[], emptyMessage: string }) {
  if (tickets.length === 0) return <EmptyQueue message={emptyMessage} />;

  return (
    <div className="border border-[#e5e5e5] rounded-lg overflow-hidden bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#f9f9f9] hover:bg-[#f9f9f9]">
            <TableHead className="font-semibold text-[#0a0a0a] w-[110px]">Ticket ID</TableHead>
            <TableHead className="font-semibold text-[#0a0a0a]">Category</TableHead>
            <TableHead className="font-semibold text-[#0a0a0a]">Subject</TableHead>
            <TableHead className="font-semibold text-[#0a0a0a]">Customer</TableHead>
            <TableHead className="font-semibold text-[#0a0a0a]">Module</TableHead>
            <TableHead className="font-semibold text-[#0a0a0a]">Priority</TableHead>
            <TableHead className="font-semibold text-[#0a0a0a]">Status</TableHead>
            <TableHead className="font-semibold text-[#0a0a0a]">Wait Time</TableHead>
            <TableHead className="font-semibold text-[#0a0a0a] text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.map((ticket) => (
            <TableRow key={ticket.id} className="cursor-pointer group hover:bg-[#f9f9f9]/50">
              <TableCell>
                <Link to={`/ticket/${ticket.ticketId}`}>
                  <TicketIdBadge ticketId={ticket.ticketId} />
                </Link>
              </TableCell>
              <TableCell>
                <CategoryBadge category={ticket.category} />
              </TableCell>
              <TableCell className="max-w-[300px]">
                <Link to={`/ticket/${ticket.ticketId}`}>
                  <p className="text-sm font-medium text-[#0a0a0a] truncate group-hover:text-[#ba2926] transition-colors">
                    {ticket.subject}
                  </p>
                </Link>
              </TableCell>
              <TableCell className="text-sm text-[#737373]">
                {ticket.customerAccount}
              </TableCell>
              <TableCell>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-[#f3f4f6] text-[#4b5563] border border-[#e5e5e5]">
                  {ticket.module}
                </span>
              </TableCell>
              <TableCell>
                <PriorityBadge priority={ticket.priority} />
              </TableCell>
              <TableCell>
                <StatusBadge status={ticket.status} lifecycleState={ticket.lifecycleState} />
              </TableCell>
              <TableCell className="text-xs text-[#737373]">
                {formatDistanceToNow(ticket.createdAt, { addSuffix: true })}
              </TableCell>
              <TableCell className="text-right">
                {ticket.assignedTo?.id === currentUser.id && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 text-[#ba2926] hover:text-[#ba2926] hover:bg-[#ba2926]/5 font-bold text-[11px] uppercase tracking-wider"
                    onClick={() => window.location.href = `/ticket/${ticket.ticketId}`}
                  >
                    Start Triage
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
