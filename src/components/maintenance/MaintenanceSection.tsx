'use client';
import { useState } from 'react';
import { MaintenanceLog } from '@/lib/data';
import MaintenanceLogList from './MaintenanceLogList';
import MaintenanceLogForm from './MaintenanceLogForm';

export default function MaintenanceSection({
  assetId,
  initialLogs,
}: {
  assetId: string;
  initialLogs: MaintenanceLog[];
}) {
  const [logs, setLogs] = useState<MaintenanceLog[]>(initialLogs);
  const [showModal, setShowModal] = useState(false);

  const handleAddLog = (data: { title: string; date: string; outcome: string }) => {
    const logEntry: MaintenanceLog = {
      id: Math.random().toString(),
      assetId,
      title: data.title,
      date: data.date,
      performedBy: 'Current User',
      outcome: data.outcome,
    };
    setLogs([logEntry, ...logs]);
    setShowModal(false); // ปิด modal หลัง save
  };

  return (
    <>
      {/* Log list + Add button */}
      <div>
        <MaintenanceLogList logs={logs} />

        {/* Add Log Button */}
        <button
          onClick={() => setShowModal(true)}
          style={{
            marginTop: 20,
            width: '100%',
            padding: '12px 0',
            background: 'linear-gradient(135deg, #F5C800, #E0A800)',
            color: '#3D2800',
            fontWeight: 800,
            fontSize: 14,
            border: 'none',
            borderRadius: 14,
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(200,159,0,0.28)',
            fontFamily: 'inherit',
            letterSpacing: '0.02em',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 24px rgba(200,159,0,0.38)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 16px rgba(200,159,0,0.28)';
          }}
        >
          <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Add Maintenance Log
        </button>
      </div>

      {/* Modal Backdrop */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(61,40,0,0.35)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            animation: 'fadeIn 0.18s ease',
          }}
        >
          {/* Modal Card */}
          <div
            onClick={e => e.stopPropagation()} // ไม่ให้ click ทะลุผ่าน
            style={{
              background: '#FFFDF0',
              border: '2px solid #EDD97A',
              borderRadius: 24,
              padding: '32px 28px 28px',
              width: '100%',
              maxWidth: 440,
              boxShadow: '0 24px 60px rgba(61,40,0,0.18)',
              position: 'relative',
              animation: 'slideUp 0.22s cubic-bezier(0.34,1.56,0.64,1)',
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setShowModal(false)}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                width: 32,
                height: 32,
                borderRadius: 99,
                border: '1.5px solid #EDD97A',
                background: '#FFF3C4',
                color: '#7A5500',
                fontWeight: 700,
                fontSize: 16,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                lineHeight: 1,
                fontFamily: 'inherit',
              }}
            >
              ×
            </button>

            <MaintenanceLogForm onAddLog={handleAddLog} />
          </div>
        </div>
      )}

      {/* Keyframe animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}