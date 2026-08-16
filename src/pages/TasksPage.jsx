import { useState } from 'react'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Checkbox,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Chip,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material'
import { useApp } from '../contexts/AppContext'

export const TasksPage = () => {
  const { state, addTask, toggleTask, updateTask, deleteTask } = useApp()
  const [openModal, setOpenModal] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [title, setTitle] = useState('')
  const [projectId, setProjectId] = useState(1)
  const [status, setStatus] = useState('A fazer')

  const handleOpenCreate = () => {
    setEditingTask(null)
    setTitle('')
    setProjectId(state.projects[0]?.id || 1)
    setStatus('A fazer')
    setOpenModal(true)
  }

  const handleOpenEdit = (task) => {
    setEditingTask(task)
    setTitle(task.title)
    setProjectId(task.projectId || 1)
    setStatus(task.status || (task.completed ? 'Concluído' : 'A fazer'))
    setOpenModal(true)
  }

  const handleSaveTask = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    if (editingTask) {
      updateTask(editingTask.id, {
        title,
        projectId,
        status,
        completed: status === 'Concluído',
      })
    } else {
      addTask({
        title,
        projectId,
        status,
      })
    }

    setOpenModal(false)
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant='h4' sx={{ fontWeight: 700 }}>
          Tarefas
        </Typography>
        <Button
          variant='contained'
          startIcon={<AddIcon />}
          onClick={handleOpenCreate}
          sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
        >
          Nova Tarefa
        </Button>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {state.tasks.map((task) => {
          const isCompleted = task.completed || task.status === 'Concluído'
          return (
            <Card key={task.id} sx={{ p: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%', py: '16px !important' }}>
                <Checkbox
                  checked={isCompleted}
                  onChange={() => toggleTask(task.id)}
                  color='primary'
                  sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
                />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography
                    variant='body1'
                    sx={{
                      fontWeight: 600,
                      textDecoration: isCompleted ? 'line-through' : 'none',
                      color: isCompleted ? 'text.secondary' : 'text.primary',
                    }}
                  >
                    {task.title}
                  </Typography>
                  <Typography variant='caption' color='text.secondary'>
                    Projeto ID: {task.projectId}
                  </Typography>
                </Box>
                <Chip
                  label={task.status || (isCompleted ? 'Concluído' : 'A fazer')}
                  size='small'
                  color={isCompleted ? 'success' : 'default'}
                  sx={{ mr: 2 }}
                />
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton
                    color='primary'
                    onClick={() => handleOpenEdit(task)}
                    size='large'
                    title='Editar Tarefa'
                    sx={{ p: 1.5 }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color='error'
                    onClick={() => deleteTask(task.id)}
                    size='large'
                    title='Excluir Tarefa'
                    sx={{ p: 1.5 }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          )
        })}
      </Box>

      {/* Modal Criar / Editar Tarefa */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth='sm' fullWidth>
        <form onSubmit={handleSaveTask}>
          <DialogTitle sx={{ fontWeight: 700 }}>
            {editingTask ? 'Editar Tarefa' : 'Nova Tarefa'}
          </DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin='normal'
              label='Título da Tarefa'
              fullWidth
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Ex: Implementar autenticação'
            />
            <TextField
              margin='normal'
              select
              label='Projeto'
              fullWidth
              value={projectId}
              onChange={(e) => setProjectId(Number(e.target.value))}
            >
              {state.projects.map((proj) => (
                <MenuItem key={proj.id} value={proj.id}>
                  {proj.title} (ID: {proj.id})
                </MenuItem>
              ))}
            </TextField>
            <TextField
              margin='normal'
              select
              label='Status'
              fullWidth
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value='A fazer'>A fazer</MenuItem>
              <MenuItem value='Concluído'>Concluído</MenuItem>
            </TextField>
          </DialogContent>
          <DialogActions sx={{ p: 2, px: 3 }}>
            <Button onClick={() => setOpenModal(false)} color='inherit'>
              Cancelar
            </Button>
            <Button type='submit' variant='contained'>
              {editingTask ? 'Salvar Alterações' : 'Criar'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  )
}
