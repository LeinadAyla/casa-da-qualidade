import React from 'react';
import WeatherDashboard from './WeatherDashboard';

export default function HomeDashboard() {
  const projects = [
    { id: 'PRJ-01', name: 'Casa da Qualidade (QFD)', status: 'Em Produção', progress: 85, lead: 'Wilson Freitas' },
    { id: 'PRJ-02', name: 'Aviation Intelligence v5.7', status: 'Ativo', progress: 92, lead: 'Arlane Aguiar' },
    { id: 'PRJ-03', name: 'SecretVault & Bash Automation', status: 'Homologação', progress: 70, lead: 'Equipe DevOps' }
  ];

  const team = [
    { name: 'Wilson Freitas', role: 'Arquiteto de Software & Engenheiro', department: 'Engenharia / Fullstack' },
    { name: 'Arlane Aguiar', role: 'Gestão de Agência & Operações', department: 'Mimos da Ayla / Negócios' },
    { name: 'Ayla Aguiar', role: 'Inspiração & Qualidade Total', department: 'Governança' }
  ];

  return (
    <div className="container-fluid px-0">
      {/* Banner de Boas-Vindas Estilo 2026 */}
      <div className="p-4 mb-4 rounded-4 shadow-sm text-white" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="badge bg-success bg-opacity-25 text-success border border-success px-3 py-1 rounded-pill mb-2 fw-semibold">
              <i className="bi bi-cpu-fill me-1"></i> Central Operacional 2026
            </span>
            <h2 className="fw-bold mb-2">Painel de Controle Corporativo</h2>
            <p className="text-white-50 mb-0">
              Visão unificada de projetos em andamento, avatares da equipe técnica e monitoramento climático regional em tempo real.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <div className="d-inline-block bg-white bg-opacity-10 p-3 rounded-3 border border-secondary text-start">
              <div className="small text-white-50">Sede Principal</div>
              <div className="fw-bold text-success"><i className="bi bi-geo-alt-fill"></i> Manaus, AM - Brasil</div>
            </div>
          </div>
        </div>
      </div>

      {/* Seção de Projetos Ativos */}
      <div className="mb-5">
        <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
          <i className="bi bi-kanban text-success"></i> Projetos Ativos na Base
        </h4>
        <div className="row g-3">
          {projects.map((proj) => (
            <div className="col-md-4" key={proj.id}>
              <div className="card border-0 shadow-sm rounded-4 p-3 h-100 bg-white">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge bg-light text-secondary border">{proj.id}</span>
                  <span className="badge bg-success bg-opacity-10 text-success fw-semibold">{proj.status}</span>
                </div>
                <h5 className="fw-bold text-dark mb-1">{proj.name}</h5>
                <p className="text-muted small mb-3">Líder técnico: <span className="text-dark fw-semibold">{proj.lead}</span></p>
                <div className="mt-auto">
                  <div className="d-flex justify-content-between small text-muted mb-1">
                    <span>Progresso</span>
                    <span className="fw-bold text-dark">{proj.progress}%</span>
                  </div>
                  <div className="progress" style={{ height: '6px' }}>
                    <div className="progress-bar bg-success" role="progressbar" style={{ width: `${proj.progress}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Seção de Equipe & Avatares */}
      <div className="mb-5">
        <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
          <i className="bi bi-people-fill text-success"></i> Colaboradores & Avatares
        </h4>
        <div className="row g-3">
          {team.map((member, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(member.name)}`}
                    alt={member.name}
                    className="rounded-circle bg-light border"
                    width="56"
                    height="56"
                  />
                  <div>
                    <h6 className="fw-bold text-dark mb-0">{member.name}</h6>
                    <small className="text-muted d-block">{member.role}</small>
                    <span className="badge bg-light text-secondary border mt-1">{member.department}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Seção do Clima com OpenWeather API */}
      <div className="bg-white border-0 shadow-sm rounded-4 p-4 mb-4">
        <WeatherDashboard />
      </div>
    </div>
  );
}
