import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { mockTickets, mockUsers, currentUser } from '../lib/mock-data';
import { TrendingUp, TrendingDown, AlertTriangle, Lock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { formatDistanceToNow } from 'date-fns';

export function Analytics() {
  const canAccessAnalytics = ['Manager', 'CS Lead', 'Admin'].includes(currentUser.role);

  if (!canAccessAnalytics) {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="p-8 border border-[#e5e5e5] rounded-lg shadow-sm max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-[#f9f9f9] flex items-center justify-center mx-auto mb-4">
            <Lock size={32} className="text-[#737373]" />
          </div>
          <h2 className="text-lg font-semibold text-[#0a0a0a] mb-2">Access Restricted</h2>
          <p className="text-sm text-[#737373]">
            You don't have access to Analytics. This section is available only to Managers, CS Leads, and Admins.
          </p>
        </Card>
      </div>
    );
  }

  const openTickets = mockTickets.filter(t => !['COMPLETED', 'CLOSED'].includes(t.status));
  const criticalTickets = mockTickets.filter(t => t.priority === 'Critical' && t.status === 'ACTIVE');
  const atRiskTickets = mockTickets.filter(t => t.lifecycleState === 'At Risk');
  const completedToday = mockTickets.filter(t => {
    if (t.status !== 'COMPLETED') return false;
    const diff = Date.now() - t.updatedAt.getTime();
    return diff < 24 * 60 * 60 * 1000;
  });

  const slaCompliantTickets = mockTickets.filter(t => t.slaFirstResponseMet);
  const slaComplianceRate = mockTickets.length > 0 ? (slaCompliantTickets.length / mockTickets.length) * 100 : 0;

  // Priority distribution data
  const priorityData = [
    { name: 'Critical', value: openTickets.filter(t => t.priority === 'Critical').length, color: '#dc2626' },
    { name: 'High', value: openTickets.filter(t => t.priority === 'High').length, color: '#d97706' },
    { name: 'Medium', value: openTickets.filter(t => t.priority === 'Medium').length, color: '#2563eb' },
    { name: 'Low', value: openTickets.filter(t => t.priority === 'Low').length, color: '#737373' },
  ];

  // Status distribution data
  const statusData = [
    { name: 'New', value: mockTickets.filter(t => t.status === 'NEW').length },
    { name: 'Active', value: mockTickets.filter(t => t.status === 'ACTIVE').length },
    { name: 'Backlog', value: mockTickets.filter(t => t.status === 'ADDED TO BACKLOG').length },
    { name: 'Planned', value: mockTickets.filter(t => t.status === 'PLANNED IN ROADMAP').length },
    { name: 'Deferred', value: mockTickets.filter(t => t.status === 'DEFERRED').length },
  ].sort((a, b) => b.value - a.value);

  // Team workload data
  const teamData = mockUsers
    .filter(u => u.role === 'CS Engineer')
    .map(user => {
      const userTickets = mockTickets.filter(t => t.assignedTo?.id === user.id);
      const openUserTickets = userTickets.filter(t => !['COMPLETED', 'CLOSED'].includes(t.status));
      const atRiskCount = openUserTickets.filter(t => t.lifecycleState === 'At Risk').length;
      const slaCompliance = userTickets.length > 0 ? (userTickets.filter(t => t.slaFirstResponseMet).length / userTickets.length) * 100 : 0;
      
      return {
        name: user.name,
        open: openUserTickets.length,
        atRisk: atRiskCount,
        avgResolution: '6h 24m',
        slaRate: Math.round(slaCompliance),
      };
    });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#0a0a0a]">Analytics Dashboard</h1>
          <p className="text-sm text-[#737373] mt-1">Performance metrics and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-[#e5e5e5]">
            Last 30 days
          </Button>
          <Button variant="outline" className="border-[#e5e5e5]">
            Refresh
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-4">
        <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
          <p className="text-xs text-[#737373] mb-2">Total Open Tickets</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-semibold text-[#0a0a0a]">{openTickets.length}</p>
            <div className="flex items-center gap-1 text-xs text-[#16a34a]">
              <TrendingDown size={12} />
              <span>8%</span>
            </div>
          </div>
        </Card>

        <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
          <p className="text-xs text-[#737373] mb-2">SLA Compliance Rate</p>
          <div className="flex items-start justify-between">
            <p className="text-2xl font-semibold text-[#16a34a]">{Math.round(slaComplianceRate)}%</p>
            <div className="w-12 h-12 rounded-full border-4 border-[#16a34a] flex items-center justify-center mt-1">
              <span className="text-xs font-medium text-[#16a34a]">{Math.round(slaComplianceRate)}</span>
            </div>
          </div>
        </Card>

        <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
          <p className="text-xs text-[#737373] mb-2">Tickets At Risk</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-semibold text-[#d97706]">{atRiskTickets.length}</p>
            <AlertTriangle size={20} className="text-[#d97706]" />
          </div>
        </Card>

        <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
          <p className="text-xs text-[#737373] mb-2">Escalated Tickets</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-semibold text-[#dc2626]">{criticalTickets.length}</p>
            <div className="flex gap-1">
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#fef2f2] text-[#dc2626]">L1</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#fef2f2] text-[#dc2626]">L2</span>
            </div>
          </div>
        </Card>

        <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
          <p className="text-xs text-[#737373] mb-2">Avg Resolution Time</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-semibold text-[#0a0a0a]">6h 24m</p>
            <div className="flex items-center gap-1 text-xs text-[#16a34a]">
              <TrendingDown size={12} />
              <span>15%</span>
            </div>
          </div>
        </Card>

        <Card className="p-5 border border-[#e5e5e5] rounded-lg shadow-sm">
          <p className="text-xs text-[#737373] mb-2">Resolved Today</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-semibold text-[#16a34a]">{completedToday.length}</p>
            <div className="flex items-center gap-1 text-xs text-[#16a34a]">
              <TrendingUp size={12} />
              <span>20%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-[60%_40%] gap-6">
        {/* Priority Distribution */}
        <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">Ticket Volume by Priority</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="name" tick={{ fill: '#737373', fontSize: 12 }} />
              <YAxis tick={{ fill: '#737373', fontSize: 12 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', borderRadius: '6px' }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* SLA Compliance */}
        <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">SLA Compliance</h2>
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#0a0a0a]">First Response</span>
                <span className="text-sm font-semibold text-[#16a34a]">94%</span>
              </div>
              <div className="w-full h-3 bg-[#f9f9f9] rounded-full overflow-hidden">
                <div className="h-full bg-[#16a34a] rounded-full" style={{ width: '94%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#0a0a0a]">Resolution</span>
                <span className="text-sm font-semibold text-[#d97706]">87%</span>
              </div>
              <div className="w-full h-3 bg-[#f9f9f9] rounded-full overflow-hidden">
                <div className="h-full bg-[#d97706] rounded-full" style={{ width: '87%' }} />
              </div>
            </div>
            <div className="pt-4 border-t border-[#e5e5e5]">
              <p className="text-xs text-[#737373]">
                Green ≥90% • Amber 70-90% • Red &lt;70%
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-2 gap-6">
        {/* Status Distribution */}
        <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">Open Tickets by Status</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={statusData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis type="number" tick={{ fill: '#737373', fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fill: '#737373', fontSize: 12 }} width={100} />
              <Tooltip
                contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', borderRadius: '6px' }}
              />
              <Bar dataKey="value" fill="#ba2926" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Team Workload */}
        <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">Team Workload</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e5e5e5]">
                  <th className="text-left py-2 text-[#737373] font-medium">Engineer</th>
                  <th className="text-center py-2 text-[#737373] font-medium">Open</th>
                  <th className="text-center py-2 text-[#737373] font-medium">At Risk</th>
                  <th className="text-center py-2 text-[#737373] font-medium">Avg Resolution</th>
                  <th className="text-right py-2 text-[#737373] font-medium">SLA %</th>
                </tr>
              </thead>
              <tbody>
                {teamData.map((member, index) => (
                  <tr key={index} className="border-b border-[#e5e5e5] hover:bg-[#f9f9f9]">
                    <td className="py-3 text-[#0a0a0a]">{member.name}</td>
                    <td className="text-center text-[#0a0a0a]">{member.open}</td>
                    <td className="text-center">
                      <span className={member.atRisk > 0 ? 'text-[#d97706] font-medium' : 'text-[#737373]'}>
                        {member.atRisk}
                      </span>
                    </td>
                    <td className="text-center text-[#0a0a0a]">{member.avgResolution}</td>
                    <td className="text-right">
                      <span className={member.slaRate >= 90 ? 'text-[#16a34a]' : 'text-[#d97706]'}>
                        {member.slaRate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* At Risk Log */}
      <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
        <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">At Risk Tickets</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e5e5]">
                <th className="text-left py-2 text-[#737373] font-medium">Ticket ID</th>
                <th className="text-left py-2 text-[#737373] font-medium">Customer</th>
                <th className="text-left py-2 text-[#737373] font-medium">Priority</th>
                <th className="text-center py-2 text-[#737373] font-medium">Status</th>
                <th className="text-left py-2 text-[#737373] font-medium">Last Updated</th>
                <th className="text-left py-2 text-[#737373] font-medium">Current Owner</th>
                <th className="text-right py-2 text-[#737373] font-medium">Time Since</th>
              </tr>
            </thead>
            <tbody>
              {mockTickets
                .filter(t => t.lifecycleState === 'At Risk')
                .map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="border-b border-[#e5e5e5] hover:bg-[#fffbeb]/30"
                  >
                    <td className="py-3">
                      <span className="font-semibold text-[#ba2926]">{ticket.ticketId}</span>
                    </td>
                    <td className="text-[#0a0a0a]">{ticket.customerAccount}</td>
                    <td>
                      <span className="text-[#dc2626] font-medium">{ticket.priority}</span>
                    </td>
                    <td className="text-center">
                      <span className="px-2 py-1 rounded-md bg-[#fffbeb] text-[#d97706] text-xs font-medium">
                        {ticket.lifecycleState}
                      </span>
                    </td>
                    <td className="text-[#737373]">{ticket.updatedAt.toLocaleString()}</td>
                    <td className="text-[#0a0a0a]">{ticket.assignedTo?.name || 'Unassigned'}</td>
                    <td className="text-right text-[#737373]">
                      {formatDistanceToNow(ticket.updatedAt)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
