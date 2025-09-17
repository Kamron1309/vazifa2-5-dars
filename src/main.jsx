import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Head />
    <Todo />
    <Todo1 />
    <Todo2 />
    <footer />
  </StrictMode>,
)
