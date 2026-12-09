
import {
  Scale,
  Home,
  FileText,
  Folder,
  MessageSquare,
  ShieldAlert,
  ListChecks,
  GitCompare,
  FileBarChart,
  Settings,
  ChevronRight,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", path: "/", icon: Home },
      { name: "Documents", path: "/documents", icon: FileText },
      { name: "Deal Rooms", path: "/deal-rooms", icon: Folder },
      { name: "AI Workspace", path: "/ai-workspace", icon: MessageSquare },
    ],
  },
  {
    title: "LEGAL INTELLIGENCE",
    items: [
      { name: "Clause Intelligence", path: "/clauses", icon: Scale },
      { name: "Risk Analysis", path: "/risk-analysis", icon: ShieldAlert },
      { name: "Obligations", path: "/obligations", icon: ListChecks },
      { name: "Comparisons", path: "/comparisons", icon: GitCompare },
      { name: "Reports", path: "/reports", icon: FileBarChart },
    ],
  },
];

function Sidebar() {
  return (
    <aside className="flex w-[250px] shrink-0 flex-col bg-[#202020] px-4 py-5 text-white">

      {/* Brand */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F28B68]">
          <Scale size={21} className="text-white" />
        </div>

        <div>
          <h1 className="font-serif text-2xl tracking-wide">
            LegalLens
          </h1>
          <p className="text-[10px] tracking-[2px] text-gray-400">
            LEGAL INTELLIGENCE
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 space-y-8">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.5px] text-gray-500">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all ${
                        isActive
                          ? "bg-white font-medium text-[#202020]"
                          : "text-gray-400 hover:bg-[#303030] hover:text-white"
                      }`
                    }
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                    {item.path === "/" && (
                      <ChevronRight size={15} className="ml-auto" />
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Settings */}
      <div className="border-t border-white/10 pt-4">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-3 text-sm ${
              isActive
                ? "bg-white text-[#202020]"
                : "text-gray-400 hover:bg-[#303030] hover:text-white"
            }`
          }
        >
          <Settings size={18} />
          Settings
        </NavLink>

        <p className="mt-5 px-3 text-[10px] text-gray-600">
          LEGALLENS v1.0
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
