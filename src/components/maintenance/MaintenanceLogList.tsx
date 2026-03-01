import { MaintenanceLog } from '@/lib/data';

const outcomeStyle: Record<string, { color: string; bg: string; border: string }> = {
  Resolved:            { color: '#14532D', bg: '#DCFCE7', border: '#86EFAC' },
  Ongoing:             { color: '#78350F', bg: '#FEF3C7', border: '#FDE68A' },
  'Requires Escalation': { color: '#581C87', bg: '#F3E8FF', border: '#D8B4FE' },
};

export default function MaintenanceLogList({ logs }: { logs: MaintenanceLog[] }) {
  return (
    <div>
      <h2 style={{ fontSize: 14, fontWeight: 700, color: '#3D2800', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
        <span>📋</span> History ({logs.length})
      </h2>

      {logs.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '32px 16px',
          background: '#FFFFF5',
          border: '2px dashed #EDD97A',
          borderRadius: 16,
          color: '#A07830',
        }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>📭</div>
          <p style={{ fontSize: 13, fontWeight: 600, margin: 0 }}>No logs yet</p>
          <p style={{ fontSize: 12, margin: '4px 0 0', opacity: 0.7 }}>Add one using the form →</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {logs.map((log, i) => {
            const style = outcomeStyle[log.outcome] ?? { color: '#3D2800', bg: '#FFFDF0', border: '#EDD97A' };
            return (
              <div key={log.id} style={{
                padding: '14px 16px',
                background: '#FFFFFF',
                border: '1.5px solid #EDD97A',
                borderRadius: 16,
                boxShadow: '0 2px 8px rgba(200,159,0,0.06)',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Left accent stripe */}
                <div style={{
                  position: 'absolute', left: 0, top: 0, bottom: 0,
                  width: 4, background: '#F5C800', borderRadius: '99px 0 0 99px',
                }} />

                <div style={{ paddingLeft: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: '#3D2800', margin: 0 }}>
                      {log.title}
                    </h3>
                    <span style={{
                      fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap',
                      color: style.color, background: style.bg,
                      border: `1px solid ${style.border}`,
                      borderRadius: 99, padding: '2px 9px', flexShrink: 0,
                    }}>
                      {log.outcome}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
                    <span style={{ fontSize: 11, color: '#A07830', fontWeight: 500 }}>📅 {log.date}</span>
                    <span style={{ fontSize: 11, color: '#A07830', fontWeight: 500 }}>👤 {log.performedBy}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}