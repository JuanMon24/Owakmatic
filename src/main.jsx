import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import ContextProvider from './context/global.context.jsx'
import './styles/index.css'
import App from './App.jsx'
import { HomeButton } from './Components/molecules/HomeButton.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename="/toolbox/owakmatic">
    <ContextProvider>
      <StrictMode>
        <HomeButton />
        <App />
      </StrictMode>
    </ContextProvider>
  </BrowserRouter>
)
