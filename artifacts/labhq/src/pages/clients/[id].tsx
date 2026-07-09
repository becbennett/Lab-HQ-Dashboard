import React, { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { BreadcrumbPortal } from '@/components/layout/breadcrumb-portal';
import { mockClients, mockActivity, Client } from '@/data/clients';
import { StatusBadge } from '@/pages/clients/index';
import { Copy, Check } from 'lucide-react';

interface ChecklistItem {
  id: string;
  group: string;
  text: string;
  owner: 'You' | 'Client';
  checked: boolean;
}

export default function ClientDetailPage() {
  const [, params] = useRoute('/clients/:id');
  const clientId = params?.id;
  
  const client = mockClients.find(c => c.id === clientId);
  const [activeTab, setActiveTab] = useState<'overview' | 'setup' | 'checklist' | 'activity'>('overview');

  if (!client) {
    return <div className="p-8">Client not found</div>;
  }

  return (
    <>
      <BreadcrumbPortal>
        <Link href="/" className="hover:text-[#111827] transition-colors flex items-center gap-1.5">
          <span className="font-mono leading-none mt-[-2px]">&larr;</span> Clients
        </Link>
        <span className="mx-2 text-[#9E9CB0]">/</span>
        <span className="text-[#111827] font-medium">{client.name}</span>
      </BreadcrumbPortal>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-[20px] font-semibold text-[#111827]">{client.name}</h1>
          <StatusBadge status={client.status} />
        </div>
        <div className="flex gap-2">
          <button className="px-3 h-[32px] border border-[#E8E8EF] text-[13px] font-medium text-[#374151] rounded-[6px] hover:bg-[#FAFAFA] transition-colors">
            Open in GoHighLevel
          </button>
          <button 
            disabled={client.status === 'Live'}
            className={`px-3 h-[32px] text-[13px] font-medium text-white rounded-[6px] transition-colors ${
              client.status === 'Live' ? 'bg-[#9CA3AF] cursor-not-allowed' : 'bg-[#7C4DFF] hover:bg-[#6b42e0]'
            }`}
          >
            Mark live
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-[#E8E8EF] mb-8">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'setup', label: 'Setup answers' },
          { id: 'checklist', label: 'Checklist' },
          { id: 'activity', label: 'Activity' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`h-[36px] text-[13px] font-medium relative ${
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

      {/* Tab Content */}
      <div className="pb-12">
        {activeTab === 'overview' && <OverviewTab client={client} />}
        {activeTab === 'setup' && <SetupTab client={client} />}
        {activeTab === 'checklist' && <ChecklistTab clientId={client.id} />}
        {activeTab === 'activity' && <ActivityTab />}
      </div>
    </>
  );
}

// Sub-components for tabs

function OverviewTab({ client }: { client: Client }) {
  const [copiedId, setCopiedId] = useState(false);

  const copyId = () => {
    navigator.clipboard.writeText(client.locationId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1500);
  };

  const formattedDate = new Date(client.deployedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  return (
    <div className="space-y-12 max-w-[800px]">
      {/* 2 Col Grid */}
      <div className="grid grid-cols-2 gap-x-12">
        <div className="space-y-0">
          <div className="flex py-3 border-b border-[#E8E8EF]">
            <span className="w-[140px] text-[13px] text-[#6B6980]">Deployed</span>
            <span className="text-[13px] text-[#111827] font-medium">{formattedDate}</span>
          </div>
          <div className="flex py-3 border-b border-[#E8E8EF]">
            <span className="w-[140px] text-[13px] text-[#6B6980]">Location ID</span>
            <span className="text-[13px] text-[#111827] font-mono flex items-center gap-2 group">
              {client.locationId}
              <button onClick={copyId} className="text-[#9E9CB0] hover:text-[#111827] opacity-0 group-hover:opacity-100 transition-opacity">
                {copiedId ? <Check size={12} className="text-[#16A34A]" /> : <Copy size={12} />}
              </button>
            </span>
          </div>
          <div className="flex py-3 border-b border-[#E8E8EF]">
            <span className="w-[140px] text-[13px] text-[#6B6980]">Phone connected</span>
            <span className="text-[13px] text-[#111827] font-medium flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${client.phoneConnected ? 'bg-[#22C55E]' : 'bg-[#9CA3AF]'}`} />
              {client.phoneConnected ? 'Yes' : 'No'}
            </span>
          </div>
        </div>
        
        <div className="space-y-0">
          <div className="flex py-3 border-b border-[#E8E8EF]">
            <span className="w-[140px] text-[13px] text-[#6B6980]">Calendar connected</span>
            <span className="text-[13px] text-[#111827] font-medium flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${client.calendarConnected ? 'bg-[#22C55E]' : 'bg-[#9CA3AF]'}`} />
              {client.calendarConnected ? 'Yes' : 'No'}
            </span>
          </div>
          <div className="flex py-3 border-b border-[#E8E8EF]">
            <span className="w-[140px] text-[13px] text-[#6B6980]">Niche</span>
            <span className="text-[13px] text-[#111827] font-medium">{client.niche}</span>
          </div>
          <div className="flex py-3 border-b border-[#E8E8EF]">
            <span className="w-[140px] text-[13px] text-[#6B6980]">Owner</span>
            <span className="text-[13px] text-[#111827] font-medium">{client.owner}</span>
          </div>
        </div>
      </div>

      {/* Vertical Stepper */}
      <div className="pt-4">
        <h3 className="text-[14px] font-medium text-[#111827] mb-6">Fulfillment status</h3>
        <div className="relative pl-[11px] space-y-6">
          <div className="absolute left-[15px] top-[12px] bottom-[12px] w-[1px] bg-[#E8E8EF]" />
          
          {['Deployed', 'Setting up', 'QA', 'Live'].map((step, idx) => {
            const statusMap: Record<string, number> = { 'Deployed': 0, 'Setting up': 1, 'QA': 2, 'Live': 3, 'Attention': 1 };
            const currentIdx = statusMap[client.status] ?? 0;
            
            let isPast = idx < currentIdx;
            let isCurrent = idx === currentIdx;
            
            return (
              <div key={step} className="flex items-center gap-4 relative z-10">
                <div className={`w-[9px] h-[9px] rounded-full flex items-center justify-center bg-white relative outline outline-2 outline-white ${
                  isPast ? 'text-[#22C55E]' : isCurrent ? 'bg-[#7C4DFF]' : 'bg-[#D1D5DB]'
                }`}>
                  {isPast && <Check size={9} strokeWidth={4} className="bg-white rounded-full" />}
                </div>
                <span className={`text-[13px] ${isCurrent ? 'font-semibold text-[#111827]' : 'text-[#6B6980]'}`}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SetupTab({ client }: { client: Client }) {
  const fields = [
    { label: 'Business name', value: client.name },
    { label: 'Location', value: client.address },
    { label: 'Phone number', value: client.phone },
    { label: 'Primary contact', value: client.primaryContact },
    { label: 'Email', value: client.email },
    { label: 'Monthly budget', value: client.budget },
    { label: 'Goals', value: client.goals },
  ];

  return (
    <div className="max-w-[600px] space-y-0">
      {fields.map((f, i) => (
        <div key={i} className="flex py-3 border-b border-[#E8E8EF]">
          <span className="w-[180px] text-[13px] text-[#6B6980] flex-shrink-0">{f.label}</span>
          <span className="text-[13px] text-[#111827]">{f.value}</span>
        </div>
      ))}
    </div>
  );
}

const DEFAULT_CHECKLIST = [
  { id: 'c1', group: 'In the account', text: 'Import snapshot', owner: 'You', checked: false },
  { id: 'c2', group: 'In the account', text: 'Configure custom values', owner: 'You', checked: false },
  { id: 'c3', group: 'In the account', text: 'Set up sub-account branding', owner: 'You', checked: false },
  
  { id: 'c4', group: 'With the client', text: 'Share onboarding form link', owner: 'You', checked: false },
  { id: 'c5', group: 'With the client', text: 'Client completes intake form', owner: 'Client', checked: false },
  { id: 'c6', group: 'With the client', text: 'Confirm contact details', owner: 'You', checked: false },
  
  { id: 'c7', group: 'QA', text: 'Test automation triggers', owner: 'You', checked: false },
  { id: 'c8', group: 'QA', text: 'Verify lead form submission', owner: 'You', checked: false },
  { id: 'c9', group: 'QA', text: 'Check calendar integration', owner: 'You', checked: false },
  
  { id: 'c10', group: 'Go live', text: 'Remove test contacts', owner: 'You', checked: false },
  { id: 'c11', group: 'Go live', text: 'Set live date in system', owner: 'You', checked: false },
  { id: 'c12', group: 'Go live', text: 'Notify client via email', owner: 'You', checked: false },
];

function ChecklistTab({ clientId }: { clientId: string }) {
  const storageKey = `labhq-checklist-${clientId}`;
  const [items, setItems] = useState<ChecklistItem[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved) as ChecklistItem[];
    } catch (_) {}
    return DEFAULT_CHECKLIST;
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey]);

  const toggle = (id: string) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, checked: !it.checked } : it));
  };

  const progress = Math.round((items.filter(i => i.checked).length / items.length) * 100);

  const groups = ['In the account', 'With the client', 'QA', 'Go live'];

  return (
    <div className="max-w-[700px]">
      {/* Progress Bar */}
      <div className="h-[4px] w-full bg-[#F3F4F6] rounded-[2px] mb-8 overflow-hidden">
        <div className="h-full bg-[#7C4DFF] transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="space-y-8">
        {groups.map(group => {
          const groupItems = items.filter(i => i.group === group);
          return (
            <div key={group}>
              <h4 className="text-[12px] font-medium text-[#9CA3AF] uppercase tracking-wide mb-2">{group}</h4>
              <div className="border-t border-[#E8E8EF]">
                {groupItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => toggle(item.id)}
                    className="flex items-center justify-between py-2.5 border-b border-[#E8E8EF] cursor-pointer group hover:bg-[#FAFAFA] -mx-3 px-3 transition-colors rounded-[4px]"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-[16px] h-[16px] rounded-[4px] border flex items-center justify-center transition-colors flex-shrink-0 ${
                        item.checked ? 'bg-[#7C4DFF] border-[#7C4DFF]' : 'border-[#D1D5DB] bg-white group-hover:border-[#9CA3AF]'
                      }`}>
                        {item.checked && <Check size={12} strokeWidth={3} className="text-white" />}
                      </div>
                      <span className={`text-[13px] select-none ${
                        item.checked ? 'text-[#9CA3AF] line-through' : 'text-[#111827]'
                      }`}>
                        {item.text}
                      </span>
                    </div>
                    <span className={`text-[11px] px-1.5 py-0.5 rounded-[4px] font-medium ${
                      item.owner === 'You' ? 'bg-[#EDE9FE] text-[#7C4DFF]' : 'bg-[#FEF3C7] text-[#B45309]'
                    }`}>
                      {item.owner}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ActivityTab() {
  return (
    <div className="max-w-[600px] relative pl-[16px] py-2">
      <div className="absolute left-[19px] top-0 bottom-0 w-[1px] bg-[#E8E8EF]" />
      
      <div className="space-y-0">
        {mockActivity.map((entry, idx) => {
          const isRecent = idx < 3;
          return (
            <div key={entry.id} className="relative flex items-center h-[40px] group">
              <div className={`absolute left-[-16px] w-[8px] h-[8px] rounded-full outline outline-[4px] outline-white z-10 ${
                isRecent ? 'bg-[#7C4DFF]' : 'bg-[#D1D5DB]'
              }`} />
              <div className="pl-6 flex items-center">
                <span className="text-[13px] text-[#374151]">{entry.text}</span>
                <span className="text-[12px] text-[#9CA3AF] ml-2">· {entry.dateStr}, {entry.timestamp}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
