
import { NavLink } from "react-router-dom";
import {
  Scale,
  LayoutDashboard,
  FileText,
  Folder,
  MessageSquare,
  ShieldAlert,
  GitCompare,
  FileBarChart,
  Settings,
  ListChecks,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Documents", path: "/documents", icon: FileText },
  { name: "Deal Rooms", path: "/deal-rooms", icon: Folder },
  { name: "AI Workspace", path: "/ai-workspace", icon: MessageSquare },
  { name: "Clause Library", path: "/clauses", icon: ListChecks },
  { name: "Risk Analysis", path: "/risk-analysis", icon: ShieldAlert },
  { name: "Obligations", path: "/obligations", icon: ListChecks },
  { name: "Comparisons", path: "/comparisons", icon: GitCompare },
  { name: "Reports", path: "/reports", icon: FileBarChart },
];

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#202020] px-4 py-6 text-white">
      <div className="mb-10 flex items-center gap-3 px-3">
        <div className="rounded-lg bg-[#F28B68] p-2 text-[#202020]">
          <Scale size={22} />
        </div>

        <div>
          <h1 className="font-serif text-xl font-semibold">LegalLens</h1>
          <p className="text-xs text-gray-400">Legal Intelligence</p>
        </div>
      </div>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Workspace
      </p>

      <nav className="flex-1 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                  isActive
                    ? "bg-white font-semibold text-[#202020]"
                    : "text-gray-300 hover:bg-[#333333] hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-gray-700 pt-5">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-3 text-sm ${
              isActive
                ? "bg-white text-[#202020]"
                : "text-gray-300 hover:bg-[#333333]"
            }`
          }
        >
          <Settings size={18} />
          Settings
        </NavLink>

        <div className="mt-6 rounded-lg bg-[#2B2B2B] p-3">
          <p className="text-sm font-medium">LegalLens Workspace</p>
          <p className="mt-1 text-xs text-gray-400">Free development plan</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
