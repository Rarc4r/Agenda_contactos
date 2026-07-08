import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { AgendaContactos } from './components/AgendaContactos'
import "./components/style.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AgendaContactos></AgendaContactos>
  </StrictMode>,
)
