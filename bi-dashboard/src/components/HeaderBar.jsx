import React, { useState } from "react";
import logo from "../assets/logo.png";
import defaultAvatar from "../assets/default-avatar.png";
import { Modal, Button, Input, Form } from "antd";

const HeaderBar = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const showModal = () => setIsModalVisible(true);
  const handleCancel = () => setIsModalVisible(false);
  const handleSave = () => {
    form.validateFields().then(values => {
      console.log("Updated Profile:", values);
      // You can connect this to backend API to save username/password
      setIsModalVisible(false);
    });
  };

  return (
    <>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 24px",
          height: "64px",
          background: "#fff",
          borderBottom: "1px solid #f0f0f0",
          position: "fixed",
          top: 0,
          left: "220px", // space for sidebar
          right: 0,
          zIndex: 1000,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img src={logo} alt="FinanceIQ Logo" style={{ height: "36px", width: "36px" }} />
          <h1 style={{ color: "#1677ff", margin: 0 }}>FinanceIQ</h1>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }} onClick={showModal}>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, fontWeight: "bold" }}>Admin</p>
            <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Superuser</p>
          </div>
          <img
            src={defaultAvatar}
            alt="User Avatar"
            style={{ height: "40px", width: "40px", borderRadius: "50%", border: "2px solid #1677ff" }}
          />
        </div>
      </header>

      {/* Profile Modal */}
      <Modal
        title="Profile Settings"
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={[
          <Button key="cancel" onClick={handleCancel}>
            Cancel
          </Button>,
          <Button key="save" type="primary" onClick={handleSave}>
            Save
          </Button>,
        ]}
      >
        <Form form={form} layout="vertical" initialValues={{ username: "Admin", password: "" }}>
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please enter your username" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default HeaderBar;
