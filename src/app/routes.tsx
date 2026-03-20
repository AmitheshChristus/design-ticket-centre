import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './components/Layout';
import { MyTickets } from './pages/MyTickets';
import { AllTickets } from './pages/AllTickets';
import { TriageQueue } from './pages/TriageQueue';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { TicketDetail } from './pages/TicketDetail';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, element: <Navigate to="/my-tickets" replace /> },
      { path: 'my-tickets', Component: MyTickets },
      { path: 'all-tickets', Component: AllTickets },
      { path: 'triage-queue', Component: TriageQueue },
      { path: 'analytics', Component: Analytics },
      { path: 'settings', Component: Settings },
      { path: 'ticket/:ticketId', Component: TicketDetail },
    ],
  },
]);
