import { useState } from 'react'
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Chip,
  LinearProgress,
  IconButton,
  Tooltip,
} from '@mui/material'
import {
  Add as AddIcon,
  Gavel as GavelIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material'
import { useApp } from '../contexts/AppContext'

export const ProjectsPage = () => {
  const { state, addProject, deleteProject, addAuditLog } = useApp()
  const [openModal, setOpenModal] = useState(false)
  const [openAuditModal, setOpenAuditModal] = useState(false)
  
  // States Novo Projeto
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('Em desenvolvimento')
  const [techStack, setTechStack] = useState('')

  // States Auditoria / Distrato
  const [selectedProject, setSelectedProject] = useState(null)
  const [reason, setReason] = useState('Inadimplência / Falta de pagamento')
  const [auditDescription, setAuditDescription] = useState('')

  const handleCreateProject = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    addProject({
      title,
      description,
      status,
      techStack,
    })

    setTitle('')
    setDescription('')
    setStatus('Em desenvolvimento')
    setTechStack('')
    setOpenModal(false)
  }

  const handleOpenAudit = (project) => {
    setSelectedProject(project)
    setReason('Inadimplência / Falta de pagamento')
    setAuditDescription('')
    setOpenAuditModal(true)
  }

  const handleSaveAudit = (e) => {
    e.preventDefault()
    if (!selectedProject || !auditDescription.trim()) return

    addAuditLog({
      projectTitle: selectedProject.title,
      clientName: selectedProject.description || 'Cliente',
      reason,
      description: auditDescription,
    })

    // Opcional: remover o projeto da lista ativa após registrar o distrato
    deleteProject(selectedProject.id)

    setOpenAuditModal(false)
    setSelectedProject(null)
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant='h4' sx={{ fontWeight: 700 }}>
          Projetos & Gestão de Contratos
        </Typography>
        <Button
          variant='contained'
          startIcon={<AddIcon />}
          onClick={() => setOpenModal(true)}
          sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
        >
          Novo Projeto
        </Button>
      </Box>

      <Grid container spacing={3}>
        {state.projects.map((project) => (
          <Grid item xs={12} md={4} key={project.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', p: 1, position: 'relative' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant='h6' sx={{ fontWeight: 600 }}>
                    {project.title}
                  </Typography>
                  <Chip
                    label={project.status}
                    size='small'
                    color={project.status === 'Concluído' ? 'success' : 'warning'}
                  />
                </Box>
                <Typography variant='body2' color='text.secondary' sx={{ mb: 2 }}>
                  {project.description}
                </Typography>
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant='caption'>Progresso</Typography>
                    <Typography variant='caption'>{project.progress}%</Typography>
                  </Box>
                  <LinearProgress variant='determinate' value={project.progress} sx={{ borderRadius: 2, height: 8 }} />
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 2, mb: 2 }}>
                  {project.techStack?.map((tech, idx) => (
                    <Chip key={idx} label={tech} size='small' variant='outlined' />
                  ))}
                </Box>
              </CardContent>

              {/* Botões de Ação de Auditoria e Exclusão */}
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, px: 2, pb: 2, borderTop: '1px solid rgba(0,0,0,0.06)', pt: 1.5 }}>
                <Tooltip title='Registrar Distrato / Inadimplência para Auditoria'>
                  <Button
                    size='small'
                    color='warning'
                    variant='outlined'
                    startIcon={<GavelIcon />}
                    onClick={() => handleOpenAudit(project)}
                    sx={{ textTransform: 'none', fontSize: '0.75rem' }}
                  >
                    Registrar Distrato
                  </Button>
                </Tooltip>
                <Tooltip title='Excluir Projeto'>
                  <IconButton color='error' size='small' onClick={() => deleteProject(project.id)}>
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Modal Novo Projeto */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth='sm' fullWidth>
        <form onSubmit={handleCreateProject}>
          <DialogTitle sx={{ fontWeight: 700 }}>Novo Projeto</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin='normal'
              label='Título'
              fullWidth
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Ex: Sistema de Gestão'
            />
            <TextField
              margin='normal'
              label='Cliente / Descrição'
              fullWidth
              multiline
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='Nome do cliente ou detalhes...'
            />
            <TextField
              margin='normal'
              select
              label='Status'
              fullWidth
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value='Em desenvolvimento'>Em desenvolvimento</MenuItem>
              <MenuItem value='Concluído'>Concluído</MenuItem>
            </TextField>
            <TextField
              margin='normal'
              label='Tecnologias (separadas por vírgula)'
              fullWidth
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              placeholder='React, Node.js, Java'
            />
          </DialogContent>
          <DialogActions sx={{ p: 2, px: 3 }}>
            <Button onClick={() => setOpenModal(false)} color='inherit'>
              Cancelar
            </Button>
            <Button type='submit' variant='contained'>
              Criar
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Modal de Auditoria / Relato de Desistência ou Calote */}
      <Dialog open={openAuditModal} onClose={() => setOpenAuditModal(false)} maxWidth='sm' fullWidth>
        <form onSubmit={handleSaveAudit}>
          <DialogTitle sx={{ fontWeight: 700, color: '#d32f2f' }}>
            Auditoria: Registro de Distrato / Desistência
          </DialogTitle>
          <DialogContent>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 2, mt: 1 }}>
              Projeto afetado: <strong>{selectedProject?.title}</strong> ({selectedProject?.description})
            </Typography>
            <TextField
              margin='normal'
              select
              label='Motivo Principal'
              fullWidth
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            >
              <MenuItem value='Inadimplência / Falta de pagamento'>Inadimplência / Falta de pagamento</MenuItem>
              <MenuItem value='Desistência por parte do cliente'>Desistência por parte do cliente</MenuItem>
              <MenuItem value='Migração para outro profissional/empresa'>Migração para outro profissional/empresa</MenuItem>
              <MenuItem value='Incompatibilidade de escopo ou prazos'>Incompatibilidade de escopo ou prazos</MenuItem>
              <MenuItem value='Outros motivos contratuais'>Outros motivos contratuais</MenuItem>
            </TextField>
            <TextField
              margin='normal'
              label='Relato Detalhado para Auditoria'
              fullWidth
              required
              multiline
              rows={4}
              value={auditDescription}
              onChange={(e) => setAuditDescription(e.target.value)}
              placeholder='Descreva o histórico do ocorrido, datas de cobrança sem retorno, escopo entregue até o momento do distrato, etc.'
            />
          </DialogContent>
          <DialogActions sx={{ p: 2, px: 3 }}>
            <Button onClick={() => setOpenAuditModal(false)} color='inherit'>
              Cancelar
            </Button>
            <Button type='submit' variant='contained' color='error'>
              Salvar Relato de Auditoria
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  )
}
