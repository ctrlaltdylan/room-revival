import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import {MinisContainer} from '@shopify/shop-minis-react'
import {configureFal} from './services/fal'
import {configureOpenAI} from './services/openai'

import {App} from './App.jsx'

// Configure fal.ai API key
// For development: set VITE_FAL_API_KEY in .env.local
// For production: replace with your secure key management solution
const falApiKey = import.meta.env.VITE_FAL_API_KEY || ''

if (falApiKey) {
  configureFal(falApiKey)
} else {
  console.error('FAL_API_KEY not configured. Set VITE_FAL_API_KEY in your environment.')
}

// Configure OpenAI API key (optional)
const openaiApiKey = import.meta.env.VITE_OPENAI_API_KEY || ''

if (openaiApiKey) {
  configureOpenAI(openaiApiKey)
  console.log('OpenAI API configured successfully')
} else {
  console.warn('OPENAI_API_KEY not configured. OpenAI service will not be available.')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MinisContainer>
      <App />
    </MinisContainer>
  </StrictMode>
)
