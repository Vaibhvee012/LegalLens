
import { Search, Bell, ChevronDown } from "lucide-react";

function Topbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-[#E5E2DF] bg-white px-6 md:px-8">
      <div>
        <p className="text-xs text-gray-400">LegalLens Workspace</p>
        <h2 className="mt-1 font-serif text-lg text-[#202020]">
          Document Intelligence
        </h2>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 md:flex">
          <Search size={17} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search documents..."
            className="w-44 bg-transparent text-sm outline-none"
          />
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#F28B68]" />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F28B68] font-semibold text-[#202020]">
            V
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium text-[#202020]">User</p>
            <p className="text-xs text-gray-400">Workspace Admin</p>
          </div>

          <ChevronDown size={16} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}

export default Topbar;
