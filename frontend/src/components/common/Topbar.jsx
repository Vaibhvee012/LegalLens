
import {
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#E5E5E5] bg-white px-6">

      {/* Search */}
      <div className="flex w-full max-w-[600px] items-center gap-3 rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-3">
        <Search size={18} className="text-gray-400" />

        <input
          type="text"
          placeholder="Search documents, clauses, matters..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
        />
      </div>

      {/* Actions */}
      <div className="ml-6 flex shrink-0 items-center gap-4">

        <button className="relative rounded-lg border border-[#EEEEEE] p-3 hover:bg-gray-50">
          <Bell size={19} className="text-[#555555]" />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#F28B68]" />
        </button>

        <button className="flex items-center gap-2 rounded-lg border border-[#EEEEEE] px-3 py-2 hover:bg-gray-50">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8D9CC] text-sm font-semibold text-[#9C543A]">
            V
          </div>

          <ChevronDown size={15} className="text-gray-500" />
        </button>

      </div>
    </header>
  );
}

export default Topbar;
