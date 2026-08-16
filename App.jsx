import React, { useState } from 'react';
import HomeDashboard from './components/HomeDashboard';
import ProcessManagement from './components/ProcessManagement';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar Corporativa Moderna */}
      <nav className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark shadow" style={{ width: '280px' }}>
        <div className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none px-2 py-2">
          <i className="bi bi-shield-check fs-4 me-2 text-success"></i>
          <span className="fs-5 fw-bold tracking-wide">Casa da Qualidade</span>
        </div>
        <hr className="text-secondary" />
        <ul className="nav nav-pills flex-column mb-auto gap-1">
          <li>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`nav-link text-white w-100 text-start d-flex align-items-center gap-2 py-2 px-3 rounded-3 ${activeTab === 'dashboard' ? 'active bg-success fw-semibold shadow-sm' : 'hover-dark'}`}
            >
              <i className="bi bi-speedometer2"></i> Dashboard Geral
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('processes')}
              className={`nav-link text-white w-100 text-start d-flex align-items-center gap-2 py-2 px-3 rounded-3 ${activeTab === 'processes' ? 'active bg-success fw-semibold shadow-sm' : 'hover-dark'}`}
            >
              <i className="bi bi-journal-text"></i> Controle de Processos
            </button>
          </li>
        </ul>
        <div className="mt-auto pt-3 border-top border-secondary text-center small text-muted">
          <span className="d-block text-white-50">Enterprise Edition v2.6</span>
          <span className="text-success fw-semibold">● Sistema Operacional Ativo</span>
        </div>
      </nav>

      {/* Conteúdo Principal */}
      <main className="flex-grow-1 p-4 overflow-auto">
        <div className="container-fluid">
          {activeTab === 'dashboard' && <HomeDashboard />}
          {activeTab === 'processes' && <ProcessManagement />}
        </div>
      </main>
    </div>
  );
}
