import { useState, useEffect, useCallback, useRef } from 'react';
import Spline from '@splinetool/react-spline';
import type { Application } from '@splinetool/runtime';
import './IntroSequence.css';

interface IntroSequenceProps {
  onComplete: () => void;
}

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [phase, setPhase] = useState<'typing' | 'glitch' | 'model' | 'transitioning' | 'done'>('typing');
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [splineApp, setSplineApp] = useState<Application | null>(null);
  
  // Ref to hold the original scale of the grid object
  const gridScaleRef = useRef<{x: number, y: number, z: number} | null>(null);

  const fullText = "INITIALIZING CYBERPUNK_OS...\nVERIFYING BIOMETRICS...\nACCESS GRANTED.\nLOADING NEURAL INTERFACE...";


  // Typing effect
  useEffect(() => {
    if (phase !== 'typing') return;

    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      setText(fullText.slice(0, currentIndex + 1));
      currentIndex++;

      if (currentIndex === fullText.length) {
        clearInterval(typingInterval);
        setTimeout(() => {
          setPhase('glitch');

          // Wait for glitch out animation to finish before showing the model
          setTimeout(() => {
            setPhase('model');
          }, 600); 

        }, 1000); // Wait a second to let the user read before glitching out
      }
    }, 45); // Adjust typing speed here

    return () => clearInterval(typingInterval);
  }, [phase]);

  // Cursor blink
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Handle Synthetic Click
  const handleSyntheticClick = useCallback(() => {
    if (phase === 'model' && splineApp) {
      setPhase('transitioning');
      
      // Trigger the native Spline animation for the button press
      splineApp.emitEvent('mouseDown', 'Battery');

      // Pop the grid back into full scale instantly!
      // This avoids the typical WebGL shader compilation lag caused by toggling `visible=true`
      const gridObject = splineApp.findObjectByName('Cirquit');
      if (gridObject && gridScaleRef.current) {
        gridObject.scale.x = gridScaleRef.current.x;
        gridObject.scale.y = gridScaleRef.current.y;
        gridObject.scale.z = gridScaleRef.current.z;
      }
      
      // Give the Spline scene 3.5 seconds to play out the grid and the press before fading out
      setTimeout(() => {
        setPhase('done');
        onComplete();
      }, 3500);
    }
  }, [phase, onComplete, splineApp]);

  function handleLoad(app: Application) {
    setSplineApp(app);

    // Instead of hiding the grid via `visible=false` (which freezes its render loop and causes lag when unhidden),
    // we scale it down to practically zero so we don't see it, but WebGL keeps computing it perfectly in the background!
    const gridObject = app.findObjectByName('Cirquit');
    if (gridObject) {
      gridScaleRef.current = {
        x: gridObject.scale.x,
        y: gridObject.scale.y,
        z: gridObject.scale.z
      };
      gridObject.scale.x = 0.0001;
      gridObject.scale.y = 0.0001;
      gridObject.scale.z = 0.0001;
    }
  }

  if (phase === 'done') return null;

  return (
    <div className={`intro-container ${phase === 'transitioning' ? 'fade-out' : ''}`}>
      {/* Typing Phase */}
      {(phase === 'typing' || phase === 'glitch') && (
        <div className={`terminal-text ${phase === 'glitch' ? 'glitch-out-text' : ''}`}>
          {text.split('\n').map((line, i) => (
            <div key={i}>{line}</div>
          ))}
          {phase === 'typing' && <span className="cursor">{showCursor ? '█' : ' '}</span>}
        </div>
      )}

      {/* 3D Model Phase */}
      {(phase === 'model' || phase === 'transitioning') && (
        <div className={`spline-wrapper ${phase === 'model' ? 'power-on' : ''} ${phase === 'transitioning' ? 'fade-out-scene' : ''}`}>
          <div className={`spline-hint ${phase === 'model' ? 'hint-delay' : ''} pointer-events-auto flex items-center justify-center gap-2 font-space-grotesk text-2xl md:text-3xl font-bold uppercase tracking-widest`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d575ff] to-[#ff51fa] drop-shadow-[0_0_10px_rgba(255,0,234,0.6)]">
              PRESS TO
            </span>
            <span className="glitch-wrapper slow-glitch" data-text="INITIATE">
              <span className="glitch-text text-transparent bg-clip-text bg-gradient-to-r from-[#d575ff] to-[#ff51fa] drop-shadow-[0_0_10px_rgba(255,0,234,0.6)]">
                INITIATE
              </span>
            </span>
          </div>
          
          {/* We set pointer-events: none on the spline to kill native camera look-at and hover styles */}
          <div className="spline-scene-lock">
            <Spline 
              scene="/assets/scene (4).splinecode" 
              onLoad={handleLoad}
              className="spline-scene"
            />
          </div>

          {/* Synthetic invisible HTML overlay to capture interaction exactly in the middle where the button is */}
          {phase === 'model' && (
            <div 
              className="synthetic-interactive-zone"
              onClick={handleSyntheticClick}
            />
          )}
        </div>
      )}
    </div>
  );
}
