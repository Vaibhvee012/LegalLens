
import { Outlet } from "react-router-dom";

import Sidebar from "../components/common/Sidebar.jsx";
import Topbar from "../components/common/Topbar.jsx";
import BackendStatus from "../components/common/BackendStatus.jsx";

function AppLayout() {
  return (
    <div className="flex min-h-screen bg-[#F1F1F3]">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <div className="flex justify-end border-b border-[#D9D9D9] bg-white px-6 py-3">
          <BackendStatus />
        </div>

        <main className="flex-1 p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
