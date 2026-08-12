import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Registry from "./pages/Registry";
import FieldApp from "./pages/FieldApp";
import Pipeline from "./pages/Pipeline";
import Dashboard from "./pages/Dashboard";
import Ledger from "./pages/Ledger";
import Marketplace from "./pages/Marketplace";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/registry" element={<Registry />} />
          <Route path="/field-app" element={<FieldApp />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ledger" element={<Ledger />} />
          <Route path="/marketplace" element={<Marketplace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
