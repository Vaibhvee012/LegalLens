
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Dashboard() {
  return <h1 className="text-3xl font-bold">LegalLens Dashboard</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
