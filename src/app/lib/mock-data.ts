export type TicketCategory = 'Bug Fix' | 'Support Query' | 'Ask for Feature' | 'Incident' | 'Enhancement';
export type TicketModule = 'Task' | 'Issue' | 'Testcases' | 'Boards' | 'Planner' | 'RTM' | 'Audit Tool' | 'Maps';
export type TicketStatus = 'NEW' | 'ACTIVE' | 'COMPLETED' | 'CLOSED' | 'ADDED TO BACKLOG' | 'PLANNED IN ROADMAP' | 'DEFERRED';
export type TicketPriority = 'Critical' | 'High' | 'Medium' | 'Low';
export type UserRole = 'Manager' | 'CS Lead' | 'CS Engineer' | 'Admin' | 'Customer';

export type LifecycleState = 
  | 'New' | 'Assigned'
  | 'Under Review' | 'Triaged' | 'Reassigned' | 'Preparation Completed' | 'Preparation Approved By Head' | 'Preparation Rework'
  | 'Design Active' | 'Design Completed' | 'Design Approved By Head' | 'Design Rework'
  | 'Dev Active' | 'Dev Completed' | 'Dev Approved By Head' | 'Dev Rework'
  | 'At Risk' | 'QAS Test Active' | 'QAS Test Completed' | 'QAS Test Approved'
  | 'PRE PRD Active' | 'PRE PRD Completed' | 'PRE PRD Approved'
  | 'PRD Released'
  | 'Client UAT Active' | 'Client UAT Approved' | 'Closed'
  | 'Added to Backlog' | 'Planned in Roadmap' | 'Deferred';

export const statusMapping: Record<LifecycleState, TicketStatus> = {
  'New': 'NEW',
  'Assigned': 'NEW',
  'Under Review': 'ACTIVE',
  'Triaged': 'ACTIVE',
  'Reassigned': 'ACTIVE',
  'Preparation Completed': 'ACTIVE',
  'Preparation Approved By Head': 'ACTIVE',
  'Preparation Rework': 'ACTIVE',
  'Design Active': 'ACTIVE',
  'Design Completed': 'ACTIVE',
  'Design Approved By Head': 'ACTIVE',
  'Design Rework': 'ACTIVE',
  'Dev Active': 'ACTIVE',
  'Dev Completed': 'ACTIVE',
  'Dev Approved By Head': 'ACTIVE',
  'Dev Rework': 'ACTIVE',
  'At Risk': 'ACTIVE',
  'QAS Test Active': 'ACTIVE',
  'QAS Test Completed': 'ACTIVE',
  'QAS Test Approved': 'ACTIVE',
  'PRE PRD Active': 'ACTIVE',
  'PRE PRD Completed': 'ACTIVE',
  'PRE PRD Approved': 'ACTIVE',
  'PRD Released': 'COMPLETED',
  'Client UAT Active': 'CLOSED',
  'Client UAT Approved': 'CLOSED',
  'Closed': 'CLOSED',
  'Added to Backlog': 'ADDED TO BACKLOG',
  'Planned in Roadmap': 'PLANNED IN ROADMAP',
  'Deferred': 'DEFERRED',
};

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  onShift?: boolean;
  onLeave?: boolean;
  ticketCount?: number;
}

export interface Ticket {
  id: string;
  ticketId: string;
  category: TicketCategory;
  module: TicketModule;
  subject: string;
  description: string;
  customerAccount: string;
  priority: TicketPriority;
  status: TicketStatus;
  lifecycleState: LifecycleState;
  createdAt: Date;
  updatedAt: Date;
  reporter: User;
  assignedTo?: User;
  slaFirstResponse: number; // hours
  slaResolution: number; // hours
  slaFirstResponseMet?: boolean;
  timeRemaining?: number; // hours
  attachments?: string[];
  triageDetails?: {
    environment: string;
    components: string[];
    targetDate: Date;
    impact: string;
    acceptanceCriteria: string;
  };
}

export interface Activity {
  id: string;
  ticketId: string;
  type: 'state_change' | 'assignment' | 'comment' | 'escalation' | 'sla_event' | 'triage';
  actor: User;
  description: string;
  timestamp: Date;
}

