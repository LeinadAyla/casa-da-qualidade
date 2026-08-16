import { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const AppProvider = ({ children }) => {
  const [state, setState] = useState({
    user: { name: 'Wilson Freitas', email: 'wilson@casadaqualidade.com', avatar: '' },
    isAuthenticated: true,
    sidebarOpen: true,
    currentView: 'dashboard',
    themeMode: 'light',
    projects: [
      {
        id: 1,
        title: 'SAAS para gestão da Oficina Duarte',
        description: 'Duarte Mecânico',
        status: 'Em desenvolvimento',
        progress: 25,
        techStack: ['Node.js', 'Java', 'SQL'],
        createdAt: '15/05/2026',
      },
      {
        id: 2,
        title: 'Casa da Qualidade',
        description: 'Sistema de gestão de qualidade com React e Material UI',
        status: 'Em desenvolvimento',
        progress: 65,
        techStack: ['React', 'Vite', 'Material UI', 'JavaScript'],
        createdAt: '10/05/2025',
      }
    ],
    tasks: [
      { id: 1, title: 'Configurar rotas e navegação', completed: true, projectId: 2, status: 'Concluído' },
      { id: 2, title: 'Implementar autenticação JWT', completed: false, projectId: 2, status: 'A fazer' },
    ],
    auditLogs: [
      {
        id: 1,
        projectTitle: 'E-commerce Moda Infantil',
        clientName: 'Mimos da Ayla (Exemplo)',
        reason: 'Inadimplência / Falta de pagamento',
        description: 'Cliente não efetuou o repasse da parcela final após entrega do homologador.',
        date: '20/04/2026',
      }
    ],
    notifications: [
      { id: 1, text: 'Novo projeto adicionado com sucesso', read: false },
    ]
  })

  const toggleSidebar = () => {
    setState((prev) => ({ ...prev, sidebarOpen: !prev.sidebarOpen }))
  }

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      themeMode: prev.themeMode === 'light' ? 'dark' : 'light',
    }))
  }

  const addProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      title: projectData.title || 'Novo Projeto',
      description: projectData.description || '',
      status: projectData.status || 'Em desenvolvimento',
      progress: projectData.status === 'Concluído' ? 100 : 25,
      techStack: projectData.techStack ? projectData.techStack.split(',').map(s => s.trim()) : ['React'],
      createdAt: new Date().toLocaleDateString('pt-BR'),
    }
    setState((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
      notifications: [
        { id: Date.now(), text: `Projeto "${newProject.title}" criado com sucesso!`, read: false },
        ...prev.notifications
      ]
    }))
  }

  const deleteProject = (projectId) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== projectId),
    }))
  }

  const addAuditLog = (auditData) => {
    const newLog = {
      id: Date.now(),
      projectTitle: auditData.projectTitle,
      clientName: auditData.clientName || 'Não especificado',
      reason: auditData.reason,
      description: auditData.description,
      date: new Date().toLocaleDateString('pt-BR'),
    }
    setState((prev) => ({
      ...prev,
      auditLogs: [newLog, ...prev.auditLogs],
      notifications: [
        { id: Date.now(), text: `Relato de auditoria registrado para "${auditData.projectTitle}"`, read: false },
        ...prev.notifications
      ]
    }))
  }

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      title: taskData.title || 'Nova Tarefa',
      completed: taskData.status === 'Concluído',
      projectId: taskData.projectId || 1,
      status: taskData.status || 'A fazer',
    }
    setState((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
      notifications: [
        { id: Date.now(), text: 'Tarefa criada com sucesso!', read: false },
        ...prev.notifications
      ]
    }))
  }

  const toggleTask = (taskId) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
        if (task.id === taskId) {
          const nextCompleted = !task.completed
          return {
            ...task,
            completed: nextCompleted,
            status: nextCompleted ? 'Concluído' : 'A fazer',
          }
        }
        return task
      }),
    }))
  }

  const updateTask = (taskId, updatedData) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            ...updatedData,
            completed: updatedData.status === 'Concluído' || task.completed,
          }
        }
        return task
      }),
    }))
  }

  const deleteTask = (taskId) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((task) => task.id !== taskId),
    }))
  }

  const login = () => {
    setState((prev) => ({ ...prev, isAuthenticated: true }))
  }

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }))
  }

  return (
    <AppContext.Provider value={{ 
      state, 
      toggleSidebar, 
      toggleTheme, 
      addProject, 
      deleteProject,
      addAuditLog,
      addTask, 
      toggleTask, 
      updateTask, 
      deleteTask, 
      login, 
      logout 
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
