"use client";

import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { LayoutDashboard, Wheat, Users, BarChart2, Settings } from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard",      active: false },
  { icon: Wheat,           label: "Farmer Support", active: true  },
  { icon: Users,           label: "Profiles",       active: false },
  { icon: BarChart2,       label: "Reports",        active: false },
  { icon: Settings,        label: "Settings",       active: false },
];

export default function Sidebar({
  isOpen = false,
  onClose,
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) {
  return (
    <TooltipProvider delayDuration={200}>
      <aside
        className={[
          // Base
          "flex flex-col items-center bg-white border-r border-gray-200 flex-shrink-0",
          // Mobile: fixed overlay, slides in/out from the left
          "fixed inset-y-0 left-0 z-40 transition-transform duration-200 ease-in-out",
          // Desktop (lg+): back in normal flow, always visible
          "lg:static lg:translate-x-0",
          // Toggle based on open state (only matters on mobile)
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        style={{ width: 56, minWidth: 56, height: "100vh" }}
        aria-label="Main navigation"
      >
        {/* Logo mark */}
        <div style={{ marginTop: 16, marginBottom: 12 }}>
          <img
            src="/logo-mark.svg"
            alt="TreeSyt"
            style={{ width: 36, height: 36, borderRadius: 8, display: "block" }}
          />
        </div>

        {/* Nav items */}
        <nav className="flex flex-col items-center gap-1 w-full px-1.5" aria-label="Site navigation">
          {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <button
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className="relative flex items-center justify-center transition-colors"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 8,
                    background: active ? "var(--green-50)" : "transparent",
                    color: active ? "var(--green-600)" : "var(--gray-500)",
                    borderRight: active ? "4px solid var(--green-600)" : "4px solid transparent",
                  }}
                  onClick={onClose}
                  onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "var(--gray-100)"; }}
                  onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={8}>
                <p>{label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </nav>
      </aside>
    </TooltipProvider>
  );
}
