'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '../lib/store';
import { MOCK_STADIUMS } from '../lib/mock-db';
import RoleSwitcher from './role-switcher';
import AccessibilityMenu from './accessibility-menu';
import { 
  MessageSquare, 
  Map, 
  LayoutDashboard, 
  Leaf, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const { selectedStadiumId, setSelectedStadiumId, userRole } = useAppStore();
  const [isOpen, setIsOpen] = useState(false); // Mobile toggle
  const [isCollapsed, setIsCollapsed] = useState(false); // Desktop collapse

  const navItems = [
    { href: '/chat', label: 'AI Chatbot', icon: MessageSquare },
    { href: '/map', label: 'Interactive Map', icon: Map },
    { href: '/sustainability', label: 'Eco-Transport', icon: Leaf },
  ];

  // Show dashboard only for staff/volunteer
  if (userRole === 'staff' || userRole === 'volunteer') {
    navItems.push({ href: '/dashboard', label: 'Operations Board', icon: LayoutDashboard });
  }

  const toggleMobile = () => setIsOpen(!isOpen);
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  return (
    <>
      {/* Mobile Top Bar (Visible only on mobile) */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#0B0F19] border-b border-border sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center font-bold text-[#022c22]">
            P
          </div>
          <span className="font-bold text-lg tracking-wider text-foreground">
            Pitch<span className="text-primary">AI</span>
          </span>
        </div>
        <button
          onClick={toggleMobile}
          className="p-2 bg-secondary/80 rounded-lg border border-border text-foreground hover:bg-secondary"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Backdrop for mobile drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
          onClick={toggleMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-30 flex flex-col bg-[#070B13]/95 md:bg-[#070B13]/80 backdrop-blur-md border-r border-border transition-all duration-300 md:sticky ${
          isOpen ? 'translate-x-0 w-80' : '-translate-x-full md:translate-x-0'
        } ${isCollapsed ? 'md:w-20' : 'md:w-76'}`}
      >
        {/* Sidebar Header (Hidden on Mobile) */}
        <div className="hidden md:flex items-center justify-between px-5 py-5 border-b border-border/40">
          {!isCollapsed ? (
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 bg-primary rounded-xl flex items-center justify-center font-black text-[#022c22] shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                ⚽
              </div>
              <span className="font-extrabold text-xl tracking-wider text-foreground">
                Pitch<span className="text-primary">AI</span>
              </span>
            </Link>
          ) : (
            <div className="h-9 w-9 bg-primary rounded-xl flex items-center justify-center font-black text-[#022c22] mx-auto shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              ⚽
            </div>
          )}
          <button
            onClick={toggleCollapse}
            className="p-1.5 hover:bg-secondary/80 rounded-lg text-muted-foreground hover:text-foreground transition-colors border border-transparent hover:border-border"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" aria-hidden="true" /> : <ChevronLeft className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>

        {/* Content Box */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-5">
          {/* Stadium Select */}
          <div className="flex flex-col gap-1.5">
            {!isCollapsed && (
              <label htmlFor="stadium-select" className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1">
                Select Arena
              </label>
            )}
            <select
              id="stadium-select"
              aria-label="Select Arena"
              value={selectedStadiumId}
              onChange={(e) => setSelectedStadiumId(e.target.value)}
              className={`w-full bg-[#121A2E]/80 text-foreground text-xs font-semibold py-2.5 px-3 rounded-lg border border-border focus:ring-1 focus:ring-primary focus:outline-none transition-all cursor-pointer ${
                isCollapsed ? 'text-center px-1' : ''
              }`}
            >
              {MOCK_STADIUMS.map((stadium) => (
                <option key={stadium.id} value={stadium.id}>
                  {isCollapsed ? stadium.name.split(' ')[0] : `${stadium.name} (${stadium.city.split(',')[1].trim()})`}
                </option>
              ))}
            </select>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {!isCollapsed && (
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1 block mb-2">
                Navigation
              </span>
            )}
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3.5 px-3 py-3 rounded-lg text-sm font-medium border transition-all duration-200 ${
                    isActive
                      ? 'bg-primary/10 border-primary/30 text-primary shadow-inner shadow-primary/5'
                      : 'text-muted-foreground bg-transparent border-transparent hover:bg-secondary/40 hover:text-foreground'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {!isCollapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Custom widgets only shown when sidebar is expanded */}
          {!isCollapsed && (
            <div className="space-y-5 pt-3 border-t border-border/40">
              <RoleSwitcher />
              <AccessibilityMenu />
            </div>
          )}
        </div>

        {/* Footer Info */}
        {!isCollapsed && (
          <div className="p-4 border-t border-border/40 bg-secondary/10 flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
              <span className="text-xs text-muted-foreground">FIFA World Cup 2026</span>
            </div>
            <span className="text-[10px] text-muted-foreground/60">© 2026 PitchAI Ops. Prototype.</span>
          </div>
        )}
      </aside>
    </>
  );
}
