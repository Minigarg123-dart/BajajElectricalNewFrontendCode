import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar";
import Dashboard from "@/pages/Dashboard";
import Retailers from "@/pages/Retailers";
import Form from "@/pages/Form";
import Environment from "@/pages/Environment";
import Agent from "@/pages/Agent";
import Settings from "@/pages/Settings";
import Login from "@/pages/Login";

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen" style={{ background: "#EBEFF5" }}>
      <Sidebar />
      <main className="flex-1 ml-0 md:ml-64 min-h-screen overflow-auto">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/retailers" element={<AppLayout><Retailers /></AppLayout>} />
        <Route path="/form" element={<AppLayout><Form /></AppLayout>} />
        <Route path="/environment" element={<AppLayout><Environment /></AppLayout>} />
        <Route path="/agent" element={<AppLayout><Agent /></AppLayout>} />
        <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />
      </Routes>
    </BrowserRouter>
  );
}

