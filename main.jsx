import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContextProvider from './features/ContextProvider.jsx'
ContextProvider

createRoot(document.getElementById('root')).render(
  <ContextProvider>
    <App />
    </ContextProvider>
)
