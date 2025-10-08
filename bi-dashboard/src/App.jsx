import React from "react";
import { Layout } from "antd";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import HeaderBar from "./components/HeaderBar";
import HomePage from "./pages/HomePage";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Predictions from "./pages/Predictions";
import Settings from "./pages/Settings";

const { Content } = Layout;

export default function App() {
  return (
    <Router>
      <Layout>
        {/* LEFT SIDEBAR */}
        <Sidebar />

        {/* RIGHT MAIN AREA */}
        <Layout style={{ marginLeft: 220 }}>
          {/* HEADER */}
          <HeaderBar />

          {/* MAIN CONTENT */}
          <Content
            style={{
              marginTop: 64,        // space for fixed header
              padding: "24px",
              backgroundColor: "#f0f2f5",
              minHeight: "calc(100vh - 64px)",
            }}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/predictions" element={<Predictions />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
}
