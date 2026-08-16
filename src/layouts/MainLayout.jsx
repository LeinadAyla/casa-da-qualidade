import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Avatar,
  Divider,
  Badge,
  Menu,
  MenuItem,
  CssBaseline,
  useMediaQuery,
  useTheme,
  Tooltip,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  Folder as ProjectsIcon,
  Task as TasksIcon,
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
} from '@mui/icons-material'
import { useApp } from '../contexts/AppContext'

const drawerWidth = 260

export const MainLayout = ({ children }) => {
  const { state, toggleSidebar, toggleTheme, logout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [anchorEl, setAnchorEl] = useState(null)

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const unreadCount = state.notifications.filter((n) => !n.read).length

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Projetos', icon: <ProjectsIcon />, path: '/projects' },
    { text: 'Tarefas', icon: <TasksIcon />, path: '/tasks' },
  ]

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar>
        <Typography variant='h6' noWrap sx={{ fontWeight: 700 }}>
          Casa da Qualidade
        </Typography>
      </Toolbar>
      <Divider />
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => {
                navigate(item.path)
                if (isMobile) toggleSidebar()
              }}
              sx={{
                py: 1.5,
                mx: 1,
                my: 0.5,
                borderRadius: 2,
                '&.Mui-selected': {
                  bgcolor: 'primary.light',
                  color: 'primary.contrastText',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => {
              navigate('/settings')
              if (isMobile) toggleSidebar()
            }}
            sx={{ py: 1.5, mx: 1, my: 0.5, borderRadius: 2 }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemText primary='Configurações' />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <CssBaseline />
      <AppBar
        position='fixed'
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: state.themeMode === 'light' 
            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
            : '#1e293b',
          boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
        }}
      >
        <Toolbar>
          <IconButton
            color='inherit'
            edge='start'
            onClick={toggleSidebar}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant='h6' noWrap sx={{ flexGrow: 1 }}>
            {state.currentView === 'dashboard' && 'Dashboard'}
            {state.currentView === 'projects' && 'Projetos'}
            {state.currentView === 'tasks' && 'Tarefas'}
          </Typography>

          {/* Botão Global de Alternância Prime-Dark / Clean */}
          <Tooltip title={state.themeMode === 'light' ? 'Mudar para Modo Prime-Dark' : 'Mudar para Modo Clean'}>
            <IconButton color='inherit' onClick={toggleTheme} sx={{ mr: 1 }}>
              {state.themeMode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>

          <IconButton color='inherit'>
            <Badge badgeContent={unreadCount} color='error'>
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <IconButton
            color='inherit'
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ ml: 1 }}
          >
            <Avatar
              src={state.user?.avatar}
              sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}
            >
              {state.user?.name?.charAt(0)}
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem onClick={() => setAnchorEl(null)}>
              <ListItemIcon>
                <PersonIcon fontSize='small' />
              </ListItemIcon>
              Perfil
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon fontSize='small' />
              </ListItemIcon>
              Sair
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Drawer
        variant={isMobile ? 'temporary' : 'persistent'}
        open={state.sidebarOpen}
        onClose={toggleSidebar}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Box
        component='main'
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          ml: !isMobile && state.sidebarOpen ? drawerWidth + 'px' : 0,
          transition: 'margin 0.3s ease',
          minHeight: '100vh',
          backgroundColor: 'background.default',
          width: '100%',
        }}
      >
        {children}
      </Box>
    </Box>
  )
}
