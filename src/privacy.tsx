import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy'
import './styles/global.css'

const root = document.getElementById('root')

if (!root) {
    throw new Error('No se encontró el elemento #root.')
}

createRoot(root).render(
    <StrictMode>
        <PrivacyPolicy />
    </StrictMode>
)