export const mockUsers: User[] = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@ktern.ai', role: 'CS Lead', onShift: true, ticketCount: 5 },
  { id: '2', name: 'Michael Torres', email: 'michael@ktern.ai', role: 'CS Engineer', onShift: true, ticketCount: 3 },
  { id: '3', name: 'Emma Williams', email: 'emma@ktern.ai', role: 'CS Engineer', onShift: true, ticketCount: 4 },
  { id: '4', name: 'James Miller', email: 'james@ktern.ai', role: 'CS Engineer', onShift: false, ticketCount: 2 },
  { id: '5', name: 'Lisa Anderson', email: 'lisa@ktern.ai', role: 'Manager', onShift: true, ticketCount: 0 },
  { id: '6', name: 'Robert Kim', email: 'robert@ktern.ai', role: 'CS Engineer', onLeave: true, ticketCount: 0 },
];

export const currentUser: User = {
  id: '1',
  name: 'Sarah Chen',
  email: 'sarah@ktern.ai',
  role: 'CS Lead',
  onShift: true,
};

export const mockTickets: Ticket[] = [
  {
    id: '1',
    ticketId: 'KT-0042',
    category: 'Bug Fix',
    module: 'Boards',
    subject: 'Dashboard widgets not loading after latest update',
    description: 'After the deployment on March 18, 2026, the custom dashboard widgets are failing to load. Users see a blank screen instead of their configured widgets. This is affecting all customers on production.',
    customerAccount: 'Acme Corp',
    priority: 'Critical',
    lifecycleState: 'Dev Active',
    status: 'ACTIVE',
    createdAt: new Date('2026-03-19T08:30:00'),
    updatedAt: new Date('2026-03-20T10:15:00'),
    reporter: { id: '101', name: 'John Smith', email: 'john@acmecorp.com', role: 'Customer' },
    assignedTo: mockUsers[1],
    slaFirstResponse: 1,
    slaResolution: 8,
    slaFirstResponseMet: true,
    timeRemaining: 2.5,
  },
  {
    id: '2',
    ticketId: 'KT-0043',
    category: 'Support Query',
    module: 'Audit Tool',
    subject: 'How to configure SSO with Azure AD?',
    description: 'We need assistance setting up Single Sign-On using Azure Active Directory. Our IT team has configured the Azure side but needs guidance on the KTern.AI configuration steps.',
    customerAccount: 'TechNova Ltd',
    priority: 'High',
    lifecycleState: 'Assigned',
    status: 'NEW',
    createdAt: new Date('2026-03-19T14:20:00'),
    updatedAt: new Date('2026-03-19T15:00:00'),
    reporter: { id: '102', name: 'Maria Garcia', email: 'maria@technova.com', role: 'Customer' },
    assignedTo: mockUsers[0],
    slaFirstResponse: 4,
    slaResolution: 24,
    slaFirstResponseMet: true,
    timeRemaining: 18,
  },
  {
    id: '3',
    ticketId: 'KT-0044',
    category: 'Ask for Feature',
    module: 'Planner',
    subject: 'Request: Export reports in Excel format',
    description: 'Currently, we can only export reports as PDF or CSV. We would like to have the option to export directly to Excel (.xlsx) format with proper formatting and charts included.',
    customerAccount: 'Meridian Systems',
    priority: 'Medium',
    lifecycleState: 'Triaged',
    status: 'ACTIVE',
    createdAt: new Date('2026-03-18T11:00:00'),
    updatedAt: new Date('2026-03-19T09:30:00'),
    reporter: { id: '103', name: 'David Lee', email: 'david@meridian.com', role: 'Customer' },
    assignedTo: mockUsers[0],
    slaFirstResponse: 8,
    slaResolution: 48,
    slaFirstResponseMet: true,
    timeRemaining: 35,
  },
  {
    id: '4',
    ticketId: 'KT-0045',
    category: 'Incident',
    module: 'RTM',
    subject: 'Production API returning 500 errors',
    description: 'Our integration with the KTern.AI API started failing at approximately 09:00 UTC. All API calls are returning HTTP 500 Internal Server Error. This is blocking our entire workflow.',
    customerAccount: 'Acme Corp',
    priority: 'Critical',
    lifecycleState: 'Design Active',
    status: 'ACTIVE',
    createdAt: new Date('2026-03-20T09:05:00'),
    updatedAt: new Date('2026-03-20T09:45:00'),
    reporter: { id: '101', name: 'John Smith', email: 'john@acmecorp.com', role: 'Customer' },
    assignedTo: mockUsers[1],
    slaFirstResponse: 1,
    slaResolution: 4,
    slaFirstResponseMet: true,
    timeRemaining: 1.2,
  },
  {
    id: '5',
    ticketId: 'KT-0046',
    category: 'Enhancement',
    module: 'Task',
    subject: 'Improve search performance in large datasets',
    description: 'When searching through projects with more than 10,000 items, the search takes over 30 seconds to return results. Would like to see this improved to under 3 seconds.',
    customerAccount: 'TechNova Ltd',
    priority: 'High',
    lifecycleState: 'At Risk',
    status: 'ACTIVE',
    createdAt: new Date('2026-03-17T13:15:00'),
    updatedAt: new Date('2026-03-19T16:20:00'),
    reporter: { id: '102', name: 'Maria Garcia', email: 'maria@technova.com', role: 'Customer' },
    assignedTo: mockUsers[3],
    slaFirstResponse: 4,
    slaResolution: 24,
    slaFirstResponseMet: true,
    timeRemaining: 8,
  },
  {
    id: '6',
    ticketId: 'KT-0047',
    category: 'Bug Fix',
    module: 'Maps',
    subject: 'Email notifications not being sent',
    description: 'Users are not receiving email notifications for project updates. The notification preferences are set correctly, but no emails are being delivered.',
    customerAccount: 'Meridian Systems',
    priority: 'High',
    lifecycleState: 'New',
    status: 'NEW',
    createdAt: new Date('2026-03-20T07:45:00'),
    updatedAt: new Date('2026-03-20T07:45:00'),
    reporter: { id: '103', name: 'David Lee', email: 'david@meridian.com', role: 'Customer' },
    assignedTo: mockUsers[0],
    slaFirstResponse: 4,
    slaResolution: 24,
    timeRemaining: 3.8,
  },
  {
    id: '7',
    ticketId: 'KT-0048',
    category: 'Support Query',
    module: 'Testcases',
    subject: 'Questions about billing and subscription tiers',
    description: 'We are considering upgrading to the Enterprise tier. Can you provide information about the additional features and pricing?',
    customerAccount: 'Acme Corp',
    priority: 'Low',
    lifecycleState: 'PRD Released',
    status: 'COMPLETED',
    createdAt: new Date('2026-03-15T10:00:00'),
    updatedAt: new Date('2026-03-16T14:30:00'),
    reporter: { id: '104', name: 'Alice Johnson', email: 'alice@acmecorp.com', role: 'Customer' },
    assignedTo: mockUsers[0],
    slaFirstResponse: 24,
    slaResolution: 72,
    slaFirstResponseMet: true,
  },
  {
    id: '8',
    ticketId: 'KT-0049',
    category: 'Incident',
    module: 'Issue',
    subject: 'Unable to login - "Invalid credentials" error',
    description: 'Multiple users in our organization are unable to log in. They receive an "Invalid credentials" error even with correct passwords. Password reset doesn\'t help.',
    customerAccount: 'TechNova Ltd',
    priority: 'Critical',
    lifecycleState: 'Added to Backlog',
    status: 'ADDED TO BACKLOG',
    createdAt: new Date('2026-03-19T16:00:00'),
    updatedAt: new Date('2026-03-20T11:00:00'),
    reporter: { id: '105', name: 'Tom Wilson', email: 'tom@technova.com', role: 'Customer' },
    assignedTo: mockUsers[2],
    slaFirstResponse: 1,
    slaResolution: 8,
    slaFirstResponseMet: true,
    timeRemaining: 0.5,
  },
  {
    id: '9',
    ticketId: 'KT-0050',
    category: 'Bug Fix',
    module: 'Boards',
    subject: 'Cannot save board views',
    description: 'When I try to save a custom board view, I get a generic error message.',
    customerAccount: 'Meridian Systems',
    priority: 'High',
    lifecycleState: 'New',
    status: 'NEW',
    createdAt: new Date('2026-03-21T02:00:00'),
    updatedAt: new Date('2026-03-21T02:00:00'),
    reporter: { id: '103', name: 'David Lee', email: 'david@meridian.com', role: 'Customer' },
    slaFirstResponse: 4,
    slaResolution: 24,
    timeRemaining: 4,
  },
  {
    id: '10',
    ticketId: 'KT-0051',
    category: 'Support Query',
    module: 'Planner',
    subject: 'Request for roadmap walkthrough',
    description: 'Our team is new to KTern.AI and we need a walkthrough of the Planner module.',
    customerAccount: 'Acme Corp',
    priority: 'Low',
    lifecycleState: 'Assigned',
    status: 'NEW',
    createdAt: new Date('2026-03-21T03:00:00'),
    updatedAt: new Date('2026-03-21T03:00:00'),
    reporter: { id: '104', name: 'Alice Johnson', email: 'alice@acmecorp.com', role: 'Customer' },
    assignedTo: mockUsers[3],
    slaFirstResponse: 24,
    slaResolution: 72,
    timeRemaining: 24,
  },
  {
    id: '11',
    ticketId: 'KT-0052',
    category: 'Incident',
    module: 'Audit Tool',
    subject: 'Audit reports generation failed',
    description: 'The system failed to generate audit reports for the last 24 hours.',
    customerAccount: 'TechNova Ltd',
    priority: 'Critical',
    lifecycleState: 'New',
    status: 'NEW',
    createdAt: new Date('2026-03-21T04:00:00'),
    updatedAt: new Date('2026-03-21T04:00:00'),
    reporter: { id: '105', name: 'Tom Wilson', email: 'tom@technova.com', role: 'Customer' },
    slaFirstResponse: 1,
    slaResolution: 4,
    timeRemaining: 1,
  },
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    ticketId: 'KT-0042',
    type: 'escalation',
    actor: mockUsers[0],
    description: 'Escalated to L2 - SLA breach imminent',
    timestamp: new Date('2026-03-20T10:15:00'),
  },
  {
    id: '2',
    ticketId: 'KT-0042',
    type: 'assignment',
    actor: mockUsers[0],
    description: 'Assigned to Michael Torres',
    timestamp: new Date('2026-03-19T09:00:00'),
  },
  {
    id: '3',
    ticketId: 'KT-0042',
    type: 'state_change',
    actor: mockUsers[1],
    description: 'Status changed from New to Assigned',
    timestamp: new Date('2026-03-19T08:35:00'),
  },
];

