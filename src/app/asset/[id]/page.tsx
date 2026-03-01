import Link from 'next/link';
import { mockAssets, mockLogs } from '@/lib/data';
import MaintenanceSection from '@/components/maintenance/MaintenanceSection';

const typeIcon: Record<string, string> = {
  Hardware: '💻',
  Vehicle: '🚗',
  Software: '📦',
};

export default async function AssetDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const asset = mockAssets.find((a) => a.id === id);
  const initialLogs = mockLogs.filter((l) => l.assetId === id);

  if (!asset) return (
    <div style={{ textAlign: 'center', padding: '100px 24px' }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
      <h2 style={{ fontSize: 24, fontWeight: 800, color: '#3D2800' }}>Asset Not Found</h2>
      <Link href="/" style={{ color: '#C89F00', fontWeight: 600 }}>← Back to Assets</Link>
    </div>
  );

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '40px 24px 60px' }}>

      {/* Back link */}
      <Link href="/" style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontSize: 13, fontWeight: 600, color: '#A07830',
        textDecoration: 'none',
        background: 'rgba(245,200,0,0.12)',
        border: '1px solid rgba(237,217,122,0.6)',
        borderRadius: 99, padding: '5px 14px', marginBottom: 32,
        transition: 'all 0.2s',
      }}>
        ← Back to Assets
      </Link>

      {/* Hero card */}
      <div style={{
        background: 'linear-gradient(135deg, #F5C800 0%, #FFE566 60%, #FFF3A0 100%)',
        borderRadius: 28,
        padding: '36px 40px',
        marginBottom: 32,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 8px 40px rgba(200,159,0,0.25)',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 200, height: 200,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, right: 80,
          width: 150, height: 150,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.10)',
          pointerEvents: 'none',
        }} />

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, position: 'relative' }}>
          {/* Icon box */}
          <div style={{
            width: 68, height: 68, borderRadius: 20,
            background: 'rgba(255,255,255,0.6)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 34,
            boxShadow: '0 4px 20px rgba(200,159,0,0.20)',
            flexShrink: 0,
          }}>
            {typeIcon[asset.type] ?? '📁'}
          </div>

          <div style={{ flex: 1 }}>
            {/* Status badge */}
            <span style={{
              display: 'inline-block',
              fontSize: 11, fontWeight: 700,
              color: asset.status === 'Active' ? '#14532D' : '#78350F',
              background: asset.status === 'Active' ? 'rgba(220,252,231,0.85)' : 'rgba(255,255,255,0.7)',
              border: `1px solid ${asset.status === 'Active' ? '#86EFAC' : 'rgba(255,255,255,0.5)'}`,
              borderRadius: 99, padding: '3px 12px', marginBottom: 10,
              backdropFilter: 'blur(4px)',
            }}>
              {asset.status === 'Active' ? '● Active' : '⚙ Under Maintenance'}
            </span>

            <h1 style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
              fontWeight: 900, color: '#3D2800',
              letterSpacing: '-0.8px', margin: '0 0 8px',
            }}>
              {asset.name}
            </h1>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[{ label: '🏢 ' + asset.department }, { label: '🔧 ' + asset.type }].map(tag => (
                <span key={tag.label} style={{
                  fontSize: 12, fontWeight: 600,
                  background: 'rgba(255,255,255,0.65)',
                  backdropFilter: 'blur(4px)',
                  border: '1px solid rgba(255,255,255,0.5)',
                  borderRadius: 99, padding: '4px 12px', color: '#5A3800',
                }}>
                  {tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Maintenance section container */}
      <div style={{
        background: '#FFFDF0',
        border: '1.5px solid #EDD97A',
        borderRadius: 24,
        padding: '28px 32px',
        boxShadow: '0 4px 24px rgba(200,159,0,0.08)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          marginBottom: 24, paddingBottom: 16,
          borderBottom: '1px solid #EDD97A',
        }}>
          <span style={{ fontSize: 20 }}>🔧</span>
          <h2 style={{ fontSize: 17, fontWeight: 800, color: '#3D2800', margin: 0 }}>Maintenance Records</h2>
          <span style={{
            fontSize: 11, fontWeight: 700, color: '#3D2800',
            background: '#F5C800', borderRadius: 99, padding: '2px 10px',
          }}>
            {initialLogs.length}
          </span>
        </div>
        <MaintenanceSection assetId={id} initialLogs={initialLogs} />
      </div>
    </div>
  );
}