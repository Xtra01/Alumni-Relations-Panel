import React from 'react';
import { Users, LayoutDashboard, Settings, LogOut, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils.ts';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  setCollapsed,
  activeTab,
  setActiveTab,
}) => {
  const menuItems = [
    { id: 'alumni', label: 'Mezunlar', icon: Users },
    { id: 'dashboard', label: 'Panel', icon: LayoutDashboard },
    { id: 'settings', label: 'Ayarlar', icon: Settings },
  ];

  return (
    <div 
      className={cn(
        "flex flex-col bg-[#0F1117] border-r border-[#2A2D3A] transition-all duration-300 relative",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <div className="h-14 flex items-center px-4 border-b border-[#2A2D3A]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#5B6EF5] rounded-lg flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-[14px] font-bold text-[#F0F2F5] leading-tight">Koç Mezun</span>
              <span className="text-[10px] text-[#8B8FA8] uppercase tracking-wider">Veri Yönetimi</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 py-4 px-2 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all group",
              activeTab === item.id 
                ? "bg-[#5B6EF5] text-white" 
                : "text-[#8B8FA8] hover:bg-[#2A2D3A] hover:text-[#F0F2F5]"
            )}
          >
            <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-white" : "text-[#8B8FA8] group-hover:text-[#F0F2F5]")} />
            {!collapsed && <span className="text-[14px] font-medium">{item.label}</span>}
          </button>
        ))}
      </div>

      <div className="p-2 border-t border-[#2A2D3A]">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-[#8B8FA8] hover:bg-[#2A2D3A] hover:text-[#F87171] transition-all">
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="text-[14px] font-medium">Çıkış Yap</span>}
        </button>
      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-[#2A2D3A] border border-[#2A2D3A] rounded-full flex items-center justify-center text-[#8B8FA8] hover:text-[#F0F2F5] transition-colors z-50"
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};
