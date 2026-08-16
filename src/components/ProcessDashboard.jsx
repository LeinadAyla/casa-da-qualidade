import React, { useState } from 'react';

export default function ProcessDashboard() {
  const [processes, setProcesses] = useState([
    { id: 'PROC-001', title: 'Homologação de Fornecedores', status: 'Transcorrendo', audit: 'Aprovado', risk: 'Baixo' },
    { id: 'PROC-002', title: 'Auditoria de Conformidade ISO', status: 'Auditado', audit: 'Pendente', risk: 'Médio' },
    { id: 'PROC-003', title: 'Contestação de Requisitos Técnicos', status: 'Contestado', audit: 'Em Revisão', risk: 'Alto' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ title: '', status: 'Transcorrendo', audit: 'Pendente', risk: 'Baixo' });

  const handleOpenModal = (process = null) => {
    if (process) {
      setCurrentId(process.id);
      setFormData({ title: process.title, status: process.status, audit: process.audit, risk: process.risk });
    } else {
      setCurrentId(null);
      setFormData({ title: '', status: 'Transcorrendo', audit: 'Pendente', risk: 'Baixo' });
    }
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    if (currentId) {
      setProcesses(processes.map(p => p.id === currentId ? { ...p, ...formData } : p));
    } else {
      const newId = 'PROC-0' + (processes.length + 1);
      setProcesses([...processes, { id: newId, ...formData }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (confirm('Deseja realmente excluir este processo?')) {
      setProcesses(processes.filter(p => p.id !== id));
    }
  };

  const getBadgeClass = (status) => {
    switch (status) {
      case 'Transcorrendo': return 'bg-info text-dark bg-opacity-25 border border-info';
      case 'Auditado': return 'bg-success text-success bg-opacity-10 border border-success';
      case 'Contestado': return 'bg-danger text-danger bg-opacity-10 border border-danger';
      default: return 'bg-secondary text-white';
    }
  };

  const getRiskBadge = (risk) => {
    switch (risk) {
      case 'Alto': return 'text-danger fw-bold';
      case 'Médio': return 'text-warning fw-bold text-dark';
      default: return 'text-success fw-bold';
    }
  };

  return (
    <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 bg-white">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1" style={{ fontSize: '1.4rem' }}>
            Gestão de Processos & Auditoria
          </h3>
          <p className="text-muted mb-0 small">
            Painel interativo em tempo real para controle de fluxos, contestações e auditorias.
          </p>
        </div>
        <div className="d-flex align-items-center gap-3">
          <span className="badge bg-light text-secondary border px-3 py-2 rounded-pill fw-semibold">
            Total: {processes.length} Processos
          </span>
          <button
            onClick={() => handleOpenModal()}
            className="btn btn-success text-white px-3 py-2 rounded-pill shadow-sm fw-semibold d-flex align-items-center gap-2"
            style={{ backgroundColor: '#198754', borderColor: '#198754', fontSize: '0.9rem' }}
          >
            <i className="bi bi-plus-circle-fill"></i> Novo Processo
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light text-secondary text-uppercase fs-7">
            <tr>
              <th className="py-3 ps-3 rounded-start">ID</th>
              <th className="py-3">Processo / Descrição</th>
              <th className="py-3">Status Atual</th>
              <th className="py-3">Auditoria</th>
              <th className="py-3">Nível de Risco</th>
              <th className="py-3 text-end rounded-end pe-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((p) => (
              <tr key={p.id}>
                <td className="ps-3 fw-bold text-secondary">{p.id}</td>
                <td className="fw-semibold text-dark">{p.title}</td>
                <td>
                  <span className={`badge px-3 py-2 rounded-pill fw-semibold ${getBadgeClass(p.status)}`}>
                    {p.status}
                  </span>
                </td>
                <td className="text-muted">{p.audit}</td>
                <td>
                  <span className={getRiskBadge(p.risk)}>{p.risk}</span>
                </td>
                <td className="text-end pe-3">
                  <button onClick={() => handleOpenModal(p)} className="btn btn-sm btn-light text-primary me-2 border">
                    <i className="bi bi-pencil-square"></i> Editar
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="btn btn-sm btn-light text-danger border">
                    <i className="bi bi-trash3"></i> Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal show fade d-block" style={{ backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(5px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header bg-dark text-white px-4 py-3">
                <h5 className="modal-title fw-bold fs-5">{currentId ? 'Editar Processo' : 'Cadastrar Processo'}</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label text-secondary small">Título</label>
                    <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                  </div>
                </div>
                <div className="modal-footer p-3">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                  <button type="submit" className="btn btn-success">Salvar</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
