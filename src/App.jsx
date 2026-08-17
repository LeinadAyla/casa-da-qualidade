import React, { useState } from 'react';
import HomeDashboard from './components/HomeDashboard';
import ProcessManagement from './components/ProcessManagement';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin.qualidade@casadaqualidade.com' && password === 'Qualidade@2026!') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('E-mail ou senha inválidos.');
    }
  };

  // FORÇADO: Se não estiver logado, NUNCA renderiza o dashboard
  if (!isLoggedIn) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light" style={{ width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 99999 }}>
        <div className="card shadow-lg p-4 border-0 rounded-4" style={{ maxWidth: '400px', width: '100%' }}>
          <div className="card-body">
            <div className="text-center mb-4">
              <i className="bi bi-shield-check fs-1 text-success"></i>
              <h3 className="fw-bold text-dark mt-2">Casa da Qualidade</h3>
              <p className="text-muted small">Enterprise Edition - Acesso Restrito</p>
            </div>
            {loginError && (
              <div className="alert alert-danger text-center py-2 small" role="alert">
                {loginError}
              </div>
            )}
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">E-mail corporativo</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin.qualidade@casadaqualidade.com"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="form-label small fw-semibold">Senha</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
              <button type="submit" className="btn btn-success w-100 py-2 fw-semibold shadow-sm">
                Entrar no Sistema
              </button>
            </form>
          </div>
          <div className="card-footer bg-transparent text-center text-muted small mt-2 pt-3 border-top">
            Enterprise Edition v2.6
          </div>
        </div>
      </div>
    );
  }

  // Só chega aqui se isLoggedIn for true
  return (
    <div className="d-flex min-vh-100 bg-light">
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

        <div className="mt-2 mb-2 px-2">
          <button onClick={() => setIsLoggedIn(false)} className="btn btn-outline-danger btn-sm w-100">
            <i className="bi bi-box-arrow-right me-2"></i> Sair do Sistema
          </button>
        </div>

        <div className="mt-auto pt-3 border-top border-secondary text-center small text-muted">
          <span className="d-block text-white-50">Enterprise Edition v2.6</span>
          <span className="text-success fw-semibold">● Sistema Operacional Ativo</span>
        </div>
      </nav>

      <main className="flex-grow-1 p-4 overflow-auto">
        <div className="container-fluid">
          {activeTab === 'dashboard' && <HomeDashboard />}
          {activeTab === 'processes' && <ProcessManagement />}
        </div>
      </main>
    </div>
  );
}