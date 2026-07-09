export type ClientStatus = 'Live' | 'QA' | 'Setting up' | 'Attention';

export interface Client {
  id: string;
  name: string;
  status: ClientStatus;
  progress: number;
  owner: string;
  deployedAt: string;
  deployedRelative: string;
  niche: string;
  locationId: string;
  phoneConnected: boolean;
  calendarConnected: boolean;
  budget: string;
  goals: string;
  address: string;
  phone: string;
  primaryContact: string;
  email: string;
  initials: string;
  colorTheme: string; // kept for compat, not used in avatars
}

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'Studio One Fitness',
    status: 'Live',
    progress: 100,
    owner: 'Sarah',
    deployedAt: '2025-07-07T14:14:00Z',
    deployedRelative: '2 days ago',
    niche: 'Gym',
    locationId: 'GHL-4892-XK',
    phoneConnected: true,
    calendarConnected: true,
    budget: '$2,500',
    goals: 'Increase member retention, automate class reminders',
    address: '1240 Oak Street, Austin TX',
    phone: '+1 (512) 844-2910',
    primaryContact: 'Jordan Mills',
    email: 'jordan@studioone.com',
    initials: 'S',
    colorTheme: '',
  },
  {
    id: '2',
    name: 'Coastal Plumbing',
    status: 'Attention',
    progress: 40,
    owner: 'Mike',
    deployedAt: '2025-04-10T09:00:00Z',
    deployedRelative: '3 months ago',
    niche: 'Trades',
    locationId: 'GHL-9921-CP',
    phoneConnected: false,
    calendarConnected: false,
    budget: '$1,200',
    goals: 'More emergency call-outs',
    address: '88 Waterway Dr, Miami FL',
    phone: '+1 (305) 992-1111',
    primaryContact: 'Dave Waters',
    email: 'dave@coastalplumbing.com',
    initials: 'C',
    colorTheme: '',
  },
  {
    id: '3',
    name: 'Shine Dental',
    status: 'Live',
    progress: 100,
    owner: 'Sarah',
    deployedAt: '2025-07-02T10:00:00Z',
    deployedRelative: '1 week ago',
    niche: 'Dental',
    locationId: 'GHL-3341-SD',
    phoneConnected: true,
    calendarConnected: false,
    budget: '$4,000',
    goals: 'Automate hygiene appointments',
    address: '400 Pearl St, Seattle WA',
    phone: '+1 (206) 555-0199',
    primaryContact: 'Dr. Emily Chen',
    email: 'hello@shinedental.com',
    initials: 'S',
    colorTheme: '',
  },
  {
    id: '4',
    name: 'Peak Performance Gym',
    status: 'Live',
    progress: 100,
    owner: 'James',
    deployedAt: '2025-06-10T12:00:00Z',
    deployedRelative: '1 month ago',
    niche: 'Gym',
    locationId: 'GHL-1122-PP',
    phoneConnected: true,
    calendarConnected: true,
    budget: '$3,000',
    goals: 'Lead gen for new location',
    address: '10 Summit Ave, Denver CO',
    phone: '+1 (303) 444-5555',
    primaryContact: 'Marcus Johnson',
    email: 'marcus@peakgym.com',
    initials: 'P',
    colorTheme: '',
  },
  {
    id: '5',
    name: 'Riverside Physio',
    status: 'Setting up',
    progress: 20,
    owner: 'Mike',
    deployedAt: '2025-07-04T08:00:00Z',
    deployedRelative: '5 days ago',
    niche: 'Physio',
    locationId: 'GHL-8877-RP',
    phoneConnected: false,
    calendarConnected: false,
    budget: '$1,500',
    goals: 'Online booking setup',
    address: '22 River Rd, Portland OR',
    phone: '+1 (503) 222-3333',
    primaryContact: 'Anna Smith',
    email: 'anna@riversidephysio.com',
    initials: 'R',
    colorTheme: '',
  },
  {
    id: '6',
    name: 'TrueNorth HVAC',
    status: 'Setting up',
    progress: 60,
    owner: 'James',
    deployedAt: '2025-06-25T11:00:00Z',
    deployedRelative: '2 weeks ago',
    niche: 'Trades',
    locationId: 'GHL-5566-TN',
    phoneConnected: true,
    calendarConnected: false,
    budget: '$2,000',
    goals: 'Seasonal maintenance campaigns',
    address: '500 North Blvd, Chicago IL',
    phone: '+1 (312) 888-9999',
    primaryContact: 'Tom Hardy',
    email: 'tom@truenorthhvac.com',
    initials: 'T',
    colorTheme: '',
  },
  {
    id: '7',
    name: 'Luminary Skin Clinic',
    status: 'Live',
    progress: 100,
    owner: 'Sarah',
    deployedAt: '2025-05-25T15:00:00Z',
    deployedRelative: '6 weeks ago',
    niche: 'Beauty',
    locationId: 'GHL-7788-LS',
    phoneConnected: true,
    calendarConnected: true,
    budget: '$3,500',
    goals: 'High-ticket service funnels',
    address: '77 Glow Ave, Los Angeles CA',
    phone: '+1 (310) 777-8888',
    primaryContact: 'Jessica Alba',
    email: 'info@luminaryskin.com',
    initials: 'L',
    colorTheme: '',
  },
  {
    id: '8',
    name: 'Ironclad MMA',
    status: 'Live',
    progress: 100,
    owner: 'Mike',
    deployedAt: '2025-05-10T16:00:00Z',
    deployedRelative: '2 months ago',
    niche: 'Gym',
    locationId: 'GHL-9900-IM',
    phoneConnected: true,
    calendarConnected: true,
    budget: '$1,800',
    goals: 'Trial signups and follow-ups',
    address: '90 Fighter St, Las Vegas NV',
    phone: '+1 (702) 111-2222',
    primaryContact: 'Dana White',
    email: 'dana@ironcladmma.com',
    initials: 'I',
    colorTheme: '',
  },
  {
    id: '9',
    name: 'Elevate CrossFit',
    status: 'Live',
    progress: 100,
    owner: 'James',
    deployedAt: '2025-04-20T10:00:00Z',
    deployedRelative: '11 weeks ago',
    niche: 'Gym',
    locationId: 'GHL-2244-EC',
    phoneConnected: true,
    calendarConnected: true,
    budget: '$2,200',
    goals: 'Class fill rates and drop-in bookings',
    address: '330 Barbell Blvd, Phoenix AZ',
    phone: '+1 (602) 333-4444',
    primaryContact: 'Kyle Reese',
    email: 'kyle@elevatecrossfit.com',
    initials: 'E',
    colorTheme: '',
  },
  {
    id: '10',
    name: 'Prestige Auto Detailing',
    status: 'Live',
    progress: 100,
    owner: 'Sarah',
    deployedAt: '2025-03-15T09:00:00Z',
    deployedRelative: '4 months ago',
    niche: 'Trades',
    locationId: 'GHL-6677-PA',
    phoneConnected: true,
    calendarConnected: true,
    budget: '$1,600',
    goals: 'Repeat bookings and package upsells',
    address: '55 Shine Way, Nashville TN',
    phone: '+1 (615) 222-7777',
    primaryContact: 'Marco Rossi',
    email: 'marco@prestigeauto.com',
    initials: 'P',
    colorTheme: '',
  },
  {
    id: '11',
    name: 'Clarity Optometry',
    status: 'Live',
    progress: 100,
    owner: 'James',
    deployedAt: '2025-02-28T14:00:00Z',
    deployedRelative: '5 months ago',
    niche: 'Health',
    locationId: 'GHL-3388-CO',
    phoneConnected: true,
    calendarConnected: true,
    budget: '$3,200',
    goals: 'Annual exam reminders and recall campaigns',
    address: '200 Vision St, Boston MA',
    phone: '+1 (617) 555-0100',
    primaryContact: 'Dr. Rachel Kim',
    email: 'hello@clarityoptometry.com',
    initials: 'C',
    colorTheme: '',
  },
  {
    id: '12',
    name: 'Blueprint Builders',
    status: 'Setting up',
    progress: 35,
    owner: 'Mike',
    deployedAt: '2025-07-06T08:00:00Z',
    deployedRelative: '3 days ago',
    niche: 'Trades',
    locationId: 'GHL-4411-BB',
    phoneConnected: false,
    calendarConnected: false,
    budget: '$1,900',
    goals: 'Quote follow-up automation',
    address: '14 Hammer Ln, Dallas TX',
    phone: '+1 (214) 900-1234',
    primaryContact: 'Steve Barker',
    email: 'steve@blueprintbuilders.com',
    initials: 'B',
    colorTheme: '',
  },
];

