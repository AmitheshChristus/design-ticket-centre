import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Button } from './ui/button';
import { Settings, AlertCircle, Bell, Clock, UserPlus, CheckCircle } from 'lucide-react';
import { Notification } from '../lib/mock-data';
import { formatDistanceToNow } from 'date-fns';

interface NotificationsDrawerProps {
  open: boolean;
  onClose: () => void;
  notifications: Notification[];
}

export function NotificationsDrawer({ open, onClose, notifications }: NotificationsDrawerProps) {
  const iconConfig = {
    state_change: { icon: Bell, color: '#2563eb' },
    escalation: { icon: AlertCircle, color: '#dc2626' },
    reminder: { icon: Clock, color: '#d97706' },
    assignment: { icon: UserPlus, color: '#16a34a' },
    completion: { icon: CheckCircle, color: '#16a34a' },
  };

  const groupedNotifications = {
    today: notifications.filter(n => {
      const diff = Date.now() - n.timestamp.getTime();
      return diff < 24 * 60 * 60 * 1000;
    }),
    yesterday: notifications.filter(n => {
      const diff = Date.now() - n.timestamp.getTime();
      return diff >= 24 * 60 * 60 * 1000 && diff < 48 * 60 * 60 * 1000;
    }),
    earlier: notifications.filter(n => {
      const diff = Date.now() - n.timestamp.getTime();
      return diff >= 48 * 60 * 60 * 1000;
    }),
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-[420px] bg-white p-0">
        <SheetHeader className="p-6 pb-4 border-b border-[#e5e5e5]">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg font-semibold text-[#0a0a0a]">Notifications</SheetTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-[#ba2926] hover:text-[#9a211e] hover:bg-[#fff3f0]"
              >
                Mark all read
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
              >
                <Settings size={16} className="text-[#737373]" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        {/* Filter Tabs */}
        <div className="flex gap-1 px-6 py-3 border-b border-[#e5e5e5] overflow-x-auto">
          {['All', 'Assigned to me', 'Escalations', 'Reminders'].map((tab) => (
            <button
              key={tab}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
                tab === 'All'
                  ? 'bg-[#fff3f0] text-[#ba2926]'
                  : 'text-[#737373] hover:bg-[#f9f9f9]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto h-[calc(100vh-140px)]">
          {/* Today */}
          {groupedNotifications.today.length > 0 && (
            <div>
              <div className="px-6 py-2 text-xs font-medium text-[#737373] bg-[#f9f9f9]">
                Today
              </div>
              {groupedNotifications.today.map((notification) => {
                const { icon: Icon, color } = iconConfig[notification.type];
                return (
                  <div
                    key={notification.id}
                    className={`px-6 py-4 border-b border-[#e5e5e5] cursor-pointer hover:bg-[#f9f9f9] ${
                      !notification.read ? 'border-l-2 border-l-[#ba2926] bg-[#fff3f0]' : ''
                    }`}
                  >
                    <div className="flex gap-3">
                      <div
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${color}20` }}
                      >
                        <Icon size={16} style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span className="font-semibold text-[#ba2926]">{notification.title}</span>{' '}
                          {notification.description}
                        </p>
                        <p className="text-xs text-[#737373] mt-1">
                          {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Yesterday */}
          {groupedNotifications.yesterday.length > 0 && (
            <div>
              <div className="px-6 py-2 text-xs font-medium text-[#737373] bg-[#f9f9f9]">
                Yesterday
              </div>
              {groupedNotifications.yesterday.map((notification) => {
                const { icon: Icon, color } = iconConfig[notification.type];
                return (
                  <div
                    key={notification.id}
                    className={`px-6 py-4 border-b border-[#e5e5e5] cursor-pointer hover:bg-[#f9f9f9] ${
                      !notification.read ? 'border-l-2 border-l-[#ba2926] bg-[#fff3f0]' : ''
                    }`}
                  >
                    <div className="flex gap-3">
                      <div
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${color}20` }}
                      >
                        <Icon size={16} style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span className="font-semibold text-[#ba2926]">{notification.title}</span>{' '}
                          {notification.description}
                        </p>
                        <p className="text-xs text-[#737373] mt-1">
                          {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Earlier */}
          {groupedNotifications.earlier.length > 0 && (
            <div>
              <div className="px-6 py-2 text-xs font-medium text-[#737373] bg-[#f9f9f9]">
                Earlier
              </div>
              {groupedNotifications.earlier.map((notification) => {
                const { icon: Icon, color } = iconConfig[notification.type];
                return (
                  <div
                    key={notification.id}
                    className={`px-6 py-4 border-b border-[#e5e5e5] cursor-pointer hover:bg-[#f9f9f9] ${
                      !notification.read ? 'border-l-2 border-l-[#ba2926] bg-[#fff3f0]' : ''
                    }`}
                  >
                    <div className="flex gap-3">
                      <div
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${color}20` }}
                      >
                        <Icon size={16} style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span className="font-semibold text-[#ba2926]">{notification.title}</span>{' '}
                          {notification.description}
                        </p>
                        <p className="text-xs text-[#737373] mt-1">
                          {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {notifications.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 text-center px-6">
              <div className="w-16 h-16 rounded-full bg-[#f0fdf4] flex items-center justify-center mb-4">
                <CheckCircle size={32} className="text-[#16a34a]" />
              </div>
              <p className="text-sm font-medium text-[#0a0a0a]">You're all caught up ✓</p>
              <p className="text-xs text-[#737373] mt-1">No new notifications</p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
