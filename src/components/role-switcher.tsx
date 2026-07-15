'use client';

import { useAppStore } from '../lib/store';
import { UserRole } from '../types';
import { Shield, User, Users } from 'lucide-react';

export default function RoleSwitcher() {
  const { userRole, setUserRole } = useAppStore();

  const roles: { value: UserRole; label: string; icon: React.ElementType; color: string }[] = [
    { value: 'fan', label: 'Fan Mode', icon: User, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' },
    { value: 'staff', label: 'Staff Hub', icon: Shield, color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
    { value: 'volunteer', label: 'Volunteer', icon: Users, color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' },
  ];

  return (
    <div className="flex flex-col gap-2 p-3 bg-secondary/40 rounded-xl border border-border">
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-1">
        Current Persona
      </span>
      <div className="flex flex-col gap-1.5">
        {roles.map((role) => {
          const Icon = role.icon;
          const isActive = userRole === role.value;
          return (
            <button
              key={role.value}
              onClick={() => setUserRole(role.value)}
              className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg border transition-all duration-200 ${
                isActive
                  ? `${role.color} border-current shadow-sm`
                  : 'text-muted-foreground bg-transparent border-transparent hover:bg-secondary/60 hover:text-foreground'
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              <span>{role.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
