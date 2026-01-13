import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Counter from '@/routes/Counter.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Counter />
  </StrictMode>,
)
