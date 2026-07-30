import Link from 'next/link';
import { Button, Typography, Space } from 'antd';

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <Title level={2}>Welcome to the University Portal</Title>
      <Paragraph>Please access your student portal below.</Paragraph>
      <Space>
        <Link href="/dashboard">
          <Button type="primary" size="large">
            Go to Student Dashboard
          </Button>
        </Link>
      </Space>
    </div>
  );
}