import React from 'react';

export default function EmployeeCard({ name, role, department }) {
  const avatarUrl = 'https://api.dicebear.com/9.x/avataaars/svg?seed=' + encodeURIComponent(name);

  return (
    <div className="card shadow-sm p-3 mb-4 bg-white rounded" style={{ border: '1px solid #e2e8f0', borderRadius: '12px' }}>
      <div className="d-flex align-items-center gap-3">
        <img 
          src={avatarUrl} 
          alt={'Avatar de ' + name} 
          width="64" 
          height="64" 
          className="rounded-circle mb-2" 
          style={{ objectFit: 'cover', background: '#f8fafc', padding: '4px', border: '1px solid #cbd5e1' }}
        />
        <div>
          <h5 className="mb-1" style={{ fontWeight: '600', color: '#1e293b' }}>{name}</h5>
          <p className="text-muted mb-1" style={{ fontSize: '0.9rem' }}>{role}</p>
          {department && (
            <span className="badge bg-light text-dark" style={{ fontSize: '0.75rem', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
              {department}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}