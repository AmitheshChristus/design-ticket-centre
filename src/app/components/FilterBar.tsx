import { useState, useMemo } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Search, ChevronDown, ChevronUp, X, Filter } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Checkbox } from './ui/checkbox';
import { Ticket, mockUsers, LifecycleState, TicketPriority, TicketStatus, TicketCategory } from '../lib/mock-data';

interface FilterState {
  category: string[];
  module: string[];
  priority: string[];
  status: string[];
  lifecycle: string[];
  reporter: string[];
  customer: string[];
  assignedTo: string[];
}

interface FilterBarProps {
  tickets: Ticket[];
  onFilterChange: (filteredTickets: Ticket[]) => void;
}

export function FilterBar({ tickets, onFilterChange }: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: [],
    module: [],
    priority: [],
    status: [],
    lifecycle: [],
    reporter: [],
    customer: [],
    assignedTo: [],
  });

  const [expanded, setExpanded] = useState(false);

  // Get unique values for each filter based on current tickets (Cascading Logic)
  const getFilteredOptions = (field: keyof FilterState) => {
    const otherFilters = { ...filters };
    delete otherFilters[field];

    const ticketsForOptions = tickets.filter(ticket => {
      return Object.entries(otherFilters).every(([key, values]) => {
        if (values.length === 0) return true;
        const val = values as string[];
        if (key === 'category') return val.includes(ticket.category);
        if (key === 'module') return val.includes(ticket.module);
        if (key === 'priority') return val.includes(ticket.priority);
        if (key === 'status') return val.includes(ticket.status);
        if (key === 'lifecycle') return val.includes(ticket.lifecycleState);
        if (key === 'reporter') return val.includes(ticket.reporter.name);
        if (key === 'customer') return val.includes(ticket.customerAccount);
        if (key === 'assignedTo') return val.includes(ticket.assignedTo?.name || 'Unassigned');
        return true;
      });
    });

    const options = new Set<string>();
    ticketsForOptions.forEach(ticket => {
      if (field === 'category') options.add(ticket.category);
      if (field === 'module') options.add(ticket.module);
      if (field === 'priority') options.add(ticket.priority);
      if (field === 'status') options.add(ticket.status);
      if (field === 'lifecycle') options.add(ticket.lifecycleState);
      if (field === 'reporter') options.add(ticket.reporter.name);
      if (field === 'customer') options.add(ticket.customerAccount);
      if (field === 'assignedTo') options.add(ticket.assignedTo?.name || 'Unassigned');
    });

    return Array.from(options).sort();
  };

  const toggleFilter = (field: keyof FilterState, value: string) => {
    const newFilters = { ...filters };
    if (newFilters[field].includes(value)) {
      newFilters[field] = newFilters[field].filter(v => v !== value);
    } else {
      newFilters[field] = [...newFilters[field], value];
    }
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const applyFilters = (currentFilters: FilterState) => {
    const filtered = tickets.filter(ticket => {
      return Object.entries(currentFilters).every(([key, values]) => {
        if (values.length === 0) return true;
        const val = values as string[];
        if (key === 'category') return val.includes(ticket.category);
        if (key === 'module') return val.includes(ticket.module);
        if (key === 'priority') return val.includes(ticket.priority);
        if (key === 'status') return val.includes(ticket.status);
        if (key === 'lifecycle') return val.includes(ticket.lifecycleState);
        if (key === 'reporter') return val.includes(ticket.reporter.name);
        if (key === 'customer') return val.includes(ticket.customerAccount);
        if (key === 'assignedTo') return val.includes(ticket.assignedTo?.name || 'Unassigned');
        return true;
      });
    });
    onFilterChange(filtered);
  };

  const clearFilters = () => {
    const fresh = {
      category: [],
      module: [],
      priority: [],
      status: [],
      lifecycle: [],
      reporter: [],
      customer: [],
      assignedTo: [],
    };
    setFilters(fresh);
    onFilterChange(tickets);
  };

  const QuickSelect = ({ title, field }: { title: string, field: keyof FilterState }) => {
    const options = getFilteredOptions(field);
    const selected = filters[field];
    const [search, setSearch] = useState('');

    const displayValue = selected.length === 0 
      ? 'All' 
      : selected.length === 1 
        ? selected[0] 
        : `${selected.length} Selected`;

    return (
      <div className="flex flex-col gap-1 min-w-[140px] flex-1">
        <label className="text-[10px] font-semibold text-[#737373] uppercase px-1 truncate">{title}</label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center justify-between px-2 py-1.5 border border-[#e5e5e5] rounded-md bg-white text-[11px] text-[#404040] cursor-pointer hover:border-[#ba2926] transition-colors h-8">
              <span className="truncate pr-1">{displayValue}</span>
              <ChevronDown size={12} className="shrink-0 text-[#a3a3a3]" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48 p-0 bg-white shadow-lg border-[#e5e5e5]" align="start">
            <div className="p-1 px-1.5 border-b border-[#f0f0f0]">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-[#a3a3a3]" size={10} />
                <Input 
                  placeholder="Search..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-6.5 pl-7 text-[10px] border-none bg-[#f9f9f9] focus:ring-0 focus:shadow-none"
                />
              </div>
            </div>
            <div className="max-h-48 overflow-y-auto p-1.5 pt-1.5 space-y-1 custom-scrollbar">
              {options.filter(o => o.toLowerCase().includes(search.toLowerCase())).map(opt => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                  <Checkbox 
                    checked={selected.includes(opt)}
                    onCheckedChange={() => toggleFilter(field, opt)}
                    className="h-3.5 w-3.5 rounded border-[#e5e5e5] data-[state=checked]:bg-[#ba2926] data-[state=checked]:border-[#ba2926]"
                  />
                  <span className="text-[11px] text-[#404040] group-hover:text-[#ba2926] truncate">{opt}</span>
                </label>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  };

  const SlicerCard = ({ title, field }: { title: string, field: keyof FilterState }) => {
    const options = getFilteredOptions(field);
    const selected = filters[field];
    const [search, setSearch] = useState('');

    const visibleOptions = options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()));

    return (
      <Card className="flex flex-col h-48 w-full min-w-[200px] border-[#e5e5e5] shadow-none bg-white overflow-hidden">
        <div className="px-3 py-1 border-b border-[#e5e5e5] flex items-center justify-between bg-[#fcfcfc]">
          <span className="text-[11px] font-bold text-[#737373] uppercase tracking-tight truncate">{title}</span>
          {selected.length > 0 && (
            <button 
              onClick={() => {
                const b = { ...filters, [field]: [] };
                setFilters(b);
                applyFilters(b);
              }}
              className="text-[#ba2926]"
            >
              <X size={12} />
            </button>
          )}
        </div>
        <div className="px-2 mt-1">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-[#a3a3a3]" size={10} />
            <Input 
              placeholder="Search..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-6 pl-6 text-[10px] border-none bg-[#f5f5f5] focus:ring-0 focus:border-[#ba2926] rounded-[3px] shadow-none"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-2 mt-1.5 space-y-0.5 custom-scrollbar">
          {visibleOptions.map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer group">
              <Checkbox 
                checked={selected.includes(opt)}
                onCheckedChange={() => toggleFilter(field, opt)}
                className="h-3.5 w-3.5 rounded border-[#e5e5e5] data-[state=checked]:bg-[#ba2926] data-[state=checked]:border-[#ba2926]"
              />
              <span className="text-[11px] text-[#404040] group-hover:text-[#ba2926] truncate">{opt}</span>
            </label>
          ))}
          {visibleOptions.length === 0 && (
            <span className="text-[10px] text-[#a3a3a3] italic px-1">No options</span>
          )}
        </div>
      </Card>
    );
  };

  return (
    <div className="bg-[#f3f4f6]/30 p-4 rounded-xl border border-[#e5e5e5] shadow-sm animate-in slide-in-from-top-4 duration-300">
      <div className="flex items-start gap-4">
        {!expanded ? (
          <div className="flex-1 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-3 pb-2 transition-all duration-300">
              <QuickSelect title="Category" field="category" />
              <QuickSelect title="Module" field="module" />
              <QuickSelect title="Priority" field="priority" />
              <QuickSelect title="Status" field="status" />
              <QuickSelect title="Lifecycle" field="lifecycle" />
              <QuickSelect title="Raised By" field="reporter" />
              <QuickSelect title="Client Company" field="customer" />
              <QuickSelect title="Assigned To" field="assignedTo" />
            </div>
          </div>
        ) : (
          <div className="flex-1 space-y-3 transition-all duration-300 overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter size={14} className="text-[#ba2926]" />
                <span className="text-xs font-bold text-[#0a0a0a] uppercase">Advanced Slicers</span>
              </div>
              <button 
                onClick={clearFilters}
                className="text-[10px] font-bold text-[#ba2926] uppercase hover:underline"
              >
                Clear All
              </button>
            </div>
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex items-center gap-2 pb-2">
                <SlicerCard title="Category" field="category" />
                <SlicerCard title="Module" field="module" />
                <SlicerCard title="Priority" field="priority" />
                <SlicerCard title="Status" field="status" />
                <SlicerCard title="Lifecycle State" field="lifecycle" />
                <SlicerCard title="Raised By" field="reporter" />
                <SlicerCard title="Client Company" field="customer" />
                <SlicerCard title="Assigned To" field="assignedTo" />
              </div>
            </div>
          </div>
        )}
        
        <div className="flex flex-col gap-2 pt-5">
          <button 
            onClick={() => setExpanded(!expanded)}
            className="p-1 rounded bg-white border border-[#e5e5e5] text-[#737373] hover:text-[#ba2926] hover:border-[#ba2926] shadow-sm transition-all"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {Object.values(filters).some(f => f.length > 0) && !expanded && (
            <button 
              onClick={clearFilters}
              className="p-1 rounded bg-white border border-[#e5e5e5] text-[#ba2926] shadow-sm"
              title="Clear Filters"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
