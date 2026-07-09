import React, { useState } from 'react';
import { Link } from 'wouter';
import {
  mockGlobalActivity,
  GLOBAL_ACTIVITY_DATE_ORDER,
  GlobalActivityType,
} from '@/data/clients';

type Filter = 'all' | 'attention' | 'deployments' | 'go-lives';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all',        label: 'All' },
  { id: 'attention',  label: 'Needs attention' },
  { id: 'deployments', label: 'Deployments' },
  { id: 'go-lives',   label: 'Go-lives' },
];

function typeDot(type: GlobalActivityType) {
  switch (type) {
    case 'attention':  return 'bg-[#EF4444]';
    case 'go-live':    return 'bg-[#22C55E]';
    case 'deployment': return 'bg-[#7C4DFF]';
    case 'setup':      return 'bg-[#F59E0B]';
    default:           return 'bg-[#9CA3AF]';
  }
}

export default function ActivityPage() {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = mockGlobalActivity.filter((e) => {
    if (filter === 'all')         return true;
    if (filter === 'attention')   return e.type === 'attention';
    if (filter === 'deployments') return e.type === 'deployment';
    if (filter === 'go-lives')    return e.type === 'go-live';
    return true;
  });

  const grouped = Object.fromEntries(
    GLOBAL_ACTIVITY_DATE_ORDER.map((d) => [
      d,
      filtered.filter((e) => e.dateGroup === d),
    ])
  );

  return (
    <>
      {/* Page header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[20px] font-semibold text-[#111827] leading-tight">Activity</h1>
          <p className="text-[13px] text-[#6B6980] mt-1">Everything that happened across all clients.</p>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`h-[26px] px-3 rounded-full text-[12px] font-medium transition-colors ${
              filter === f.id
                ? 'bg-[#111827] text-white'
                : 'bg-[#F4F4F8] text-[#6B6980] hover:bg-[#EEEEF3]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Feed */}
      <div className="max-w-[680px]">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-[13px] text-[#6B6980]">No entries match this filter.</p>
          </div>
        ) : (
          GLOBAL_ACTIVITY_DATE_ORDER.filter((d) => grouped[d]?.length > 0).map((dateGroup) => (
            <div key={dateGroup} className="mb-8">
              <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-wide mb-3">
                {dateGroup}
              </p>
              <div className="border-t border-[#E8E8EF]">
                {grouped[dateGroup].map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start gap-3 py-3 border-b border-[#E8E8EF]"
                  >
                    {/* type indicator */}
                    <div
                      className={`w-[7px] h-[7px] rounded-full mt-[5px] flex-shrink-0 ${typeDot(entry.type)}`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-1.5">
                        <Link
                          href={`/clients/${entry.clientId}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[13px] font-medium text-[#111827] hover:text-[#7C4DFF] transition-colors"
                        >
                          {entry.clientName}
                        </Link>
                        <span className="text-[13px] text-[#374151]">— {entry.text}</span>
                      </div>
                      <span className="text-[12px] text-[#9CA3AF]">{entry.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
