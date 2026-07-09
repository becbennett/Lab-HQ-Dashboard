import React from 'react';
import { Link, useLocation } from 'wouter';
import { Users, LayoutTemplate, Palette, Settings, Search, Bell, ChevronDown } from 'lucide-react';
import { useSearch } from '@/contexts/search-context';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { searchQuery, setSearchQuery } = useSearch();

  const navItems = [
    { label: 'Clients', path: '/', icon: Users },
    { label: 'Templates', path: '/templates', icon: LayoutTemplate },
    { label: 'Branding', path: '/branding', icon: Palette },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  // Derive breadcrumb from location
  const isClientDetail = location.startsWith('/clients/');
  
  return (
    <div className="flex h-screen overflow-hidden bg-[#FAFAFA] font-sans text-[#111827]">
      {/* Sidebar */}
      <aside className="w-[240px] flex-shrink-0 flex flex-col bg-[#FAFAFA] border-r border-[#E8E8EF] h-full">
        <div className="p-4 flex items-center gap-3">
          <div className="w-5 h-5 rounded-[4px] bg-[#7C4DFF]" />
          <span className="text-[18px] font-semibold tracking-tight">Lab HQ</span>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.path || (item.path === '/' && location.startsWith('/clients/'));
            return (
              <Link key={item.path} href={item.path}>
                <div
                  data-testid={`nav-${item.label.toLowerCase()}`}
                  className={`flex items-center gap-3 px-3 py-2 text-[14px] rounded-[6px] cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#F1EDFB] text-[#7C4DFF]'
                      : 'text-[#6B6980] hover:bg-[#F4F4F8]'
                  }`}
                >
                  <item.icon
                    size={16}
                    strokeWidth={isActive ? 2.5 : 2}
                    className={isActive ? 'text-[#7C4DFF]' : 'text-[#9E9CB0]'}
                  />
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Tenant switcher */}
        <div className="p-3 mb-2 mx-2 rounded-[6px] hover:bg-[#F4F4F8] transition-colors cursor-pointer flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-[28px] h-[28px] rounded-full bg-[#E8E8EF] text-[#6B6980] flex items-center justify-center text-[12px] font-medium">
              GL
            </div>
            <span className="text-[13px] font-medium">Growth Lab Co</span>
          </div>
          <ChevronDown size={14} className="text-[#9E9CB0]" />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full bg-[#FFFFFF] min-w-0">
        {/* Top bar */}
        <header className="h-[56px] flex-shrink-0 border-b border-[#E8E8EF] bg-white flex items-center justify-between px-6">
          <div className="flex items-center text-[14px] text-[#6B6980] font-medium" id="breadcrumb-portal">
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9E9CB0]" size={14} />
              <input
                type="text"
                placeholder="Search… ⌘K"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-[280px] h-[32px] pl-8 pr-3 text-[13px] bg-[#FAFAFA] border border-[#E8E8EF] rounded-[6px] outline-none focus:border-[#9E9CB0] focus:ring-1 focus:ring-[#9E9CB0] transition-shadow placeholder:text-[#9E9CB0]"
              />
            </div>
            
            <button className="relative p-1 text-[#9E9CB0] hover:text-[#111827] transition-colors">
              <Bell size={16} />
              <div className="absolute top-[3px] right-[3px] w-[5px] h-[5px] bg-[#EF4444] rounded-full" />
            </button>

            <div className="w-[28px] h-[28px] rounded-full bg-[#F1EDFB] text-[#7C4DFF] flex items-center justify-center text-[12px] font-medium ml-1">
              BB
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-[1200px] mx-auto p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
