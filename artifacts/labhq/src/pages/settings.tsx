import React, { useState } from 'react';
import { MoreVertical, Download, Plus, Check } from 'lucide-react';

// ─── Shared primitives ────────────────────────────────────────────────────────

const inputCls =
  'w-full h-[32px] px-3 text-[13px] border border-[#E8E8EF] rounded-[6px] outline-none focus:border-[#7C4DFF] focus:ring-1 focus:ring-[#7C4DFF] transition-colors bg-white';

const selectCls =
  'w-full h-[32px] px-3 text-[13px] border border-[#E8E8EF] rounded-[6px] outline-none focus:border-[#7C4DFF] focus:ring-1 focus:ring-[#7C4DFF] transition-colors bg-white appearance-none cursor-pointer';

const SAVE_BAR = (saved: boolean, onSave: () => void) => (
  <div className="fixed bottom-6 right-6 z-50">
    <div className="flex items-center gap-2 bg-white border border-[#E8E8EF] rounded-[8px] shadow-[0_4px_20px_rgba(0,0,0,0.12)] px-4 py-3">
      <span className="text-[13px] text-[#6B6980]">Unsaved changes</span>
      <button
        onClick={onSave}
        className="h-[30px] px-3 text-[13px] font-medium text-white bg-[#7C4DFF] rounded-[6px] hover:bg-[#6b42e0] transition-colors"
      >
        {saved ? '✓ Saved' : 'Save changes'}
      </button>
    </div>
  </div>
);

