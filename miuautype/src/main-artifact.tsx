// Entrada usada só no build do Artifact (arquivo único, fontes embutidas).
import '@fontsource/nosifer/latin-400.css'
import '@fontsource/special-elite/latin-400.css'
import '@fontsource/oswald/latin-400.css'
import '@fontsource/oswald/latin-500.css'
import '@fontsource/oswald/latin-700.css'
import '@fontsource/rubik-glitch/latin-400.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
