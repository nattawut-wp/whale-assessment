'use client';
import Link from 'next/link';
import { Asset } from '@/lib/data';

const typeIcon: Record<string, string> = {
  Hardware: '💻',
  Vehicle: '🚗',
  Software: '📦',
};

const deptColor: Record<string, string> = {
  IT: '#6366F1',
  Operations: '#F59E0B',
  Sales: '#10B981',
};

export default function AssetCard({ asset }: { asset: Asset }) {
  return (
    <Link href={`/asset/${asset.id}`} style={{ textDecoration: 'none' }}>
      <div
        style={{
          background: '#FFFDF0',
          border: '1.5px solid #EDD97A',
          borderRadius: 20,
          padding: '20px 22px',
          cursor: 'pointer',
          transition: 'all 0.25s ease',
          boxShadow: '0 2px 12px rgba(200,159,0,0.08)',
          position: 'relative',
          overflow: 'hidden',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.transform = 'translateY(-4px)';
          el.style.boxShadow = '0 16px 40px rgba(200,159,0,0.22)';
          el.style.borderColor = '#F5C800';
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.transform = 'translateY(0)';
          el.style.boxShadow = '0 2px 12px rgba(200,159,0,0.08)';
          el.style.borderColor = '#EDD97A';
        }}
      >
        {/* Top row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 14,
            background: 'linear-gradient(135deg, #FFF3C4, #FFE066)',
            border: '1.5px solid #EDD97A',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22,
          }}>
            {typeIcon[asset.type] ?? '📁'}
          </div>
          <span style={{
            fontSize: 11, fontWeight: 700,
            color: asset.status === 'Active' ? '#166534' : '#92400E',
            background: asset.status === 'Active' ? '#DCFCE7' : '#FEF3C7',
            border: `1px solid ${asset.status === 'Active' ? '#BBF7D0' : '#FDE68A'}`,
            borderRadius: 99, padding: '3px 10px',
          }}>
            {asset.status === 'Active' ? '● Active' : '⚙ Maintenance'}
          </span>
        </div>

        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#3D2800', margin: '0 0 8px', letterSpacing: '-0.3px' }}>
          {asset.name}
        </h3>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span style={{
            fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 99,
            background: '#FFF0A0', color: '#7A5500', border: '1px solid #EDD97A',
          }}>
            {asset.type}
          </span>
          <span style={{
            fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 99,
            color: 'white',
            background: deptColor[asset.department] ?? '#6B7280',
          }}>
            {asset.department}
          </span>
        </div>

        {/* Arrow */}
        <div style={{
          position: 'absolute', bottom: 18, right: 20,
          fontSize: 18, color: '#C89F00', opacity: 0.6,
        }}>→</div>
      </div>
    </Link>
  );
}
