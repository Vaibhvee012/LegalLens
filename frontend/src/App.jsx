
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "./layouts/AppLayout.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";

function ComingSoon() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-4 rounded-full bg-orange-100 p-5">
        <span className="text-3xl">⚖️</span>
      </div>

      <h1 className="font-serif text-3xl text-[#202020]">
        Coming Soon
      </h1>

      <p className="mt-3 max-w-md text-sm text-gray-500">
        We're building this LegalLens feature. It will be available
        in an upcoming development milestone.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />

          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
