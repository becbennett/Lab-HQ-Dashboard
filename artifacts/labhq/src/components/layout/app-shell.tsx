import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  Users, Activity, LayoutTemplate, Palette, Settings,
  Search, Bell, ChevronDown, Menu, X,
} from 'lucide-react';
import { useSearch } from '@/contexts/search-context';

const NAV_ITEMS = [
  { label: 'Clients',   path: '/',          icon: Users },
  { label: 'Activity',  path: '/activity',  icon: Activity },
  { label: 'Templates', path: '/templates', icon: LayoutTemplate },
  { label: 'Branding',  path: '/branding',  icon: Palette },
  { label: 'Settings',  path: '/settings',  icon: Settings },
] as const;

function SidebarContents({
  location,
  onNavigate,
}: {
  location: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className="p-4 flex items-center gap-2.5 flex-shrink-0">
        <div className="w-[18px] h-[18px] rounded-[4px] bg-[#7C4DFF]" />
        <span className="text-[16px] font-semibold tracking-tight">Lab HQ</span>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive =
            location === item.path ||
            (item.path === '/' && location.startsWith('/clients/')) ||
            (item.path !== '/' && location.startsWith(item.path));
          return (
            <Link key={item.path} href={item.path}>
              <div
                data-testid={`nav-${item.label.toLowerCase()}`}
                onClick={onNavigate}
                className={`flex items-center gap-2.5 px-3 py-[7px] text-[13px] rounded-[6px] cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-[#F1EDFB] text-[#7C4DFF]'
                    : 'text-[#6B6980] hover:bg-[#F4F4F8] hover:text-[#374151]'
                }`}
              >
                <item.icon
                  size={15}
                  strokeWidth={isActive ? 2.5 : 2}
                  className={isActive ? 'text-[#7C4DFF]' : 'text-[#9E9CB0]'}
                />
                <span className="font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 mb-2 mx-2 rounded-[6px] hover:bg-[#F4F4F8] transition-colors cursor-pointer flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-[26px] h-[26px] rounded-full bg-[#F1F0F7] text-[#6B6980] flex items-center justify-center text-[11px] font-semibold">
            GL
          </div>
          <span className="text-[13px] font-medium">Growth Lab Co</span>
        </div>
        <ChevronDown size={13} className="text-[#9E9CB0]" />
      </div>
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [location, navigate] = useLocation();
  const { searchQuery, setSearchQuery } = useSearch();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#FAFAFA] font-sans text-[#111827]">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-[220px] flex-shrink-0 flex-col bg-[#FAFAFA] border-r border-[#E8E8EF] h-full">
        <SidebarContents location={location} />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute left-0 top-0 bottom-0 w-[240px] flex flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E8E8EF]">
              <div className="flex items-center gap-2.5">
                <div className="w-[18px] h-[18px] rounded-[4px] bg-[#7C4DFF]" />
                <span className="text-[16px] font-semibold tracking-tight">Lab HQ</span>
              </div>
              <button
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation"
                className="p-1 text-[#9E9CB0] hover:text-[#374151] rounded-[4px] hover:bg-[#F4F4F8]"
              >
                <X size={16} />
              </button>
            </div>
            <SidebarContents location={location} onNavigate={() => setMobileNavOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full bg-white min-w-0">
        {/* Top bar */}
        <header className="h-[52px] flex-shrink-0 border-b border-[#E8E8EF] bg-white flex items-center px-4 md:px-6 gap-3">
          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation"
            className="md:hidden p-1.5 text-[#6B6980] hover:text-[#111827] rounded-[4px] hover:bg-[#F4F4F8] transition-colors -ml-1"
          >
            <Menu size={18} />
          </button>

          {/* Breadcrumb portal */}
          <div
            className="flex items-center text-[13px] text-[#6B6980] font-medium min-w-0 flex-1"
            id="breadcrumb-portal"
          />

          <div className="flex items-center gap-2.5 flex-shrink-0 ml-auto">
            <div className="relative hidden sm:block">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9E9CB0]" size={13} />
              <input
                type="text"
                placeholder="Search… ⌘K"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-[200px] lg:w-[240px] h-[30px] pl-8 pr-3 text-[13px] bg-[#FAFAFA] border border-[#E8E8EF] rounded-[6px] outline-none focus:border-[#9E9CB0] focus:ring-1 focus:ring-[#9E9CB0] transition-shadow placeholder:text-[#9E9CB0]"
              />
            </div>

            <button
              onClick={() => navigate('/activity')}
              aria-label="Activity notifications"
              className="relative p-1.5 text-[#9E9CB0] hover:text-[#111827] transition-colors rounded-[4px] hover:bg-[#F4F4F8]"
            >
              <Bell size={15} />
              <div className="absolute top-[4px] right-[4px] w-[5px] h-[5px] bg-[#EF4444] rounded-full" aria-hidden="true" />
            </button>

            <div
              aria-label="Your account"
              className="w-[26px] h-[26px] rounded-full bg-[#F1EDFB] text-[#7C4DFF] flex items-center justify-center text-[11px] font-semibold"
            >
              BB
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-5 md:py-7">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
