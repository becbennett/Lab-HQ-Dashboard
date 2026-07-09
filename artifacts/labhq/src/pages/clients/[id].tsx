import React, { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { BreadcrumbPortal } from '@/components/layout/breadcrumb-portal';
import { mockClients, mockActivity, Client, DEFAULT_CHECKLIST, ChecklistItem } from '@/data/clients';
import { StatusBadge } from '@/pages/clients/index';
import { Copy, Check, ChevronLeft, Download } from 'lucide-react';

export default function ClientDetailPage() {
  const [, params] = useRoute('/clients/:id');
  const clientId = params?.id;
  const client = mockClients.find((c) => c.id === clientId);
  const [activeTab, setActiveTab] = useState<'overview' | 'setup' | 'checklist' | 'activity'>('overview');

  if (!client) {
    return <div className="p-8 text-[13px] text-[#6B6980]">Client not found</div>;
  }

  return (
    <>
      <BreadcrumbPortal>
        <Link href="/" className="hover:text-[#111827] transition-colors flex items-center gap-1">
          <ChevronLeft size={13} strokeWidth={2.5} />
          Clients
        </Link>
        <span className="mx-2 text-[#D1D5DB]">/</span>
        <span className="text-[#111827] font-medium">{client.name}</span>
      </BreadcrumbPortal>

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <Link href="/" className="text-[#9CA3AF] hover:text-[#374151] transition-colors -ml-0.5">
            <ChevronLeft size={18} strokeWidth={2} />
          </Link>
          <h1 className="text-[20px] font-semibold text-[#111827]">{client.name}</h1>
          <StatusBadge status={client.status} />
        </div>
        <div className="flex gap-2">
          <button className="px-3 h-[30px] border border-[#E8E8EF] text-[13px] font-medium text-[#374151] rounded-[6px] hover:bg-[#FAFAFA] transition-colors">
            Open in GoHighLevel
          </button>
          <button
            disabled={client.status === 'Live'}
            className={`px-3 h-[30px] text-[13px] font-medium text-white rounded-[6px] transition-colors ${
              client.status === 'Live'
                ? 'bg-[#9CA3AF] cursor-not-allowed'
                : 'bg-[#7C4DFF] hover:bg-[#6b42e0]'
            }`}
          >
            Mark live
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-5 border-b border-[#E8E8EF] mb-8">
        {[
          { id: 'overview',  label: 'Overview' },
          { id: 'setup',     label: 'Setup answers' },
          { id: 'checklist', label: 'Checklist' },
          { id: 'activity',  label: 'Activity' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`h-[34px] text-[13px] font-medium relative transition-colors ${
              activeTab === tab.id ? 'text-[#111827]' : 'text-[#6B6980] hover:text-[#374151]'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#7C4DFF] rounded-t-[1px]" />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="pb-12">
        {activeTab === 'overview'  && <OverviewTab  client={client} />}
        {activeTab === 'setup'     && <SetupTab     client={client} />}
        {activeTab === 'checklist' && <ChecklistTab clientId={client.id} />}
        {activeTab === 'activity'  && <ActivityTab />}
      </div>
    </>
  );
}

// ─── Overview ─────────────────────────────────────────────────────────────────

function OverviewTab({ client }: { client: Client }) {
  const [copiedId, setCopiedId] = useState(false);

  const copyId = () => {
    navigator.clipboard.writeText(client.locationId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1500);
  };

  const formattedDate = new Date(client.deployedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <div className="space-y-10 max-w-[800px]">
      {/* Details grid */}
      <div className="grid grid-cols-2 gap-x-12">
        <div>
          {[
            {
              label: 'Deployed',
              value: <span className="text-[13px] text-[#111827] font-medium">{formattedDate}</span>,
            },
            {
              label: 'Location ID',
              value: (
                <span className="text-[13px] text-[#111827] font-mono flex items-center gap-2 group">
                  {client.locationId}
                  <button
                    onClick={copyId}
                    className="text-[#9E9CB0] hover:text-[#111827] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {copiedId ? <Check size={12} className="text-[#16A34A]" /> : <Copy size={12} />}
                  </button>
                </span>
              ),
            },
            {
              label: 'Phone',
              value: (
                <span className="text-[13px] text-[#111827] font-medium flex items-center gap-1.5">
                  <div className={`w-[7px] h-[7px] rounded-full ${client.phoneConnected ? 'bg-[#22C55E]' : 'bg-[#9CA3AF]'}`} />
                  {client.phoneConnected ? 'Connected' : 'Not connected'}
                </span>
              ),
            },
          ].map((row) => (
            <div key={row.label} className="flex py-3 border-b border-[#E8E8EF]">
              <span className="w-[140px] text-[13px] text-[#6B6980] flex-shrink-0">{row.label}</span>
              {row.value}
            </div>
          ))}
        </div>
        <div>
          {[
            {
              label: 'Calendar',
              value: (
                <span className="text-[13px] text-[#111827] font-medium flex items-center gap-1.5">
                  <div className={`w-[7px] h-[7px] rounded-full ${client.calendarConnected ? 'bg-[#22C55E]' : 'bg-[#9CA3AF]'}`} />
                  {client.calendarConnected ? 'Connected' : 'Not connected'}
                </span>
              ),
            },
            {
              label: 'Niche',
              value: <span className="text-[13px] text-[#111827] font-medium">{client.niche}</span>,
            },
            {
              label: 'Owner',
              value: <span className="text-[13px] text-[#111827] font-medium">{client.owner}</span>,
            },
          ].map((row) => (
            <div key={row.label} className="flex py-3 border-b border-[#E8E8EF]">
              <span className="w-[140px] text-[13px] text-[#6B6980] flex-shrink-0">{row.label}</span>
              {row.value}
            </div>
          ))}
        </div>
      </div>

      {/* Status stepper */}
      <div>
        <h3 className="text-[13px] font-medium text-[#111827] mb-5">Fulfillment status</h3>
        <div className="relative pl-[9px] space-y-5">
          <div className="absolute left-[13px] top-[12px] bottom-[12px] w-[1px] bg-[#E8E8EF]" />
          {['Deployed', 'Setting up', 'QA', 'Live'].map((step, idx) => {
            const rankMap: Record<string, number> = { Deployed: 0, 'Setting up': 1, QA: 2, Live: 3, Attention: 1 };
            const currentIdx = rankMap[client.status] ?? 0;
            const isPast    = idx < currentIdx;
            const isCurrent = idx === currentIdx;
            return (
              <div key={step} className="flex items-center gap-3.5 relative z-10">
                <div className={`w-[9px] h-[9px] rounded-full outline-[3px] outline-white outline flex-shrink-0 ${
                  isPast    ? 'bg-[#22C55E]' :
                  isCurrent ? 'bg-[#7C4DFF]' :
                               'bg-[#D1D5DB]'
                }`} />
                <span className={`text-[13px] ${isCurrent ? 'font-semibold text-[#111827]' : 'text-[#6B6980]'}`}>
                  {step}
                  {isCurrent && client.status === 'Attention' && step === 'Setting up' && (
                    <span className="ml-2 text-[11px] font-medium text-[#DC2626] bg-[#FEF2F2] px-1.5 py-0.5 rounded-[4px]">
                      Attention
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Setup answers ────────────────────────────────────────────────────────────

function SetupTab({ client }: { client: Client }) {
  const [copiedRow, setCopiedRow] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const fields = [
    { label: 'Business name',  value: client.name },
    { label: 'Location',       value: client.address },
    { label: 'Phone number',   value: client.phone },
    { label: 'Primary contact', value: client.primaryContact },
    { label: 'Email',          value: client.email },
    { label: 'Monthly budget', value: client.budget },
    { label: 'Goals',          value: client.goals },
  ];

  const copyRow = (idx: number, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedRow(idx);
    setTimeout(() => setCopiedRow(null), 1500);
  };

  const copyAll = () => {
    const text = fields.map((f) => `${f.label}: ${f.value}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  };

  const downloadCsv = () => {
    const rows = ['"Field","Value"', ...fields.map((f) => `"${f.label}","${f.value.replace(/"/g, '""')}"`)];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `${client.name.replace(/\s+/g, '-').toLowerCase()}-setup.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[600px]">
      {/* Actions */}
      <div className="flex justify-end gap-2 mb-4">
        <button
          onClick={copyAll}
          className="flex items-center gap-1.5 h-[28px] px-2.5 text-[12px] font-medium text-[#374151] border border-[#E8E8EF] rounded-[6px] hover:bg-[#FAFAFA] transition-colors"
        >
          {copiedAll ? <><Check size={11} className="text-[#16A34A]" /> Copied</> : <><Copy size={11} /> Copy all</>}
        </button>
        <button
          onClick={downloadCsv}
          className="flex items-center gap-1.5 h-[28px] px-2.5 text-[12px] font-medium text-[#374151] border border-[#E8E8EF] rounded-[6px] hover:bg-[#FAFAFA] transition-colors"
        >
          <Download size={11} /> Download CSV
        </button>
      </div>

      {fields.map((f, i) => (
        <div key={i} className="flex py-3 border-b border-[#E8E8EF] group items-start">
          <span className="w-[180px] text-[13px] text-[#6B6980] flex-shrink-0 pt-px">{f.label}</span>
          <span className="text-[13px] text-[#111827] flex-1 flex items-start gap-2">
            <span className="flex-1">{f.value}</span>
            <button
              onClick={() => copyRow(i, f.value)}
              className="text-[#9E9CB0] hover:text-[#374151] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
            >
              {copiedRow === i ? <Check size={12} className="text-[#16A34A]" /> : <Copy size={12} />}
            </button>
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Checklist ────────────────────────────────────────────────────────────────

function ChecklistTab({ clientId }: { clientId: string }) {
  const storageKey = `labhq-checklist-${clientId}`;
  const [items, setItems] = useState<ChecklistItem[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved) as ChecklistItem[];
    } catch (_) {}
    return DEFAULT_CHECKLIST.map((i) => ({ ...i, checked: false }));
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey]);

  const toggle = (id: string) => {
    setItems((prev) => prev.map((it) => it.id === id ? { ...it, checked: !it.checked } : it));
  };

  const progress = Math.round((items.filter((i) => i.checked).length / items.length) * 100);
  const groups   = ['In the account', 'With the client', 'QA', 'Go live'];

  return (
    <div className="max-w-[700px]">
      {/* Progress bar */}
      <div className="h-[3px] w-full bg-[#F3F4F6] rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-[#7C4DFF] transition-all duration-300 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-8">
        {groups.map((group) => {
          const groupItems = items.filter((i) => i.group === group);
          return (
            <div key={group}>
              <h4 className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-wide mb-2">
                {group}
              </h4>
              <div className="border-t border-[#E8E8EF]">
                {groupItems.map((item) => (
                  <div
                    key={item.id}
                    role="checkbox"
                    aria-checked={item.checked}
                    tabIndex={0}
                    onClick={() => toggle(item.id)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(item.id); } }}
                    className="flex items-center justify-between py-2.5 border-b border-[#E8E8EF] cursor-pointer group hover:bg-[#FAFAFA] -mx-3 px-3 transition-colors rounded-[4px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7C4DFF]"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-[15px] h-[15px] rounded-[3px] border flex items-center justify-center transition-colors flex-shrink-0 ${
                        item.checked
                          ? 'bg-[#7C4DFF] border-[#7C4DFF]'
                          : 'border-[#D1D5DB] bg-white group-hover:border-[#9CA3AF]'
                      }`}>
                        {item.checked && <Check size={10} strokeWidth={3} className="text-white" />}
                      </div>
                      <span className={`text-[13px] select-none ${
                        item.checked ? 'text-[#9CA3AF] line-through' : 'text-[#111827]'
                      }`}>
                        {item.text}
                      </span>
                    </div>
                    <span className={`text-[11px] px-1.5 py-0.5 rounded-[3px] font-medium ${
                      item.owner === 'You'
                        ? 'bg-[#EDE9FE] text-[#7C4DFF]'
                        : 'bg-[#FEF3C7] text-[#B45309]'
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

// ─── Activity ─────────────────────────────────────────────────────────────────

function ActivityTab() {
  return (
    <div className="max-w-[600px] relative pl-[16px] py-2">
      <div className="absolute left-[19px] top-0 bottom-0 w-[1px] bg-[#E8E8EF]" />
      <div className="space-y-0">
        {mockActivity.map((entry, idx) => {
          const isRecent = idx < 3;
          return (
            <div key={entry.id} className="relative flex items-center h-[40px]">
              <div className={`absolute left-[-16px] w-[7px] h-[7px] rounded-full outline outline-[3px] outline-white z-10 ${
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
