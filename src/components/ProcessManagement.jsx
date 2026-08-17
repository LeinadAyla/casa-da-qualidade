import React, { useState } from 'react';

export default function ProcessManagement() {
  const [processes, setProcesses] = useState([
    { id: 1, code: 'PRC-2026/01', project: 'Casa da Qualidade (QFD)', type: 'Contestação', status: 'Em Análise', date: '2026-08-10', responsible: 'Wilson Freitas' },
    { id: 2, code: 'PRC-2026/02', project: 'Aviation Intelligence v5.7', type: 'Revogação', status: 'Deferido', date: '2026-08-12', responsible: 'Arlane Aguiar' },
    { id: 3, code: 'PRC-2026/03', project: 'SecretVault & Bash', type: 'Desistência', status: 'Arquivado', date: '2026-08-14', responsible: 'Equipe DevOps' }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [currentProcess, setCurrentProcess] = useState({ id: null, code: '', project: '', type: 'Contestação', status: 'Em Análise', date: '', responsible: '' });
  const [isEditing, setIsEditing] = useState(false);

  const handleOpenNew = () => {
    setCurrentProcess({ id: Date.now(), code: `PRC-2026/0${processes.length + 1}`, project: '', type: 'Contestação', status: 'Em Análise', date: new Date().toISOString().split('T')[0], responsible: '' });
    setIsEditing(false);
    setShowModal(true);
  };

  const handleOpenEdit = (proc) => {
    setCurrentProcess(proc);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (isEditing) {
      setProcesses(processes.map(p => p.id === currentProcess.id ? currentProcess : p));
    } else {
      setProcesses([currentProcess, ...processes]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este processo do registro?')) {
      setProcesses(processes.filter(p => p.id !== id));
    }
  };

  const getBadgeType = (type) => {
    switch(type) {
      case 'Contestação': return 'bg-warning text-dark';
      case 'Revogação': return 'bg-danger text-white';
      case 'Desistência': return 'bg-secondary text-white';
      default: return 'bg-info text-dark';
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-4 bg-white p-4 rounded-4 shadow-sm">
        <div>
          <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-1 rounded-pill mb-1 fw-semibold">
            <i className="bi bi-journal-text me-1"></i> Controle Jurídico & Administrativo
          </span>
          <h3 className="fw-bold text-dark mb-0">Mapeamento de Processos e Ocorrências</h3>
        </div>
        <button onClick={handleOpenNew} className="btn btn-success px-4 py-2 rounded-3 shadow-sm d-flex align-items-center gap-2 fw-semibold">
          <i className="bi bi-plus-lg"></i> Novo Processo
        </button>
      </div>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-dark text-uppercase fs-7">
              <tr>
                <th className="py-3 ps-4">Código</th>
                <th className="py-3">Projeto / Base</th>
                <th className="py-3">Natureza / Ocorrência</th>
                <th className="py-3">Status</th>
                <th className="py-3">Data</th>
                <th className="py-3">Responsável</th>
                <th className="py-3 text-end pe-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              {processes.map((proc) => (
                <tr key={proc.id}>
                  <td className="ps-4 fw-bold text-success">{proc.code}</td>
                  <td><span className="fw-semibold text-dark">{proc.project}</span></td>
                  <td><span className={`badge ${getBadgeType(proc.type)} px-2 py-1`}>{proc.type}</span></td>
                  <td><span className="badge bg-light text-secondary border">{proc.status}</span></td>
                  <td className="text-muted small">{proc.date}</td>
                  <td>{proc.responsible}</td>
                  <td className="text-end pe-4">
                    <button onClick={() => handleOpenEdit(proc)} className="btn btn-sm btn-light text-primary me-2 border" title="Editar">
                      <i className="bi bi-pencil-fill"></i>
                    </button>
                    <button onClick={() => handleDelete(proc.id)} className="btn btn-sm btn-light text-danger border" title="Excluir">
                      <i className="bi bi-trash-fill"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {processes.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">Nenhum processo cadastrado no momento.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header bg-dark text-white rounded-top-4">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-file-earmark-plus me-2 text-success"></i> 
                  {isEditing ? 'Editar Processo' : 'Cadastrar Novo Processo'}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label fw-semibold small text-muted">Nome do Projeto / Base</label>
                    <input 
                      type="text" 
                      className="form-control rounded-3" 
                      required
                      value={currentProcess.project} 
                      onChange={(e) => setCurrentProcess({...currentProcess, project: e.target.value})}
                      placeholder="Ex: Casa da Qualidade (QFD)"
                    />
                  </div>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small text-muted">Natureza da Ocorrência</label>
                      <select 
                        className="form-select rounded-3"
                        value={currentProcess.type}
                        onChange={(e) => setCurrentProcess({...currentProcess, type: e.target.value})}
                      >
                        <option value="Contestação">Contestação</option>
                        <option value="Revogação">Revogação</option>
                        <option value="Desistência">Desistência</option>
                        <option value="Abandono">Abandono</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small text-muted">Status</label>
                      <select 
                        className="form-select rounded-3"
                        value={currentProcess.status}
                        onChange={(e) => setCurrentProcess({...currentProcess, status: e.target.value})}
                      >
                        <option value="Em Análise">Em Análise</option>
                        <option value="Deferido">Deferido</option>
                        <option value="Indeferido">Indeferido</option>
                        <option value="Arquivado">Arquivado</option>
                      </select>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small text-muted">Data</label>
                      <input 
                        type="date" 
                        className="form-control rounded-3" 
                        required
                        value={currentProcess.date} 
                        onChange={(e) => setCurrentProcess({...currentProcess, date: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small text-muted">Responsável Técnico</label>
                      <input 
                        type="text" 
                        className="form-control rounded-3" 
                        required
                        value={currentProcess.responsible} 
                        onChange={(e) => setCurrentProcess({...currentProcess, responsible: e.target.value})}
                        placeholder="Ex: Wilson Freitas"
                      />
                    </div>
                  </div>
                </div>
                <div className="modal-footer bg-light rounded-bottom-4">
                  <button type="button" className="btn btn-outline-secondary px-4 rounded-3" onClick={() => setShowModal(false)}>Cancelar</button>
                  <button type="submit" className="btn btn-success px-4 rounded-3 fw-semibold">Salvar Processo</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
