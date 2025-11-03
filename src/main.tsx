import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import {MinisContainer} from '@shopify/shop-minis-react'
import {configureFal} from './services/fal'
import {configureOpenAI} from './services/openai'
import {FAL_API_KEY, OPENAI_API_KEY} from './vars'

import {App} from './App.jsx'

// Configure fal.ai API key
if (FAL_API_KEY) {
  configureFal(FAL_API_KEY)
  console.log('fal.ai API configured successfully')
} else {
  console.error('FAL_API_KEY not configured. Set it in src/vars.ts')
}

// Configure OpenAI API key (optional)
if (OPENAI_API_KEY) {
  configureOpenAI(OPENAI_API_KEY)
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
