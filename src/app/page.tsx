import { mockAssets } from '@/lib/data';
import AssetCard from '@/components/assets/AssetCard';

export default function Home() {
  const activeCount = mockAssets.filter(a => a.status === 'Active').length;

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '60px 24px 40px' }}>

      {/* Hero */}
      <div style={{ marginBottom: 56, textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(245,200,0,0.15)',
          border: '1px solid rgba(237,217,122,0.7)',
          borderRadius: 99,
          padding: '5px 14px',
          fontSize: 12,
          fontWeight: 700,
          color: '#A07830',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: 20,
        }}>
          ✦ Dashboard Overview
        </div>
        <h1 style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 900,
          color: '#3D2800',
          letterSpacing: '-1.5px',
          lineHeight: 1.15,
          margin: '0 0 16px',
        }}>
          Manage Your{' '}
          <span style={{
            background: 'linear-gradient(90deg, #C89F00, #F5C800)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Assets
          </span>
        </h1>
        <p style={{ color: '#A07830', fontSize: 17, maxWidth: 480, margin: '0 auto' }}>
          Track, monitor, and manage all your company assets from one central dashboard.
        </p>

        {/* Stat chips */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap' }}>
          {[
            { label: 'Total Assets', value: mockAssets.length, icon: '📊' },
            { label: 'Active', value: activeCount, icon: '✅' },
            { label: 'Departments', value: new Set(mockAssets.map(a => a.department)).size, icon: '🏢' },
          ].map(stat => (
            <div key={stat.label} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: '#FFFDF0',
              border: '1.5px solid #EDD97A',
              borderRadius: 12,
              padding: '8px 18px',
              boxShadow: '0 2px 8px rgba(200,159,0,0.08)',
            }}>
              <span style={{ fontSize: 18 }}>{stat.icon}</span>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#3D2800', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#A07830', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#3D2800', margin: 0 }}>All Assets</h2>
        <span style={{
          fontSize: 12, fontWeight: 700, color: '#3D2800',
          background: '#F5C800', borderRadius: 99, padding: '2px 10px',
        }}>
          {mockAssets.length}
        </span>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #EDD97A, transparent)' }} />
      </div>

      {/* Asset grid — uses Client Component for hover effects */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {mockAssets.map((asset) => (
          <AssetCard key={asset.id} asset={asset} />
        ))}
      </div>
    </div>
  );
}