export interface ActivityEntry {
  id: string;
  text: string;
  timestamp: string;
  dateStr: string;
}

export const mockActivity: ActivityEntry[] = [
  { id: '1', text: 'System deployed', timestamp: '2:14pm', dateStr: 'Jul 7' },
  { id: '2', text: 'Custom values synced', timestamp: '4:30pm', dateStr: 'Jul 7' },
  { id: '3', text: 'Onboarding link sent to client', timestamp: '10:02am', dateStr: 'Jul 8' },
  { id: '4', text: 'Client completed intake form', timestamp: '2:17pm', dateStr: 'Jul 9' },
  { id: '5', text: 'Checklist item completed: Import snapshot', timestamp: '9:44am', dateStr: 'Jul 10' },
  { id: '6', text: 'QA review started', timestamp: '11:00am', dateStr: 'Jul 11' },
  { id: '7', text: 'Calendar integration verified', timestamp: '3:52pm', dateStr: 'Jul 11' },
].reverse();

// ─── Shared checklist types ───────────────────────────────────────────────────

export interface ChecklistItem {
  id: string;
  group: string;
  text: string;
  owner: 'You' | 'Client';
  checked: boolean;
}

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: 'c1',  group: 'In the account',  text: 'Import snapshot',                  owner: 'You',    checked: false },
  { id: 'c2',  group: 'In the account',  text: 'Configure custom values',           owner: 'You',    checked: false },
  { id: 'c3',  group: 'In the account',  text: 'Set up sub-account branding',       owner: 'You',    checked: false },
  { id: 'c4',  group: 'With the client', text: 'Share onboarding form link',        owner: 'You',    checked: false },
  { id: 'c5',  group: 'With the client', text: 'Client completes intake form',      owner: 'Client', checked: false },
  { id: 'c6',  group: 'With the client', text: 'Confirm contact details',           owner: 'You',    checked: false },
  { id: 'c7',  group: 'QA',              text: 'Test automation triggers',          owner: 'You',    checked: false },
  { id: 'c8',  group: 'QA',              text: 'Verify lead form submission',       owner: 'You',    checked: false },
  { id: 'c9',  group: 'QA',              text: 'Check calendar integration',        owner: 'You',    checked: false },
  { id: 'c10', group: 'Go live',         text: 'Remove test contacts',              owner: 'You',    checked: false },
  { id: 'c11', group: 'Go live',         text: 'Set live date in system',           owner: 'You',    checked: false },
  { id: 'c12', group: 'Go live',         text: 'Notify client via email',           owner: 'You',    checked: false },
];