export interface Notification {
  id: string;
  ticketId: string;
  type: 'state_change' | 'escalation' | 'reminder' | 'assignment' | 'completion';
  title: string;
  description: string;
  timestamp: Date;
  read: boolean;
}

export const mockNotifications: Notification[] = [
  {
    id: '1',
    ticketId: 'KT-0042',
    type: 'escalation',
    title: 'KT-0042',
    description: 'Ticket escalated to L2 - SLA breach imminent',
    timestamp: new Date('2026-03-20T10:15:00'),
    read: false,
  },
  {
    id: '2',
    ticketId: 'KT-0049',
    type: 'state_change',
    title: 'KT-0049',
    description: 'Ticket reopened by customer',
    timestamp: new Date('2026-03-20T11:00:00'),
    read: false,
  },
  {
    id: '3',
    ticketId: 'KT-0045',
    type: 'reminder',
    title: 'KT-0045',
    description: 'SLA deadline in 1h 12m - Critical priority',
    timestamp: new Date('2026-03-20T08:30:00'),
    read: false,
  },
  {
    id: '4',
    ticketId: 'KT-0047',
    type: 'assignment',
    title: 'KT-0047',
    description: 'New ticket assigned to your queue',
    timestamp: new Date('2026-03-20T07:45:00'),
    read: true,
  },
  {
    id: '5',
    ticketId: 'KT-0048',
    type: 'completion',
    title: 'KT-0048',
    description: 'Ticket marked as completed',
    timestamp: new Date('2026-03-16T14:30:00'),
    read: true,
  },
];
