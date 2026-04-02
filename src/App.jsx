import { Suspense } from 'react'
import Scene from './components/canvas/Scene'
import Overlay from './components/ui/Overlay'

function App() {
  return (
    <div className="relative w-full min-h-screen" style={{ background: '#0a0a0a', color: '#fafafa' }}>
      {/* 3D Canvas — fixed full-screen background */}
      <div 
        className="fixed top-0 left-0 w-full h-screen" 
        style={{ zIndex: 0, pointerEvents: 'none' }}
      >
        <Suspense fallback={
          <div style={{
            width: '100%', height: '100%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            background: '#0a0a0a', color: '#555',
            fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem'
          }}>
            Loading Suto Cafe...
          </div>
        }>
          <Scene />
        </Suspense>
      </div>

      {/* Scrollable HTML UI overlay */}
      <div className="relative w-full" style={{ zIndex: 10 }}>
        <Overlay />
      </div>
    </div>
  )
}

export default App
