import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [started, setStarted] = useState(false)
  const [phase, setPhase] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  // Phase 0: Complete darkness
  // Phase 1: "Soy veloz" appears
  // Phase 2: Fade out first text
  // Phase 3: "Un ganador 42 autos chocados" appears
  // Phase 4: Fade out second text
  // Phase 5: The big reveal!

  const handleStart = () => {
    setStarted(true)
    
    const timings = [
      { phase: 1, delay: 1500 },   // "Soy veloz" appears
      { phase: 2, delay: 4000 },   // Fade out
      { phase: 3, delay: 5000 },   // Second text appears
      { phase: 4, delay: 8500 },   // Fade out
      { phase: 5, delay: 9500 },   // Reveal
    ]

    timings.forEach(({ phase: targetPhase, delay }) => {
      setTimeout(() => {
        setPhase(targetPhase)
        // Play music when reveal starts
        if (targetPhase === 5 && audioRef.current) {
          audioRef.current.play()
        }
      }, delay)
    })
  }

  return (
    <div className="container">
      {/* Background music */}
      <audio ref={audioRef} src="/real_gone.mp3" preload="auto" />
      
      {/* Start screen */}
      {!started && (
        <div className="start-screen" onClick={handleStart}>
          <div className="start-content">
            <div className="start-icon">🏎️</div>
            <div className="start-text">Haz click para comenzar</div>
            <div className="start-hint">🔊 Sube el volumen</div>
          </div>
        </div>
      )}

      {started && (
        <>
          {/* Dark background */}
          <div className={`darkness ${phase >= 5 ? 'fade-out' : ''}`}>
            
            {/* First text: Soy veloz */}
            <div className={`dramatic-text ${phase === 1 ? 'visible' : ''}`}>
              <span className="text-line">Soy veloz</span>
            </div>

            {/* Second text: Un ganador */}
            <div className={`dramatic-text ${phase === 3 ? 'visible' : ''}`}>
              <span className="text-line">Un ganador</span>
              <span className="text-line secondary">42 autos chocados</span>
            </div>
          </div>

          {/* The Reveal */}
          {phase >= 5 && (
            <div className="reveal">
              <div className="confetti-container">
                {[...Array(50)].map((_, i) => (
                  <div 
                    key={i} 
                    className="confetti" 
                    style={{
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                      backgroundColor: ['#3b82f6', '#60a5fa', '#f59e0b', '#ef4444', '#22c55e', '#ffffff'][Math.floor(Math.random() * 6)]
                    }}
                  />
                ))}
              </div>
              
              <div className="checkered-flag left"></div>
              <div className="checkered-flag right"></div>
              
              <div className="reveal-content">
                <div className="trophy">🏆</div>
                <h1 className="title">
                  <span className="title-line">¡BRUTUS!</span>
                </h1>
                <div className="subtitle">Tu carrera empieza ahora</div>
                
                <div className="gift-box">
                  <div className="gift-icon">🚗</div>
                  <div className="gift-number">15</div>
                  <div className="gift-text">CLASES DE MANEJO</div>
                  <div className="gift-subtext">¡Feliz Navidad! 🎄</div>
                </div>

                <div className="racing-stripes">
                  <div className="stripe"></div>
                  <div className="stripe"></div>
                  <div className="stripe"></div>
                </div>

                <div className="footer-message">
                  De tu hermano favorito con mucho amor ❤️
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App
