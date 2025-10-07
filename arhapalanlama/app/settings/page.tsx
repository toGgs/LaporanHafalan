"use client";
import React, { useState, useEffect } from "react";
import { Form, Input, Button, Card, Upload, message, Avatar, Divider } from "antd";
import { UploadOutlined, UserOutlined, LockOutlined, PhoneOutlined } from "@ant-design/icons";
import LayoutApp from "../components/LayoutApp";
import type { UploadProps } from "antd";

interface User {
  id: number;
  username: string;
  namaLengkap: string;
  foto?: string;
  noTlp?: string;
  role: { name: string };
}

export default function SettingsPage() {
  const [form] = Form.useForm();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

  // Assume current user ID is 1 for demo; in real app, get from auth context
  const userId = 1;

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/users/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setUser(data);
        form.setFieldsValue({
          namaLengkap: data.namaLengkap,
          noTlp: data.noTlp,
        });
      } else {
        message.error("Failed to fetch user data");
      }
    } catch (error) {
      message.error("Error fetching user data");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (values: any) => {
    setUpdating(true);
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        message.success("Settings updated successfully");
        fetchUser(); // Refresh data
      } else {
        message.error("Failed to update settings");
      }
    } catch (error) {
      message.error("Error updating settings");
    } finally {
      setUpdating(false);
    }
  };

  const uploadProps: UploadProps = {
    name: "file",
    action: "/api/upload", // Assume an upload API exists
    onChange(info) {
      if (info.file.status === "done") {
        message.success("Photo uploaded successfully");
        // Update user foto in form
        form.setFieldsValue({ foto: info.file.response.url });
      } else if (info.file.status === "error") {
        message.error("Photo upload failed");
      }
    },
  };

  if (loading) return <LayoutApp><div>Loading...</div></LayoutApp>;

  return (
    <LayoutApp>
      <h1>Settings</h1>
      <Card title="Profile Settings" style={{ maxWidth: 600 }}>
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item label="Full Name" name="namaLengkap" rules={[{ required: true, message: "Please enter your full name" }]}>
            <Input prefix={<UserOutlined />} placeholder="Enter your full name" />
          </Form.Item>
          <Form.Item label="Phone Number" name="noTlp">
            <Input prefix={<PhoneOutlined />} placeholder="Enter your phone number" />
          </Form.Item>
          <Form.Item label="Profile Photo">
            <Upload {...uploadProps}>
              <Button icon={<UploadOutlined />}>Upload Photo</Button>
            </Upload>
            {user?.foto && <Avatar src={user.foto} size="large" style={{ marginLeft: 10 }} />}
          </Form.Item>
          <Divider />
          <Form.Item label="New Password" name="password">
            <Input.Password prefix={<LockOutlined />} placeholder="Enter new password (leave blank to keep current)" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={updating}>
              Update Settings
            </Button>
          </Form.Item>
        </Form>
        {user && (
          <d  iv style={{ marginTop: 20 }}>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Role:</strong> {user.role.name}</p>
          </div>
        )}
      </Card>
    </LayoutApp>
  );
}
