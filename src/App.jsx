import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Orders } from "./pages/Orders";
import { Customers } from "./pages/Customers";
import { Messages } from "./pages/Messages";
import { Settings } from "./pages/Settings";
import { Analytics } from "./pages/Analytics";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="messages" element={<Messages />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<div className="flex flex-col items-center justify-center h-full text-muted-foreground animate-in fade-in duration-500">
            <h2 className="text-2xl font-bold mb-2 text-foreground">Coming Soon</h2>
            <p className="max-w-xs text-center">This page is currently under construction and will be available soon.</p>
            <div className="mt-6 w-12 h-1 bg-primary rounded-full animate-pulse" />
          </div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
