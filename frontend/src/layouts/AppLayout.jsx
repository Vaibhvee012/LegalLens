
import Sidebar from "../components/common/Sidebar";
import Topbar from "../components/common/Topbar";

function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#F1F1F3]">

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>

    </div>
  );
}

export default AppLayout;
