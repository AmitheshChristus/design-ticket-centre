import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useParams } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Avatar } from '../components/ui/avatar';
import { Progress } from '../components/ui/progress';
import { TicketIdBadge, StatusBadge, PriorityBadge, CategoryBadge } from '../components/TicketBadges';
import { mockTickets, mockActivities, currentUser, Ticket, statusMapping, LifecycleState, User, mockUsers, TicketPriority } from '../lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import {
  Save,
  ChevronDown,
  Building2,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  MessageSquare,
  Download,
  Link as LinkIcon,
  DownloadCloud
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export function TicketDetail() {
  const { ticketId } = useParams();
  const ticket = mockTickets.find(t => t.ticketId === ticketId);
  const activities = mockActivities.filter(a => a.ticketId === ticketId);

  const [slaTimeRemaining, setSlaTimeRemaining] = useState(ticket?.timeRemaining || 0);
  const [currentLifecycle, setCurrentLifecycle] = useState<LifecycleState>(ticket?.lifecycleState || 'New');
  const [assignedTo, setAssignedTo] = useState<User | undefined>(ticket?.assignedTo);
  const [priority, setPriority] = useState<TicketPriority>(ticket?.priority || 'Low');
  const [escalationLevel, setEscalationLevel] = useState(0);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (ticket) {
      setSlaTimeRemaining(ticket.timeRemaining || 0);
      setCurrentLifecycle(ticket.lifecycleState);
      setAssignedTo(ticket.assignedTo);
      setPriority(ticket.priority);
      setEscalationLevel(0);
      setIsDirty(false);
    }
  }, [ticketId]);

  const handleSave = () => {
    // Mock save logic
    setIsDirty(false);
  };

  const onLifecycleChange = (v: LifecycleState) => {
    setCurrentLifecycle(v);
    setIsDirty(true);
  };

  const onAssignChange = (id: string) => {
    const user = mockUsers.find(u => u.id === id);
    setAssignedTo(user);
    setIsDirty(true);
  };

  const onPriorityChange = (v: TicketPriority) => {
    setPriority(v);
    setIsDirty(true);
  };

  if (!ticket) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-lg font-medium text-[#0a0a0a]">Ticket not found</p>
          <p className="text-sm text-[#737373] mt-1">The ticket you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const getSLAColor = (hours: number, total: number) => {
    const percentage = (hours / total) * 100;
    if (percentage > 50) return '#16a34a';
    if (percentage > 20) return '#d97706';
    return '#dc2626';
  };

  const formatSLA = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  };

  const slaColor = getSLAColor(slaTimeRemaining, ticket.slaResolution);
  const slaPercentage = (slaTimeRemaining / ticket.slaResolution) * 100;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-[1fr_380px] gap-6">
        {/* Left Column - Main Content */}
        <div className="space-y-6">
          {/* Header Card */}
          <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <TicketIdBadge ticketId={ticket.ticketId} />
                    <CategoryBadge category={ticket.category} />
                  </div>
                  <h1 className="text-xl font-semibold text-[#0a0a0a]">{ticket.subject}</h1>
                </div>
                {isDirty && typeof document !== 'undefined' && createPortal(
                  <Button 
                    onClick={handleSave}
                    size="sm"
                    className="animate-in fade-in zoom-in duration-300 bg-[#ba2926] hover:bg-[#9a211e] text-white shadow-sm flex items-center gap-2 h-8 px-4 text-xs font-bold"
                  >
                    <Save size={14} />
                    Save Changes
                  </Button>,
                  document.getElementById('header-actions')!
                )}
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-[#737373] uppercase px-0.5">Lifecycle State</span>
                  <Select value={currentLifecycle} onValueChange={(v) => onLifecycleChange(v as LifecycleState)}>
                    <SelectTrigger className="h-9 w-[200px] bg-[#f9f9f9] border-[#e5e5e5] text-xs font-medium focus:ring-1 focus:ring-[#ba2926]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white max-h-[300px] overflow-y-auto">
                      {Object.keys(statusMapping).map((state) => (
                        <SelectItem key={state} value={state} className="text-xs">
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-[#737373] uppercase px-0.5">Status</span>
                  <div className="h-9 flex items-center">
                    <StatusBadge status={statusMapping[currentLifecycle]} lifecycleState={currentLifecycle} />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-[#737373] uppercase px-0.5">Priority</span>
                  <Select value={priority} onValueChange={(v) => onPriorityChange(v as TicketPriority)}>
                    <SelectTrigger className="h-auto p-0 border-0 bg-transparent focus:ring-0 w-auto shadow-none [&>svg]:hidden">
                      <div className="cursor-pointer transition-all hover:opacity-80">
                        <PriorityBadge priority={priority} />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="bg-white min-w-[120px]">
                      <SelectItem value="Critical" className="text-xs font-medium">Critical</SelectItem>
                      <SelectItem value="High" className="text-xs font-medium">High</SelectItem>
                      <SelectItem value="Medium" className="text-xs font-medium">Medium</SelectItem>
                      <SelectItem value="Low" className="text-xs font-medium">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-[#737373] uppercase px-0.5">Assigned To</span>
                  <Select 
                    value={assignedTo?.id || 'unassigned'} 
                    onValueChange={onAssignChange}
                  >
                    <SelectTrigger className="h-9 w-[180px] bg-[#f9f9f9] border-[#e5e5e5] text-xs font-medium focus:ring-1 focus:ring-[#ba2926]">
                      <div className="flex items-center gap-2">
                        {assignedTo ? (
                          <>
                            <Avatar className="h-5 w-5 bg-[#ba2926] text-white text-[10px]">
                              {assignedTo.name.split(' ').map(n => n[0]).join('')}
                            </Avatar>
                            <span className="truncate">{assignedTo.name}</span>
                          </>
                        ) : (
                          <span className="text-[#737373]">Unassigned</span>
                        )}
                      </div>
                    </SelectTrigger>
                    <SelectContent className="bg-white max-h-[300px] overflow-y-auto">
                      <SelectItem value="unassigned" className="text-xs">Unassigned</SelectItem>
                      {mockUsers.map((user) => (
                        <SelectItem key={user.id} value={user.id} className="text-xs">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-4 w-4 bg-[#ba2926] text-white text-[8px]">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </Avatar>
                            {user.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {currentLifecycle === 'At Risk' && (
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-[#737373] uppercase px-0.5">Escalation</span>
                    <Button 
                      onClick={() => setEscalationLevel(prev => Math.min(prev + 1, 3))}
                      className="h-9 px-4 bg-[#ba2926] hover:bg-[#9a211e] text-white text-xs font-bold transition-all animate-in fade-in zoom-in duration-300"
                    >
                      <AlertTriangle size={14} className="mr-2" />
                      L{escalationLevel === 0 ? 1 : escalationLevel < 3 ? escalationLevel + 1 : 3} Escalate
                    </Button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-6 text-sm text-[#737373]">
                <div className="flex items-center gap-2">
                  <Building2 size={16} />
                  <span>{ticket.customerAccount} · {ticket.reporter.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{formatDistanceToNow(ticket.createdAt, { addSuffix: true })}</span>
                </div>
              </div>
            </div>
          </Card>
          {/* Enhanced Description */}
          <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">Description</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-[#0a0a0a] mb-2 uppercase tracking-tight opacity-70">Actual Issue:</h3>
                <p className="text-sm text-[#0a0a0a] leading-relaxed">
                  {ticket.description}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#0a0a0a] mb-2 uppercase tracking-tight opacity-70">Expected Behaviour:</h3>
                <p className="text-sm text-[#0a0a0a] leading-relaxed italic">
                  The dashboard widgets should load and render data within 2 seconds of the update deployment. All interactive filters should respond without lag.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#0a0a0a] mb-2 uppercase tracking-tight opacity-70">How to Replicate:</h3>
                <a href="#" className="text-sm text-[#ba2926] hover:underline flex items-center gap-2">
                  <LinkIcon size={14} /> Screen Recording 2026-03-18_0945.mp4
                </a>
              </div>
            </div>
            {ticket.attachments && ticket.attachments.length > 0 && (
              <div className="mt-4 pt-4 border-t border-[#e5e5e5]">
                <p className="text-sm font-medium text-[#0a0a0a] mb-2">Attachments</p>
                <div className="space-y-2">
                  {ticket.attachments.map((attachment, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 bg-[#f9f9f9] rounded-md"
                    >
                      <span className="text-sm text-[#0a0a0a]">{attachment}</span>
                      <Download size={16} className="text-[#737373] cursor-pointer hover:text-[#ba2926]" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* Design & Technical Sections */}
          <div className="grid gap-4">
            <Card className="p-4 border border-[#e5e5e5] rounded-lg shadow-sm hover:border-[#ba2926] transition-colors cursor-pointer group">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0a0a0a]">Acceptance Criteria</h3>
                <span className="text-xs text-[#737373] group-hover:text-[#ba2926]">Click to edit</span>
              </div>
            </Card>

            <Card className="p-4 border border-[#e5e5e5] rounded-lg shadow-sm hover:border-[#ba2926] transition-colors cursor-pointer group">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0a0a0a]">UI UX Design</h3>
                <span className="text-xs text-[#737373] group-hover:text-[#ba2926]">Click to view references</span>
              </div>
            </Card>

            <Card className="p-4 border border-[#e5e5e5] rounded-lg shadow-sm hover:border-[#ba2926] transition-colors cursor-pointer group">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0a0a0a]">API DB Design</h3>
                <span className="text-xs text-[#737373] group-hover:text-[#ba2926]">Click to add technical specs</span>
              </div>
            </Card>

            <Card className="p-4 border border-[#e5e5e5] rounded-lg shadow-sm hover:border-[#ba2926] transition-colors cursor-pointer group">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0a0a0a]">Test Design</h3>
                <span className="text-xs text-[#737373] group-hover:text-[#ba2926]">No test cases attached</span>
              </div>
            </Card>

            <Card className="p-4 border border-[#e5e5e5] rounded-lg shadow-sm hover:border-[#ba2926] transition-colors cursor-pointer group">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0a0a0a]">Root Cause for Bug</h3>
                <span className="text-xs text-[#737373] group-hover:text-[#ba2926]">Add root cause analysis</span>
              </div>
            </Card>
          </div>

          {/* Triage Form (shown when lifecycleState = Assigned) */}
          {ticket.lifecycleState === 'Assigned' && (
            <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#0a0a0a]">Triage Details</h2>
                <Button variant="outline" className="border-[#e5e5e5] text-sm">
                  Schedule Triage Call
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#0a0a0a] mb-2">
                    Affected Environment <span className="text-[#dc2626]">*</span>
                  </label>
                  <Select>
                    <SelectTrigger className="border-[#e5e5e5]">
                      <SelectValue placeholder="Select environment" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="production">Production</SelectItem>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="dev">Development</SelectItem>
                      <SelectItem value="uat">UAT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a0a0a] mb-2">
                    Affected Components <span className="text-[#dc2626]">*</span>
                  </label>
                  <Input
                    placeholder="e.g., Dashboard, API, Database"
                    className="border-[#e5e5e5]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a0a0a] mb-2">
                    Target Resolution Date <span className="text-[#dc2626]">*</span>
                  </label>
                  <Input
                    type="date"
                    className="border-[#e5e5e5]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a0a0a] mb-2">
                    Impact Assessment <span className="text-[#dc2626]">*</span>
                  </label>
                  <Textarea
                    placeholder="Describe the business impact..."
                    className="border-[#e5e5e5] min-h-[100px]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a0a0a] mb-2">
                    Acceptance Criteria <span className="text-[#dc2626]">*</span>
                  </label>
                  <Textarea
                    placeholder="Define success criteria..."
                    className="border-[#e5e5e5] min-h-[100px]"
                  />
                </div>

                <Button className="w-full bg-[#ba2926] hover:bg-[#9a211e] text-white">
                  Save & Complete Triage
                </Button>
              </div>
            </Card>
          )}

          {/* Discussion */}
          <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">Discussion</h2>
            <div className="pt-2">
              <Textarea
                placeholder="Add a comment or @mention someone..."
                className="border-[#e5e5e5] mb-3 min-h-[100px]"
              />
              <div className="flex justify-end">
                <Button className="bg-[#ba2926] hover:bg-[#9a211e] text-white">
                  <MessageSquare size={16} className="mr-2" />
                  Post Comment
                </Button>
              </div>
            </div>
          </Card>

          {/* Activity Timeline */}
          <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">Activity & Audit Trail</h2>
            <div className="space-y-4">
              {activities.map((activity) => {
                const borderColors = {
                  state_change: '#2563eb',
                  assignment: '#16a34a',
                  comment: '#e5e5e5',
                  escalation: '#dc2626',
                  sla_event: '#d97706',
                  triage: '#7c3aed',
                };
                return (
                  <div
                    key={activity.id}
                    className="flex gap-3 pl-4"
                    style={{ borderLeft: `3px solid ${borderColors[activity.type]}` }}
                  >
                    <Avatar className="h-8 w-8 bg-[#ba2926] text-white text-xs mt-1">
                      {activity.actor.name.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#0a0a0a]">{activity.actor.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#f9f9f9] text-[#737373]">
                          {activity.actor.role}
                        </span>
                      </div>
                      <p className="text-sm text-[#0a0a0a] mt-1">{activity.description}</p>
                      <p className="text-xs text-[#737373] mt-1">
                        {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-4">
          {/* SLA Box */}
          <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h3 className="text-sm font-semibold text-[#0a0a0a] mb-4">SLA Tracking</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#737373]">First Response</span>
                  {ticket.slaFirstResponseMet ? (
                    <span className="text-xs text-[#16a34a] flex items-center gap-1">
                      <CheckCircle size={12} />
                      Met
                    </span>
                  ) : (
                    <span className="text-xs font-medium" style={{ color: slaColor }}>
                      {formatSLA(slaTimeRemaining)}
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-[#0a0a0a]">{ticket.slaFirstResponse}h</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#737373]">Resolution</span>
                  <span className="text-xs font-medium" style={{ color: slaColor }}>
                    {formatSLA(slaTimeRemaining)}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#0a0a0a] mb-2">{ticket.slaResolution}h</p>
                <Progress value={slaPercentage} className="h-2" style={{ backgroundColor: `${slaColor}30` }} />
              </div>
            </div>
          </Card>

          {/* Overview Section */}
          <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h3 className="text-sm font-semibold text-[#0a0a0a] mb-4 border-b pb-2">Overview</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <span className="text-[#737373]">Story type</span>
                <span className="font-medium text-[#0a0a0a]">{ticket.category}</span>
                <span className="text-[#737373]">Module</span>
                <span className="font-medium text-[#0a0a0a]">{ticket.module}</span>
                <span className="text-[#737373]">Priority level</span>
                <div className="flex items-center gap-1.5 font-medium text-[#0a0a0a]">
                  <PriorityBadge priority={priority} />
                </div>
                <span className="text-[#737373]">Digital Stream</span>
                <span className="font-medium text-[#0a0a0a]">Digital Projects</span>
                <span className="text-[#737373]">Product Version</span>
                <span className="font-medium text-[#0a0a0a]">v1.4.2</span>
                <span className="text-[#737373]">Product Team</span>
                <span className="font-medium text-[#0a0a0a]">MOAT Force</span>
              </div>
            </div>
          </Card>

          {/* Requirement Source */}
          <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h3 className="text-sm font-semibold text-[#0a0a0a] mb-4 border-b pb-2">Requirement Source</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <span className="text-[#737373]">Source Classification</span>
                <span className="font-medium text-[#0a0a0a]">MOAT</span>
                <span className="text-[#737373]">Source organization</span>
                <span className="font-medium text-[#0a0a0a]">KaarTech</span>
                <span className="text-[#737373]">Source user</span>
                <span className="font-medium text-[#0a0a0a]">{ticket.reporter.name}</span>
                <span className="text-[#737373]">Source project</span>
                <span className="font-medium text-[#0a0a0a]">Digital Aran</span>
              </div>
            </div>
          </Card>

          {/* Release Section */}
          <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h3 className="text-sm font-semibold text-[#0a0a0a] mb-4 border-b pb-2">Release</h3>
            <div className="space-y-3 text-xs">
              <div className="flex flex-col gap-1">
                <span className="text-[#737373]">Planned PRD Release Date</span>
                <span className="font-medium">4/30/2026 12:00 AM</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#737373]">Actual PRD Release Date</span>
                <span className="italic opacity-50">Select a date...</span>
              </div>
            </div>
          </Card>

          {/* Related Work */}
          <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h3 className="text-sm font-semibold text-[#0a0a0a] mb-4 border-b pb-2">Related Work</h3>
            <div className="space-y-3">
              <Button variant="ghost" size="sm" className="w-full justify-start text-[#2563eb] text-xs h-auto p-0 hover:bg-transparent">
                <LinkIcon size={14} className="mr-2" />
                Add link
              </Button>
              <div className="p-2 border border-dashed border-[#e5e5e5] rounded bg-[#fcfcfc] cursor-pointer hover:bg-[#f9f9f9]">
                <p className="text-[10px] text-[#2563eb] text-center">Add an existing work item as a parent</p>
              </div>
            </div>
          </Card>



          {/* Reminders */}
          <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h3 className="text-sm font-semibold text-[#0a0a0a] mb-4">Reminders</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#737373]">Cadence:</span>
                <span className="text-[#0a0a0a] font-medium">Every 4h</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#737373]">Next reminder:</span>
                <span className="text-[#0a0a0a] font-medium">2h 15m</span>
              </div>
              {slaTimeRemaining < ticket.slaResolution * 0.3 && (
                <div className="p-3 rounded-md bg-[#fffbeb] border border-[#fde68a]">
                  <div className="flex gap-2">
                    <Clock size={16} className="text-[#d97706] mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-[#d97706]">SLA Deadline Approaching</p>
                      <p className="text-xs text-[#737373] mt-1">
                        {formatSLA(slaTimeRemaining)} remaining - Daily reminders active
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Teams Integration */}
          <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
            <h3 className="text-sm font-semibold text-[#0a0a0a] mb-4">Teams Integration</h3>
            <Button variant="outline" className="w-full border-[#e5e5e5] justify-start">
              <LinkIcon size={16} className="mr-2" />
              View Teams Thread →
            </Button>
            <div className="mt-3 text-xs text-[#737373]">
              <p>3 messages · Last activity 2h ago</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
