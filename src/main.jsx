import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import './index.css'
import App from './App.jsx'

const theme = createTheme({
  typography: {
    fontFamily: `'Figtree', 'Inter', system-ui, -apple-system, sans-serif`,
  },
  palette: {
    background: {
      default: '#fbf6ef',
    },
    text: {
      primary: '#1f120a',
    },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
