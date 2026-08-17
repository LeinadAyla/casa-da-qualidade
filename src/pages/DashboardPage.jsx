import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material'
import {
  Folder as FolderIcon,
  CheckCircle as CheckCircleIcon,
  HourglassEmpty as HourglassIcon,
  Assignment as AssignmentIcon,
  TrendingUp as TrendingUpIcon,
  Gavel as GavelIcon,
} from '@mui/icons-material'
import { useApp } from '../contexts/AppContext'

export const DashboardPage = () => {
  const { state } = useApp()

  const totalProjects = state.projects.length
  const completedProjects = state.projects.filter(p => p.status === 'Concluído').length
  const inProgressProjects = state.projects.filter(p => p.status !== 'Concluído').length

  const totalTasks = state.tasks.length
  const completedTasks = state.tasks.filter(t => t.completed || t.status === 'Concluído').length
  const pendingTasks = totalTasks - completedTasks

  const overallProgress = totalProjects > 0 
    ? Math.round(state.projects.reduce((acc, p) => acc + (p.progress || 0), 0) / totalProjects) 
    : 0

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant='h4' sx={{ fontWeight: 700, mb: 1 }}>
          Dashboard Geral
        </Typography>
        <Typography variant='body1' color='text.secondary'>
          Painel de controle executivo e conformidade técnica de {state.user.name}.
        </Typography>
      </Box>

      {/* Cards de Métricas */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderLeft: '4px solid #1976d2', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 600 }}>
                    TOTAL DE PROJETOS
                  </Typography>
                  <Typography variant='h4' sx={{ fontWeight: 700, mt: 1 }}>
                    {totalProjects}
                  </Typography>
                </Box>
                <FolderIcon color='primary' sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderLeft: '4px solid #ed6c02', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 600 }}>
                    EM PROGRESSO
                  </Typography>
                  <Typography variant='h4' sx={{ fontWeight: 700, mt: 1 }}>
                    {inProgressProjects}
                  </Typography>
                </Box>
                <HourglassIcon sx={{ fontSize: 40, color: '#ed6c02' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderLeft: '4px solid #2e7d32', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 600 }}>
                    CONCLUÍDOS
                  </Typography>
                  <Typography variant='h4' sx={{ fontWeight: 700, mt: 1 }}>
                    {completedProjects}
                  </Typography>
                </Box>
                <CheckCircleIcon color='success' sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderLeft: '4px solid #d32f2f', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 600 }}>
                    REGISTROS DE AUDITORIA
                  </Typography>
                  <Typography variant='h4' sx={{ fontWeight: 700, mt: 1 }}>
                    {state.auditLogs?.length || 0}
                  </Typography>
                </Box>
                <GavelIcon color='error' sx={{ fontSize: 40 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Grid Principal */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 2, height: '100%' }}>
            <CardContent>
              <Typography variant='h6' sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <TrendingUpIcon color='primary' /> Visão Geral dos Projetos Ativos
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant='body2' sx={{ fontWeight: 500 }}>Progresso Médio Geral</Typography>
                  <Typography variant='body2' sx={{ fontWeight: 700 }}>{overallProgress}%</Typography>
                </Box>
                <LinearProgress variant='determinate' value={overallProgress} sx={{ height: 10, borderRadius: 5 }} />
              </Box>

              <List>
                {state.projects.map((proj) => (
                  <ListItem key={proj.id} divider sx={{ px: 0, py: 1.5 }}>
                    <ListItemIcon>
                      <FolderIcon color='action' />
                    </ListItemIcon>
                    <ListItemText
                      primary={<Typography sx={{ fontWeight: 600 }}>{proj.title}</Typography>}
                      secondary={proj.description}
                    />
                    <Box sx={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Chip
                        label={proj.status}
                        size='small'
                        color={proj.status === 'Concluído' ? 'success' : 'warning'}
                      />
                      <Typography variant='body2' sx={{ fontWeight: 600, minWidth: '40px' }}>
                        {proj.progress}%
                      </Typography>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Coluna de Auditoria e Conformidade (Substitui ou complementa notificações) */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2, height: '100%', borderTop: '4px solid #d32f2f' }}>
            <CardContent>
              <Typography variant='h6' sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#d32f2f' }}>
                <GavelIcon /> Auditoria de Distratos & Desistências
              </Typography>
              <Typography variant='caption' color='text.secondary' sx={{ display: 'block', mb: 2 }}>
                Histórico imutável de inadimplências e distratos para respaldo jurídico/profissional.
              </Typography>
              <List>
                {state.auditLogs && state.auditLogs.length > 0 ? (
                  state.auditLogs.map((log) => (
                    <ListItem key={log.id} sx={{ px: 0, py: 1.5, flexDirection: 'column', alignItems: 'flex-start' }} divider>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', mb: 0.5 }}>
                        <Typography variant='subtitle2' sx={{ fontWeight: 700 }}>
                          {log.projectTitle}
                        </Typography>
                        <Typography variant='caption' color='text.secondary'>
                          {log.date}
                        </Typography>
                      </Box>
                      <Chip label={log.reason} size='small' color='error' variant='outlined' sx={{ mb: 1, fontSize: '0.7rem' }} />
                      <Typography variant='body2' color='text.secondary' sx={{ fontSize: '0.85rem' }}>
                        {log.description}
                      </Typography>
                    </ListItem>
                  ))
                ) : (
                  <Typography variant='body2' color='text.secondary' sx={{ py: 2, textAlign: 'center' }}>
                    Nenhum registro de distrato ou inadimplência.
                  </Typography>
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
