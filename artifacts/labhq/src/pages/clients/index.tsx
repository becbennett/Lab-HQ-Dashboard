import React, { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { ChevronDown, ChevronUp, MoreVertical, QrCode } from 'lucide-react';
import { mockClients, Client, mockGlobalActivity, ChecklistItem } from '@/data/clients';
import { useSearch } from '@/contexts/search-context';

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function StatusBadge({ status }: { status: Client['status'] }) {
  const configs: Record<Client['status'], { dot: string; text: string; bg: string }> = {
    'Live':        { dot: 'bg-[#22C55E]', text: 'text-[#16A34A]', bg: 'bg-[#F0FDF4]' },
    'QA':          { dot: 'bg-[#F59E0B]', text: 'text-[#B45309]', bg: 'bg-[#FFFBEB]' },
    'Setting up':  { dot: 'bg-[#9CA3AF]', text: 'text-[#6B7280]', bg: 'bg-[#F9FAFB]' },
    'Attention':   { dot: 'bg-[#EF4444]', text: 'text-[#DC2626]', bg: 'bg-[#FEF2F2]' },
  };
  const c = configs[status];
  return (
    <div className={`inline-flex items-center gap-1.5 h-[20px] px-1.5 rounded-[4px] ${c.bg}`}>
      <div className={`w-[5px] h-[5px] rounded-full flex-shrink-0 ${c.dot}`} />
      <span className={`text-[11px] font-medium ${c.text}`}>{status}</span>
    </div>
  );
}

function progressColor(status: Client['status']) {
  if (status === 'Live')      return '#22C55E';
  if (status === 'Attention') return '#EF4444';
  return '#F59E0B'; // QA / Setting up
}

/** Read checklist progress from localStorage; fall back to mock value. */
function getStoredProgress(clientId: string, fallback: number): number {
  try {
    const raw = localStorage.getItem(`labhq-checklist-${clientId}`);
    if (!raw) return fallback;
    const items: ChecklistItem[] = JSON.parse(raw);
    if (!items.length) return fallback;
    return Math.round((items.filter((i) => i.checked).length / items.length) * 100);
  } catch {
    return fallback;
  }
}

function RowActionsMenu({ client }: { client: Client }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="w-[26px] h-[26px] rounded-[4px] flex items-center justify-center text-[#9E9CB0] hover:bg-[#E8E8EF] hover:text-[#111827] transition-colors">
        <MoreVertical size={14} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 w-[140px] bg-white border border-[#E8E8EF] rounded-[6px] shadow-lg py-1 z-10">
          <button className="w-full text-left px-3 py-1.5 text-[13px] text-[#374151] hover:bg-[#F4F4F8]">View details</button>
          <button className="w-full text-left px-3 py-1.5 text-[13px] text-[#374151] hover:bg-[#F4F4F8]">Edit</button>
          <div className="h-[1px] bg-[#E8E8EF] my-1" />
          <button className="w-full text-left px-3 py-1.5 text-[13px] text-[#DC2626] hover:bg-[#FEF2F2]">Archive</button>
        </div>
      )}
    </div>
  );
}

// ─── New client modal ─────────────────────────────────────────────────────────

function NewClientModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
      <div className="bg-white rounded-[8px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] w-[400px] border border-[#E8E8EF] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E8E8EF]">
          <h2 className="text-[14px] font-semibold text-[#111827]">New client</h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-[#374151]">Client name</label>
            <input
              autoFocus
              type="text"
              className="w-full h-[30px] px-3 text-[13px] border border-[#E8E8EF] rounded-[6px] outline-none focus:border-[#7C4DFF] focus:ring-1 focus:ring-[#7C4DFF]"
              placeholder="e.g. Acme Corp"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-[#374151]">Niche</label>
            <input
              type="text"
              className="w-full h-[30px] px-3 text-[13px] border border-[#E8E8EF] rounded-[6px] outline-none focus:border-[#7C4DFF] focus:ring-1 focus:ring-[#7C4DFF]"
              placeholder="e.g. Dental"
            />
          </div>
        </div>
        <div className="px-5 py-3.5 bg-[#FAFAFA] border-t border-[#E8E8EF] flex justify-end gap-2">
          <button onClick={onClose} className="px-3 h-[30px] text-[13px] font-medium text-[#374151] border border-[#E8E8EF] rounded-[6px] bg-white hover:bg-[#FAFAFA]">
            Cancel
          </button>
          <button onClick={onClose} className="px-3 h-[30px] text-[13px] font-medium text-white bg-[#7C4DFF] rounded-[6px] hover:bg-[#6b42e0]">
            Create client
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ClientsPage() {
  const { searchQuery, setSearchQuery } = useSearch();
  const [, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortCol, setSortCol] = useState<'status' | 'deployedAt' | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleCopy = () => {
    navigator.clipboard.writeText('growthlab.labhq.co');
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleSort = (col: 'status' | 'deployedAt') => {
    if (sortCol === col) {
      if (sortDir === 'asc') setSortDir('desc');
      else { setSortCol(null); setSortDir('asc'); }
    } else {
      setSortCol(col);
      setSortDir('asc');
    }
  };

  // Map clientId → most-recent attention reason from global activity
  const attentionReasons = useMemo(() => {
    const map: Record<string, string> = {};
    for (const entry of mockGlobalActivity) {
      if (entry.type === 'attention' && !map[entry.clientId]) {
        map[entry.clientId] = entry.text;
      }
    }
    return map;
  }, []);

  const filteredClients = useMemo(() => {
    let result = mockClients.filter((c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (sortCol) {
      result.sort((a, b) => {
        let valA: number, valB: number;
        if (sortCol === 'status') {
          const rank: Record<string, number> = { Live: 4, QA: 3, 'Setting up': 2, Attention: 1 };
          valA = rank[a.status] ?? 0;
          valB = rank[b.status] ?? 0;
        } else {
          valA = new Date(a.deployedAt).getTime();
          valB = new Date(b.deployedAt).getTime();
        }
        if (valA < valB) return sortDir === 'asc' ? -1 : 1;
        if (valA > valB) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [searchQuery, sortCol, sortDir]);

  const stats = {
    total:     mockClients.length,
    live:      mockClients.filter((c) => c.status === 'Live').length,
    setup:     mockClients.filter((c) => c.status === 'Setting up' || c.status === 'QA').length,
    attention: mockClients.filter((c) => c.status === 'Attention').length,
  };

  const SortIcon = ({ col }: { col: 'status' | 'deployedAt' }) =>
    sortCol === col ? (
      sortDir === 'asc' ? <ChevronUp size={12} className="ml-0.5" /> : <ChevronDown size={12} className="ml-0.5" />
    ) : (
      <ChevronDown size={12} className="ml-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
    );

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[20px] font-semibold text-[#111827] leading-tight">Clients</h1>
          <p className="text-[13px] text-[#6B6980] mt-1">Every system you've deployed, tracked to live.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#7C4DFF] text-white text-[13px] font-medium h-[30px] px-3 rounded-[6px] hover:bg-[#6b42e0] transition-colors"
        >
          New client
        </button>
      </div>

      {/* Stats row */}
      <div className="flex items-center mb-6">
        <div className="pr-5">
          <div className="text-[12px] text-[#6B6980] mb-0.5">Total clients</div>
          <div className="text-[20px] font-semibold tabular-nums text-[#111827]">{stats.total}</div>
        </div>
        <div className="w-[1px] h-[28px] bg-[#E8E8EF]" />
        <div className="px-5">
          <div className="text-[12px] text-[#6B6980] mb-0.5">Live</div>
          <div className="text-[20px] font-semibold tabular-nums text-[#111827]">{stats.live}</div>
        </div>
        <div className="w-[1px] h-[28px] bg-[#E8E8EF]" />
        <div className="px-5">
          <div className="text-[12px] text-[#6B6980] mb-0.5">In setup</div>
          <div className="text-[20px] font-semibold tabular-nums text-[#111827]">{stats.setup}</div>
        </div>
        <div className="w-[1px] h-[28px] bg-[#E8E8EF]" />
        <div className="pl-5">
          <div className="text-[12px] text-[#6B6980] mb-0.5">Attention</div>
          <div className="text-[20px] font-semibold tabular-nums text-[#111827]">{stats.attention}</div>
        </div>
      </div>

      {/* Onboarding link bar */}
      <div className="flex items-center mb-7 h-[36px]">
        <span className="text-[12px] text-[#6B6980] mr-3">Client onboarding link</span>
        <div className="bg-[#F4F4F8] text-[#374151] px-2.5 h-[26px] flex items-center rounded-[4px] text-[12px] font-mono mr-2">
          growthlab.labhq.co
        </div>
        <button
          onClick={handleCopy}
          className="h-[26px] px-2.5 border border-[#E8E8EF] rounded-[4px] text-[12px] font-medium text-[#374151] hover:bg-[#FAFAFA] transition-colors mr-1"
        >
          {copied ? <span className="text-[#16A34A]">Copied!</span> : 'Copy'}
        </button>
        <button
          title="Show QR code"
          className="h-[26px] w-[26px] flex items-center justify-center border border-[#E8E8EF] rounded-[4px] text-[#6B6980] hover:bg-[#FAFAFA] hover:text-[#374151] transition-colors"
        >
          <QrCode size={13} />
        </button>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Header */}
        <div className="flex items-center px-4 h-[36px] text-[12px] text-[#9CA3AF] border-b border-[#E8E8EF]">
          <div className="w-[30%] font-medium">Client</div>
          <div
            className="w-[15%] font-medium group cursor-pointer flex items-center select-none hover:text-[#374151] transition-colors"
            onClick={() => handleSort('status')}
          >
            Status <SortIcon col="status" />
          </div>
          <div className="w-[20%] font-medium hidden md:block">Progress</div>
          <div className="w-[15%] font-medium hidden md:block">Owner</div>
          <div
            className="hidden md:flex w-[15%] font-medium group cursor-pointer items-center select-none hover:text-[#374151] transition-colors"
            onClick={() => handleSort('deployedAt')}
          >
            Deployed <SortIcon col="deployedAt" />
          </div>
          <div className="w-[5%]" />
        </div>

        {/* Body */}
        {filteredClients.length > 0 ? (
          <div>
            {filteredClients.map((client) => {
              const liveProgress = getStoredProgress(client.id, client.progress);
              const attentionReason = client.status === 'Attention' ? attentionReasons[client.id] : null;

              return (
                <div
                  key={client.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setLocation(`/clients/${client.id}`)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setLocation(`/clients/${client.id}`); } }}
                  className="flex items-center px-4 h-[48px] border-b border-[#E8E8EF] hover:bg-[#FAFAFB] cursor-pointer group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7C4DFF]"
                >
                  {/* Client */}
                  <div className="w-[30%] flex items-center gap-2.5">
                    <div className="w-[28px] h-[28px] rounded-full bg-[#F1F0F7] text-[#6B6980] flex items-center justify-center text-[12px] font-semibold flex-shrink-0">
                      {client.initials}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[13px] font-medium text-[#111827] truncate">{client.name}</span>
                      {attentionReason ? (
                        <span className="text-[11px] text-[#DC2626]/60 truncate">{attentionReason}</span>
                      ) : (
                        <span className="text-[11px] text-[#9CA3AF]">{client.niche}</span>
                      )}
                    </div>
                  </div>

                  {/* Status */}
                  <div className="w-[15%]">
                    <StatusBadge status={client.status} />
                  </div>

                  {/* Progress */}
                  <div className="w-[20%] hidden md:flex items-center gap-2.5 pr-4">
                    <div className="h-[3px] flex-1 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${liveProgress}%`, background: progressColor(client.status) }}
                      />
                    </div>
                    <span className="text-[12px] text-[#9CA3AF] tabular-nums min-w-[32px] text-right">{liveProgress}%</span>
                  </div>

                  {/* Owner */}
                  <div className="w-[15%] hidden md:flex items-center gap-2">
                    <div className="w-[22px] h-[22px] rounded-full bg-[#F1F0F7] flex items-center justify-center text-[10px] text-[#6B6980] font-semibold">
                      {client.owner[0]}
                    </div>
                    <span className="text-[13px] text-[#374151]">{client.owner}</span>
                  </div>

                  {/* Deployed */}
                  <div className="w-[15%] hidden md:block">
                    <span className="text-[13px] text-[#9CA3AF]">{client.deployedRelative}</span>
                  </div>

                  {/* Actions */}
                  <div className="w-[5%] flex justify-end">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <RowActionsMenu client={client} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center">
            <h3 className="text-[14px] font-semibold text-[#111827]">No clients match your search</h3>
            <p className="text-[13px] text-[#6B6980] mt-1 mb-4">Try adjusting your search or filter criteria.</p>
            <button
              onClick={() => setSearchQuery('')}
              className="text-[13px] text-[#374151] font-medium border border-[#E8E8EF] rounded-[6px] px-3 py-1.5 hover:bg-[#FAFAFA]"
            >
              Clear search
            </button>
          </div>
        )}
      </div>

      <NewClientModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
