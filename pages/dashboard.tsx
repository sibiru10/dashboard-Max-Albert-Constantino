import React, { useEffect } from 'react';
import Link from 'next/link';
import { Layout, Menu, Card, Typography, Button, Space, Avatar, message } from 'antd';
import {UserOutlined, IdcardOutlined, BookOutlined, TrophyOutlined, CheckCircleOutlined, LogoutOutlined, HomeOutlined} from '@ant-design/icons';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

export default function Dashboard() {
  useEffect(() => {
    message.success('Welcome back to your Student Dashboard!');
  }, []);

  const handleLogout = () => {
    message.info('You have been logged out successfully.');
  };

  const handleViewProfile = () => {
    message.info('Redirecting to full profile...');
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#001529' }}>
        <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px', marginRight: '40px' }}>
          StudentPortal
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['dashboard']}
          items={[
            {
              key: 'home',
              icon: <HomeOutlined />,
              label: <Link href="/">Home</Link>,
            },
            {
              key: 'dashboard',
              icon: <UserOutlined />,
              label: 'Dashboard',
            },
          ]}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content style={{ padding: '40px 50px', background: '#f0f2f5' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Title level={2} style={{ marginBottom: '24px' }}>
            Student Dashboard</Title>
          <Card
            bordered={false}
            style={{
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
              borderRadius: '8px',
            }}
          >
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <Space align="center" size="middle">
                <Avatar
                  size={64}
                  src="https://api.dicebear.com/7.x/miniavs/svg?seed=student"
                  icon={<UserOutlined />}
                />
                <div>
                  <Title level={4} style={{ margin: 0 }}>
                    Max Albert Constantino
                  </Title>
                  <Text type="secondary">Bachelor of Science in Computer Science</Text>
                </div>
              </Space>

              <hr style={{ border: 'none', borderTop: '1px solid #f0f0f0' }} />
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <Space>
                  <IdcardOutlined style={{ color: '#1890ff', fontSize: '18px' }} />
                  <Text strong>Student ID:</Text>
                  <Text>STU-2026-1029</Text>
                </Space>

                <Space>
                  <BookOutlined style={{ color: '#1890ff', fontSize: '18px' }} />
                  <Text strong>Current Semester:</Text>
                  <Text>Semester 6 (Junior)</Text>
                </Space>

                <Space>
                  <TrophyOutlined style={{ color: '#1890ff', fontSize: '18px' }} />
                  <Text strong>GPA:</Text>
                  <Text>3.85 / 4.00</Text>
                </Space>

                <Space>
                  <CheckCircleOutlined style={{ color: '#52c41a', fontSize: '18px' }} />
                  <Text strong>Active Status:</Text>
                  <Text type="success" strong>Enrolled / Good Standing</Text>
                </Space>
              </Space>

              <hr style={{ border: 'none', borderTop: '1px solid #f0f0f0' }} />

              <Space size="middle">
                <Button type="primary" icon={<UserOutlined />} onClick={handleViewProfile}>
                  View Profile
                </Button>
                <Button type="default" icon={<LogoutOutlined />} onClick={handleLogout}>
                  Log Out
                </Button>
              </Space>

            </Space>
          </Card>
        </div>
      </Content>
    </Layout>
  );
}