// ─── Global cross-client activity ────────────────────────────────────────────

export type GlobalActivityType = 'deployment' | 'go-live' | 'attention' | 'setup' | 'general';

export interface GlobalActivityEntry {
  id: string;
  clientId: string;
  clientName: string;
  type: GlobalActivityType;
  text: string;
  timestamp: string;
  dateGroup: string; // 'Today' | 'Yesterday' | 'Jul 7' etc.
}

export const mockGlobalActivity: GlobalActivityEntry[] = [
  // Today
  { id: 'g1',  clientId: '1',  clientName: 'Studio One Fitness',    type: 'go-live',    text: 'Marked as live',                        timestamp: '9:12am',  dateGroup: 'Today' },
  { id: 'g2',  clientId: '12', clientName: 'Blueprint Builders',    type: 'attention',  text: 'Phone connection failed to verify',      timestamp: '8:44am',  dateGroup: 'Today' },
  { id: 'g3',  clientId: '5',  clientName: 'Riverside Physio',      type: 'setup',      text: 'Client completed intake form',           timestamp: '8:05am',  dateGroup: 'Today' },
  // Yesterday
  { id: 'g4',  clientId: '2',  clientName: 'Coastal Plumbing',      type: 'attention',  text: 'Automation trigger errors detected',     timestamp: '4:20pm',  dateGroup: 'Yesterday' },
  { id: 'g5',  clientId: '6',  clientName: 'TrueNorth HVAC',        type: 'setup',      text: 'Calendar integration connected',         timestamp: '2:58pm',  dateGroup: 'Yesterday' },
  { id: 'g6',  clientId: '3',  clientName: 'Shine Dental',          type: 'setup',      text: 'Client reviewed and approved setup',    timestamp: '11:30am', dateGroup: 'Yesterday' },
  // Jul 7
  { id: 'g7',  clientId: '12', clientName: 'Blueprint Builders',    type: 'deployment', text: 'System deployed',                       timestamp: '8:00am',  dateGroup: 'Jul 7' },
  { id: 'g8',  clientId: '5',  clientName: 'Riverside Physio',      type: 'deployment', text: 'System deployed',                       timestamp: '7:45am',  dateGroup: 'Jul 7' },
  { id: 'g9',  clientId: '1',  clientName: 'Studio One Fitness',    type: 'setup',      text: 'Custom values synced',                  timestamp: '4:30pm',  dateGroup: 'Jul 7' },
  // Jul 6
  { id: 'g10', clientId: '6',  clientName: 'TrueNorth HVAC',        type: 'setup',      text: 'Snapshot imported successfully',        timestamp: '3:15pm',  dateGroup: 'Jul 6' },
  { id: 'g11', clientId: '3',  clientName: 'Shine Dental',          type: 'go-live',    text: 'Marked as live',                        timestamp: '10:00am', dateGroup: 'Jul 6' },
  // Jul 5
  { id: 'g12', clientId: '2',  clientName: 'Coastal Plumbing',      type: 'attention',  text: 'Flagged — low onboarding engagement',   timestamp: '1:45pm',  dateGroup: 'Jul 5' },
  { id: 'g13', clientId: '7',  clientName: 'Luminary Skin Clinic',  type: 'setup',      text: 'QA review passed',                      timestamp: '11:20am', dateGroup: 'Jul 5' },
  // Jul 4
  { id: 'g14', clientId: '5',  clientName: 'Riverside Physio',      type: 'setup',      text: 'Onboarding form sent to client',        timestamp: '9:00am',  dateGroup: 'Jul 4' },
  { id: 'g15', clientId: '8',  clientName: 'Ironclad MMA',          type: 'general',    text: 'Final invoice sent',                    timestamp: '2:30pm',  dateGroup: 'Jul 4' },
  // Jul 2
  { id: 'g16', clientId: '3',  clientName: 'Shine Dental',          type: 'deployment', text: 'System deployed',                       timestamp: '10:00am', dateGroup: 'Jul 2' },
];

export const GLOBAL_ACTIVITY_DATE_ORDER = ['Today', 'Yesterday', 'Jul 7', 'Jul 6', 'Jul 5', 'Jul 4', 'Jul 2'];
