export type ClientStatus = 'Live' | 'QA' | 'Setting up' | 'Attention';

export interface Client {
  id: string;
  name: string;
  status: ClientStatus;
  progress: number;
  owner: string;
  deployedAt: string; // ISO or relative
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
  colorTheme: string; // Tailwind bg color class
}

const colorThemes = [
  'bg-[#E8F4FD] text-[#0369A1]',
  'bg-[#FEF3C7] text-[#B45309]',
  'bg-[#D1FAE5] text-[#047857]',
  'bg-[#EDE9FE] text-[#6D28D9]',
  'bg-[#FEE2E2] text-[#B91C1C]'
];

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
    colorTheme: colorThemes[0]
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
    colorTheme: colorThemes[1]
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
    colorTheme: colorThemes[2]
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
    colorTheme: colorThemes[3]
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
    colorTheme: colorThemes[4]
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
    colorTheme: colorThemes[0]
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
    colorTheme: colorThemes[1]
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
    colorTheme: colorThemes[2]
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
    colorTheme: colorThemes[3]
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
    colorTheme: colorThemes[4]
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
    colorTheme: colorThemes[0]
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
    colorTheme: colorThemes[1]
  }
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
  { id: '7', text: 'Calendar integration verified', timestamp: '3:52pm', dateStr: 'Jul 11' }
].reverse(); // Newest first
