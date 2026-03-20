import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Switch } from '../components/ui/switch';
import { currentUser } from '../lib/mock-data';

export function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#0a0a0a]">Settings</h1>
        <p className="text-sm text-[#737373] mt-1">Manage your account and notification preferences</p>
      </div>
      {/* Notification Preferences */}
      <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
        <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">Notification Preferences</h2>
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e5e5e5]">
                  <th className="text-left py-3 text-[#737373] font-medium">Event Type</th>
                  <th className="text-center py-3 text-[#737373] font-medium">In-App</th>
                  <th className="text-center py-3 text-[#737373] font-medium">Teams DM</th>
                  <th className="text-center py-3 text-[#737373] font-medium">Email</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { event: 'Ticket Assigned to Me', inApp: true, teams: true, email: true },
                  { event: 'Ticket Status Changed', inApp: true, teams: false, email: false },
                  { event: 'New Comment Added', inApp: true, teams: true, email: false },
                  { event: 'SLA Deadline Approaching', inApp: true, teams: true, email: true },
                  { event: 'Ticket Escalated', inApp: true, teams: true, email: true },
                  { event: 'Ticket Completed', inApp: true, teams: false, email: false },
                  { event: 'Ticket Reopened', inApp: true, teams: true, email: true },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-[#e5e5e5] hover:bg-[#f9f9f9]">
                    <td className="py-4 text-[#0a0a0a]">{row.event}</td>
                    <td className="text-center">
                      <Switch defaultChecked={row.inApp} />
                    </td>
                    <td className="text-center">
                      <Switch defaultChecked={row.teams} />
                    </td>
                    <td className="text-center">
                      <Switch defaultChecked={row.email} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pt-4 border-t border-[#e5e5e5]">
            <Button className="bg-[#ba2926] hover:bg-[#9a211e] text-white">
              Save Preferences
            </Button>
          </div>
        </div>
      </Card>

      {/* SLA Settings */}
      <Card className="p-6 border border-[#e5e5e5] rounded-lg shadow-sm">
        <h2 className="text-lg font-semibold text-[#0a0a0a] mb-4">SLA Configuration</h2>
        <p className="text-sm text-[#737373] mb-4">
          Define default SLA timelines by priority level
        </p>
        <div className="space-y-4 max-w-2xl">
          {[
            { priority: 'Critical', firstResponse: '1h', resolution: '8h' },
            { priority: 'High', firstResponse: '4h', resolution: '24h' },
            { priority: 'Medium', firstResponse: '8h', resolution: '48h' },
            { priority: 'Low', firstResponse: '24h', resolution: '72h' },
          ].map((sla) => (
            <div key={sla.priority} className="grid grid-cols-3 gap-4 items-center p-4 bg-[#f9f9f9] rounded-lg">
              <div>
                <span className="text-sm font-medium text-[#0a0a0a]">{sla.priority}</span>
              </div>
              <div>
                <label className="block text-xs text-[#737373] mb-1">First Response</label>
                <Input defaultValue={sla.firstResponse} className="border-[#e5e5e5] bg-white" />
              </div>
              <div>
                <label className="block text-xs text-[#737373] mb-1">Resolution</label>
                <Input defaultValue={sla.resolution} className="border-[#e5e5e5] bg-white" />
              </div>
            </div>
          ))}
          <Button className="bg-[#ba2926] hover:bg-[#9a211e] text-white">
            Update SLA Settings
          </Button>
        </div>
      </Card>
    </div>
  );
}