// Two-column form row: label fixed left, control fills right (max 560px)
function SettingsRow({
  label,
  help,
  children,
}: {
  label: string;
  help?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between py-4 border-b border-[#E8E8EF] gap-6">
      <div className="w-[260px] flex-shrink-0">
        <p className="text-[13px] font-medium text-[#111827]">{label}</p>
        {help && <p className="text-[12px] text-[#9CA3AF] mt-0.5">{help}</p>}
      </div>
      <div className="flex-1 max-w-[560px]">{children}</div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

type Tab = 'general' | 'team' | 'billing' | 'notifications';

const TABS: { id: Tab; label: string }[] = [
  { id: 'general',       label: 'General' },
  { id: 'team',          label: 'Team' },
  { id: 'billing',       label: 'Billing' },
  { id: 'notifications', label: 'Notifications' },
];

// ─── General tab ─────────────────────────────────────────────────────────────

function GeneralTab() {
  const [agencyName, setAgencyName] = useState('Growth Lab Co');
  const [subdomain, setSubdomain]   = useState('growthlab');
  const [timezone, setTimezone]     = useState('America/Chicago');
  const [dirty, setDirty]           = useState(false);
  const [saved, setSaved]           = useState(false);

  const mark = () => { setDirty(true); setSaved(false); };
  const save = () => { setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <>
      <SettingsRow label="Agency name" help="Shown throughout your workspace">
        <input className={inputCls} value={agencyName} onChange={(e) => { setAgencyName(e.target.value); mark(); }} />
      </SettingsRow>
      <SettingsRow label="Subdomain" help="Your client portal URL">
        <div className="flex items-center gap-1">
          <input className={`${inputCls} flex-1`} value={subdomain} onChange={(e) => { setSubdomain(e.target.value); mark(); }} />
          <span className="text-[13px] text-[#9CA3AF] whitespace-nowrap">.labhq.co</span>
        </div>
      </SettingsRow>
      <SettingsRow label="Timezone" help="Used for scheduling and reports">
        <div className="relative">
          <select className={selectCls} value={timezone} onChange={(e) => { setTimezone(e.target.value); mark(); }}>
            <option value="America/Chicago">America/Chicago (CST)</option>
            <option value="America/New_York">America/New_York (EST)</option>
            <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
            <option value="America/Denver">America/Denver (MST)</option>
            <option value="Europe/London">Europe/London (GMT)</option>
            <option value="Australia/Sydney">Australia/Sydney (AEST)</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </SettingsRow>

      {dirty && SAVE_BAR(saved, save)}
    </>
  );
}

// ─── Team tab ─────────────────────────────────────────────────────────────────

interface TeamMember { id: string; initials: string; name: string; email: string; role: 'Owner' | 'Admin' | 'Member'; }

const INITIAL_TEAM: TeamMember[] = [
  { id: 't1', initials: 'BB', name: 'Brad Bauer',   email: 'brad@growthlab.co',  role: 'Owner' },
  { id: 't2', initials: 'S',  name: 'Sarah Nguyen', email: 'sarah@growthlab.co', role: 'Admin' },
  { id: 't3', initials: 'M',  name: 'Mike Torres',  email: 'mike@growthlab.co',  role: 'Member' },
  { id: 't4', initials: 'J',  name: 'James Clark',  email: 'james@growthlab.co', role: 'Member' },
];

const ROLE_STYLE: Record<TeamMember['role'], string> = {
  Owner:  'bg-[#EDE9FE] text-[#7C4DFF]',
  Admin:  'bg-[#DBEAFE] text-[#1D4ED8]',
  Member: 'bg-[#F4F4F8] text-[#6B6980]',
};

function TeamTab() {
  const [members] = useState<TeamMember[]>(INITIAL_TEAM);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteSent, setInviteSent] = useState(false);

  const sendInvite = () => {
    if (!inviteEmail.trim()) return;
    setInviteSent(true);
    setTimeout(() => { setInviteSent(false); setInviteEmail(''); setInviteOpen(false); }, 2000);
  };

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-[13px] text-[#6B6980]">{members.length} members</p>
        <button
          onClick={() => setInviteOpen(true)}
          className="flex items-center gap-1.5 h-[30px] px-3 text-[12px] font-medium text-[#374151] border border-[#E8E8EF] rounded-[6px] bg-white hover:bg-[#FAFAFA] transition-colors"
        >
          <Plus size={12} />
          Invite member
        </button>
      </div>

      {/* Member rows */}
      <div className="border border-[#E8E8EF] rounded-[8px] overflow-hidden">
        {members.map((m, idx) => (
          <div key={m.id} className={`flex items-center px-4 h-[52px] gap-3 ${idx < members.length - 1 ? 'border-b border-[#E8E8EF]' : ''}`}>
            <div className="w-[32px] h-[32px] rounded-full bg-[#F1F0F7] text-[#6B6980] flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
              {m.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-[#111827]">{m.name}</p>
              <p className="text-[12px] text-[#9CA3AF]">{m.email}</p>
            </div>
            <span className={`text-[11px] font-medium px-1.5 py-0.5 rounded-[4px] ${ROLE_STYLE[m.role]}`}>
              {m.role}
            </span>
            {m.role !== 'Owner' && (
              <button className="w-[24px] h-[24px] flex items-center justify-center text-[#9E9CB0] hover:text-[#374151] hover:bg-[#F4F4F8] rounded-[4px] transition-colors">
                <MoreVertical size={14} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Invite modal */}
      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
          <div className="bg-white rounded-[8px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] w-[380px] border border-[#E8E8EF] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E8E8EF]">
              <h2 className="text-[15px] font-semibold text-[#111827]">Invite team member</h2>
            </div>
            <div className="p-5 space-y-3">
              <div>
                <label className="text-[12px] font-medium text-[#374151] block mb-1.5">Email address</label>
                <input
                  autoFocus
                  type="email"
                  placeholder="colleague@company.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendInvite()}
                  className={inputCls}
                />
              </div>
            </div>
            <div className="px-5 py-4 bg-[#FAFAFA] border-t border-[#E8E8EF] flex justify-end gap-2">
              <button onClick={() => setInviteOpen(false)} className="px-3 h-[30px] text-[13px] font-medium text-[#374151] border border-[#E8E8EF] rounded-[6px] bg-white hover:bg-[#FAFAFA]">
                Cancel
              </button>
              <button
                onClick={sendInvite}
                className="px-3 h-[30px] text-[13px] font-medium text-white bg-[#7C4DFF] rounded-[6px] hover:bg-[#6b42e0] flex items-center gap-1.5"
              >
                {inviteSent ? <><Check size={12} /> Sent!</> : 'Send invite'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Billing tab ─────────────────────────────────────────────────────────────

const INVOICES = [
  { date: 'Jul 1, 2026',  amount: '$397.00', status: 'Paid' },
  { date: 'Jun 1, 2026',  amount: '$397.00', status: 'Paid' },
  { date: 'May 1, 2026',  amount: '$397.00', status: 'Paid' },
  { date: 'Apr 1, 2026',  amount: '$397.00', status: 'Paid' },
  { date: 'Mar 1, 2026',  amount: '$397.00', status: 'Paid' },
];

function BillingTab() {
  return (
    <div className="space-y-8">
      {/* Plan card */}
      <div className="border border-[#E8E8EF] rounded-[8px] p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[15px] font-semibold text-[#111827]">Founding agency</span>
              <span className="text-[11px] font-medium text-[#7C4DFF] bg-[#EDE9FE] px-1.5 py-0.5 rounded-[4px]">Active</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[24px] font-semibold tabular-nums text-[#111827]">$397</span>
              <span className="text-[13px] text-[#6B6980]">/ month</span>
            </div>
            <p className="text-[12px] text-[#9CA3AF] mt-1">Billed annually — saves $794/yr</p>
          </div>
          <button className="h-[30px] px-3 text-[12px] font-medium text-[#374151] border border-[#E8E8EF] rounded-[6px] hover:bg-[#FAFAFA] transition-colors">
            Cancel plan
          </button>
        </div>
      </div>

      {/* Payment method */}
      <div>
        <h3 className="text-[13px] font-semibold text-[#111827] mb-3">Payment method</h3>
        <div className="flex items-center justify-between border border-[#E8E8EF] rounded-[8px] px-4 h-[48px]">
          <div className="flex items-center gap-3">
            <div className="w-[32px] h-[22px] bg-[#1A1F71] rounded-[3px] flex items-center justify-center">
              <span className="text-[8px] font-bold text-white tracking-wider">VISA</span>
            </div>
            <span className="text-[13px] text-[#111827]">Visa ····4242</span>
            <span className="text-[12px] text-[#9CA3AF]">Expires 09/27</span>
          </div>
          <button className="text-[13px] text-[#7C4DFF] hover:text-[#6b42e0] font-medium transition-colors">
            Edit
          </button>
        </div>
      </div>

      {/* Invoices */}
      <div>
        <h3 className="text-[13px] font-semibold text-[#111827] mb-3">Invoices</h3>
        <div className="border border-[#E8E8EF] rounded-[8px] overflow-hidden">
          {INVOICES.map((inv, idx) => (
            <div
              key={idx}
              className={`flex items-center px-4 h-[44px] gap-4 ${idx < INVOICES.length - 1 ? 'border-b border-[#E8E8EF]' : ''}`}
            >
              <span className="text-[13px] text-[#374151] w-[120px]">{inv.date}</span>
              <span className="text-[13px] font-medium tabular-nums text-[#111827] flex-1">{inv.amount}</span>
              <span className="text-[11px] font-medium text-[#16A34A] bg-[#F0FDF4] px-1.5 py-0.5 rounded-[4px]">
                {inv.status}
              </span>
              <button className="text-[#9E9CB0] hover:text-[#374151] transition-colors">
                <Download size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Notifications tab ────────────────────────────────────────────────────────

interface NotifToggle { id: string; label: string; help: string; default: boolean; }

const NOTIFS: NotifToggle[] = [
  { id: 'n1', label: 'New client deployed',      help: 'When a new client system goes live',                default: true  },
  { id: 'n2', label: 'Client needs attention',   help: 'When a client is flagged as requiring action',      default: true  },
  { id: 'n3', label: 'Checklist item overdue',   help: 'Items uncompleted 3+ days after deployment',        default: false },
  { id: 'n4', label: 'Weekly summary digest',    help: 'A Sunday round-up of all client progress',          default: true  },
  { id: 'n5', label: 'System updates',           help: 'Platform releases and maintenance windows',         default: false },
];

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-checked={on}
      role="switch"
      className={`w-[36px] h-[20px] rounded-full relative transition-colors flex-shrink-0 ${on ? 'bg-[#7C4DFF]' : 'bg-[#D1D5DB]'}`}
    >
      <div className={`absolute top-[2px] w-[16px] h-[16px] rounded-full bg-white shadow-sm transition-transform ${on ? 'translate-x-[18px]' : 'translate-x-[2px]'}`} />
    </button>
  );
}

function NotificationsTab() {
  const [states, setStates] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIFS.map((n) => [n.id, n.default]))
  );
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved]  = useState(false);

  const toggle = (id: string) => {
    setStates((s) => ({ ...s, [id]: !s[id] }));
    setDirty(true);
    setSaved(false);
  };

  const save = () => {
    setDirty(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <p className="text-[13px] text-[#6B6980] mb-5">Email notifications sent to brad@growthlab.co.</p>
      {NOTIFS.map((n, idx) => (
        <div
          key={n.id}
          className={`flex items-center justify-between py-4 ${idx < NOTIFS.length - 1 ? 'border-b border-[#E8E8EF]' : ''}`}
        >
          <div>
            <p className="text-[13px] font-medium text-[#111827]">{n.label}</p>
            <p className="text-[12px] text-[#9CA3AF] mt-0.5">{n.help}</p>
          </div>
          <Toggle on={states[n.id]} onToggle={() => toggle(n.id)} />
        </div>
      ))}

      {dirty && SAVE_BAR(saved, save)}
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('general');

  return (
    <>
      <div className="mb-6">
        <h1 className="text-[20px] font-semibold text-[#111827] leading-tight">Settings</h1>
      </div>

      {/* Underline tabs */}
      <div className="flex gap-6 border-b border-[#E8E8EF] mb-8">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`h-[36px] text-[13px] font-medium relative transition-colors ${
              activeTab === tab.id ? 'text-[#111827]' : 'text-[#6B6980] hover:text-[#374151]'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#7C4DFF]" />
            )}
          </button>
        ))}
      </div>

      {activeTab === 'general'       && <GeneralTab />}
      {activeTab === 'team'          && <TeamTab />}
      {activeTab === 'billing'       && <BillingTab />}
      {activeTab === 'notifications' && <NotificationsTab />}
    </>
  );
}
