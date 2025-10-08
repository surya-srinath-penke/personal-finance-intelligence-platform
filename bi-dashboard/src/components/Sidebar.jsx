import React from "react";
import { Layout, Menu } from "antd";
import {
  HomeOutlined,
  BarChartOutlined,
  FileTextOutlined,
  LineChartOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";

const { Sider } = Layout;

export default function Sidebar() {
  const location = useLocation();

  const items = [
    { key: "/", icon: <HomeOutlined />, label: <Link to="/">Home</Link> },
    { key: "/dashboard", icon: <BarChartOutlined />, label: <Link to="/dashboard">Dashboard</Link> },
    { key: "/transactions", icon: <FileTextOutlined />, label: <Link to="/transactions">Transactions</Link> },
    { key: "/predictions", icon: <LineChartOutlined />, label: <Link to="/predictions">Predictions</Link> },
    { key: "/settings", icon: <SettingOutlined />, label: <Link to="/settings">Settings</Link> },
  ];

  return (
    <Sider
      width={220}
      style={{
        background: "#001529",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        overflowY: "auto",
      }}
    >
      <div
        style={{
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "20px",
          fontWeight: "bold",
          marginBottom: "12px",
        }}
      >
        FinanceIQ
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        style={{ background: "#001529", borderRight: 0 }}
        items={items}
      />
    </Sider>
  );
}
