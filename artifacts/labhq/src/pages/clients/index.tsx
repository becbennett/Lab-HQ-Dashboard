import React, { useState, useMemo } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronDown, ChevronUp, MoreVertical } from 'lucide-react';
import { mockClients, Client } from '@/data/clients';
import { useSearch } from '@/contexts/search-context';
import { BreadcrumbPortal } from '@/components/layout/breadcrumb-portal';

// Custom modal component for new client
function NewClientModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
      <div className="bg-white rounded-[8px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] w-[400px] border border-[#E8E8EF] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E8E8EF]">
          <h2 className="text-[15px] font-semibold text-[#111827]">New client</h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label className="text-[13px] font-medium text-[#374151]">Client name</label>
            <input 
              autoFocus
              type="text" 
              className="w-full h-[32px] px-3 text-[13px] border border-[#E8E8EF] rounded-[6px] outline-none focus:border-[#7C4DFF] focus:ring-1 focus:ring-[#7C4DFF]"
              placeholder="e.g. Acme Corp"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[13px] font-medium text-[#374151]">Niche</label>
            <input 
              type="text" 
              className="w-full h-[32px] px-3 text-[13px] border border-[#E8E8EF] rounded-[6px] outline-none focus:border-[#7C4DFF] focus:ring-1 focus:ring-[#7C4DFF]"
              placeholder="e.g. Dental"
            />
          </div>
        </div>
        <div className="px-5 py-4 bg-[#FAFAFA] border-t border-[#E8E8EF] flex justify-end gap-2">
          <button 
            onClick={onClose}
            className="px-3 h-[32px] text-[13px] font-medium text-[#374151] border border-[#E8E8EF] rounded-[6px] bg-white hover:bg-[#FAFAFA]"
          >
            Cancel
          </button>
          <button 
            onClick={onClose}
            className="px-3 h-[32px] text-[13px] font-medium text-white bg-[#7C4DFF] rounded-[6px] hover:bg-[#6b42e0]"
          >
            Create client
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ClientsPage() {
  const { searchQuery, setSearchQuery } = useSearch();
  const [, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Sorting state
  const [sortCol, setSortCol] = useState<'status' | 'deployedAt' | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleCopy = () => {
    navigator.clipboard.writeText("https://go.labhq.co/onboard/growth-lab-co");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleSort = (col: 'status' | 'deployedAt') => {
    if (sortCol === col) {
      if (sortDir === 'asc') setSortDir('desc');
      else {
        setSortCol(null);
        setSortDir('asc');
      }
    } else {
      setSortCol(col);
      setSortDir('asc');
    }
  };

  const filteredClients = useMemo(() => {
    let result = mockClients.filter(c => 
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortCol) {
      result.sort((a, b) => {
        let valA, valB;
        if (sortCol === 'status') {
          const statusRank = { 'Live': 4, 'QA': 3, 'Setting up': 2, 'Attention': 1 };
          valA = statusRank[a.status];
          valB = statusRank[b.status];
        } else if (sortCol === 'deployedAt') {
          valA = new Date(a.deployedAt).getTime();
          valB = new Date(b.deployedAt).getTime();
        }
        
        if (valA! < valB!) return sortDir === 'asc' ? -1 : 1;
        if (valA! > valB!) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    
    return result;
  }, [searchQuery, sortCol, sortDir]);

  const stats = {
    total: mockClients.length,
    live: mockClients.filter(c => c.status === 'Live').length,
    setup: mockClients.filter(c => c.status === 'Setting up').length,
    attention: mockClients.filter(c => c.status === 'Attention').length,
  };

  return (
    <>
      <BreadcrumbPortal>Clients</BreadcrumbPortal>
      
      {/* Header Row */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-[24px] font-semibold text-[#111827] leading-tight">Clients</h1>
          <p className="text-[14px] text-[#6B6980] mt-1">Every system you've deployed, tracked to live.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#7C4DFF] text-white text-[13px] font-medium h-[32px] px-3 rounded-[8px] hover:bg-[#6b42e0] transition-colors"
        >
          New client
        </button>
      </div>

      {/* Stats Row */}
      <div className="flex items-center mb-8">
        <div className="pr-6">
          <div className="text-[13px] text-[#6B6980] mb-1">Total clients</div>
          <div className="text-[20px] font-semibold tabular-nums text-[#111827]">{stats.total}</div>
        </div>
        <div className="w-[1px] h-[32px] bg-[#E8E8EF]" />
        
        <div className="px-6">
          <div className="text-[13px] text-[#6B6980] mb-1">Live</div>
          <div className="text-[20px] font-semibold tabular-nums text-[#111827]">{stats.live}</div>
        </div>
        <div className="w-[1px] h-[32px] bg-[#E8E8EF]" />
        
        <div className="px-6">
          <div className="text-[13px] text-[#6B6980] mb-1">In setup</div>
          <div className="text-[20px] font-semibold tabular-nums text-[#111827]">{stats.setup}</div>
        </div>
        <div className="w-[1px] h-[32px] bg-[#E8E8EF]" />
        
        <div className="pl-6">
          <div className="text-[13px] text-[#6B6980] mb-1">Attention</div>
          <div className="text-[20px] font-semibold tabular-nums text-[#111827]">{stats.attention}</div>
        </div>
      </div>

      {/* Onboarding Link Bar */}
      <div className="flex items-center mb-8 h-[40px]">
        <span className="text-[13px] text-[#6B6980] mr-3">Client onboarding link</span>
        <div className="bg-[#F4F4F8] text-[#374151] px-2 h-[28px] flex items-center rounded-[4px] text-[13px] font-mono mr-3">
          https://go.labhq.co/onboard/growth-lab-co
        </div>
        <button 
          onClick={handleCopy}
          className="h-[28px] px-3 border border-[#E8E8EF] rounded-[4px] text-[13px] font-medium text-[#374151] hover:bg-[#FAFAFA] transition-colors"
        >
          {copied ? <span className="text-[#16A34A]">Copied!</span> : 'Copy'}
        </button>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Header */}
        <div className="flex items-center px-4 h-[40px] text-[12px] font-medium text-[#6B6980] uppercase tracking-wide border-b border-[#E8E8EF]">
          <div className="w-[30%]">Client</div>
          <div className="w-[15%] group cursor-pointer flex items-center gap-1 select-none" onClick={() => handleSort('status')}>
            Status
            {sortCol === 'status' ? (
              sortDir === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
            ) : (
              <ChevronDown size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </div>
          <div className="w-[20%]">Progress</div>
          <div className="w-[15%]">Owner</div>
          <div className="w-[15%] group cursor-pointer flex items-center gap-1 select-none" onClick={() => handleSort('deployedAt')}>
            Deployed
            {sortCol === 'deployedAt' ? (
              sortDir === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
            ) : (
              <ChevronDown size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </div>
          <div className="w-[5%]"></div>
        </div>

        {/* Body */}
        {filteredClients.length > 0 ? (
          <div>
            {filteredClients.map((client) => (
              <div 
                key={client.id}
                onClick={() => setLocation(`/clients/${client.id}`)}
                className="flex items-center px-4 h-[60px] border-b border-[#E8E8EF] hover:bg-[#FAFAFB] cursor-pointer group"
              >
                {/* Client */}
                <div className="w-[30%] flex items-center gap-3">
                  <div className={`w-[32px] h-[32px] rounded-full flex items-center justify-center text-[13px] font-medium flex-shrink-0 ${client.colorTheme}`}>
                    {client.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium text-[#111827]">{client.name}</span>
                    <span className="text-[11px] bg-[#F4F4F8] text-[#6B6980] px-1.5 py-0.5 rounded-[4px] w-fit mt-0.5">
                      {client.niche}
                    </span>
                  </div>
                </div>

                {/* Status */}
                <div className="w-[15%]">
                  <StatusBadge status={client.status} />
                </div>

                {/* Progress */}
                <div className="w-[20%] flex items-center gap-3 pr-4">
                  <div className="h-[4px] flex-1 bg-[#F3F4F6] rounded-[2px] overflow-hidden">
                    <div 
                      className="h-full bg-[#7C4DFF] rounded-[2px]" 
                      style={{ width: `${client.progress}%` }} 
                    />
                  </div>
                  <span className="text-[13px] text-[#6B6980] tabular-nums min-w-[36px]">{client.progress}%</span>
                </div>

                {/* Owner */}
                <div className="w-[15%] flex items-center gap-2">
                  <div className="w-[24px] h-[24px] rounded-full bg-[#E8E8EF] flex items-center justify-center text-[10px] text-[#6B6980] font-medium uppercase">
                    {client.owner[0]}
                  </div>
                  <span className="text-[13px] text-[#374151]">{client.owner}</span>
                </div>

                {/* Deployed */}
                <div className="w-[15%]">
                  <span className="text-[13px] text-[#6B6980]">{client.deployedRelative}</span>
                </div>

                {/* Actions */}
                <div className="w-[5%] flex justify-end relative">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <RowActionsMenu client={client} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center">
            <h3 className="text-[15px] font-bold text-[#111827]">No clients match your search</h3>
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

// Helpers

export function StatusBadge({ status }: { status: Client['status'] }) {
  const configs = {
    'Live': { dot: 'bg-[#22C55E]', text: 'text-[#16A34A]', bg: 'bg-[#F0FDF4]' },
    'QA': { dot: 'bg-[#F59E0B]', text: 'text-[#B45309]', bg: 'bg-[#FFFBEB]' },
    'Setting up': { dot: 'bg-[#9CA3AF]', text: 'text-[#6B7280]', bg: 'bg-[#F9FAFB]' },
    'Attention': { dot: 'bg-[#EF4444]', text: 'text-[#DC2626]', bg: 'bg-[#FEF2F2]' },
  };
  
  const conf = configs[status];
  
  return (
    <div className={`inline-flex items-center gap-1.5 h-[22px] px-1.5 rounded-[4px] ${conf.bg}`}>
      <div className={`w-[6px] h-[6px] rounded-full ${conf.dot}`} />
      <span className={`text-[12px] font-medium ${conf.text}`}>{status}</span>
    </div>
  );
}

function RowActionsMenu({ client }: { client: Client }) {
  const [open, setOpen] = useState(false);
  
  return (
    <div 
      className="relative"
      onClick={(e) => {
        e.stopPropagation();
        setOpen(!open);
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="w-[28px] h-[28px] rounded-[4px] flex items-center justify-center text-[#9E9CB0] hover:bg-[#E8E8EF] hover:text-[#111827] transition-colors">
        <MoreVertical size={16} />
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
