import { useState } from 'react'
import LoginScreen from './components/login/LoginScreen'
import Desktop from './components/desktop/Desktop'

export default function App() {
  const [booted, setBooted] = useState(false)
  return (
    <>
      {!booted && <LoginScreen onEnter={() => setBooted(true)} />}
      {booted && <Desktop />}
    </>
  )
}
