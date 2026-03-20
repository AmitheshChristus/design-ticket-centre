import { TicketPriority, TicketStatus, TicketCategory, LifecycleState } from '../lib/mock-data';
import { Bug, HelpCircle, Sparkles, AlertTriangle, Zap } from 'lucide-react';

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  const styles = {
    Critical: 'bg-[#fef2f2] text-[#dc2626] border-[#fecaca]',
    High: 'bg-[#fffbeb] text-[#d97706] border-[#fde68a]',
    Medium: 'bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe]',
    Low: 'bg-[#f5f5f5] text-[#737373] border-[#e5e5e5]',
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-md border text-xs font-medium ${styles[priority]}`}>
      {priority}
    </span>
  );
}

export function StatusBadge({ status, lifecycleState }: { status: TicketStatus, lifecycleState: LifecycleState }) {
  const styles: Record<TicketStatus, string> = {
    'NEW': 'bg-[#eff6ff] text-[#2563eb]',
    'ACTIVE': 'bg-[#fffbeb] text-[#d97706]',
    'COMPLETED': 'bg-[#f0fdf4] text-[#16a34a]',
    'CLOSED': 'bg-[#f5f5f5] text-[#737373]',
    'ADDED TO BACKLOG': 'bg-[#f5f3ff] text-[#7c3aed]',
    'PLANNED IN ROADMAP': 'bg-[#e0e7ff] text-[#4f46e5]',
    'DEFERRED': 'bg-[#fff1f2] text-[#e11d48]',
  };

  return (
    <span 
      className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export function CategoryBadge({ category }: { category: TicketCategory }) {
  const config = {
    'Bug Fix': { color: '#dc2626', icon: Bug },
    'Support Query': { color: '#0891b2', icon: HelpCircle },
    'Ask for Feature': { color: '#7c3aed', icon: Sparkles },
    'Incident': { color: '#d97706', icon: AlertTriangle },
    'Enhancement': { color: '#ba2926', icon: Zap },
  };

  const { color, icon: Icon } = config[category];

  return (
    <span className="inline-flex items-center gap-1.5 text-sm">
      <Icon size={14} style={{ color }} />
      <span style={{ color }}>{category}</span>
    </span>
  );
}

export function TicketIdBadge({ ticketId }: { ticketId: string }) {
  return (
    <span className="font-semibold text-[#ba2926] cursor-pointer hover:underline">
      {ticketId}
    </span>
  );
}
