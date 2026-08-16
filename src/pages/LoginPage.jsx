import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  Avatar,
} from '@mui/material'
import { useApp } from '../contexts/AppContext'

export const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useApp()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    setTimeout(() => {
      if (email && password) {
        login()
        navigate('/')
      } else {
        setError('Preencha todos os campos')
      }
      setLoading(false)
    }, 800)
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        p: 2,
      }}
    >
      <Card sx={{ maxWidth: 420, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                mx: 'auto',
                mb: 2,
                bgcolor: 'primary.main',
                color: 'white',
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              Q
            </Avatar>
            <Typography variant='h4' component='h1' gutterBottom sx={{ fontSize: { xs: '1.75rem', sm: '2.125rem' } }}>
              Casa da Qualidade
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              Faça login para continuar
            </Typography>
          </Box>

          {error && (
            <Alert severity='error' sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label='Email'
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin='normal'
              placeholder='seu@email.com'
              required
            />
            <TextField
              fullWidth
              label='Senha'
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin='normal'
              placeholder='••••••••'
              required
            />
            <Button
              type='submit'
              variant='contained'
              color='primary'
              fullWidth
              disabled={loading}
              sx={{ mt: 3, py: 1.5 }}
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <Typography
            variant='caption'
            color='text.secondary'
            sx={{
              display: 'block',
              mt: 3,
              textAlign: 'center',
            }}
          >
            Dica: use qualquer email e senha para testar
          </Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
