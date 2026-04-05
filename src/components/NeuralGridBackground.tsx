import { useEffect, useRef } from 'react';
import './NeuralGridBackground.css';

export default function NeuralGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const squareSize = 40;
    const mouse = { x: -9999, y: -9999 };

    interface GridCell {
      x: number;
      y: number;
      alpha: number;
      fading: boolean;
      lastTouched: number;
    }
    const grid: GridCell[] = [];
    let animationFrameId: number;

    function initGrid() {
      grid.length = 0;
      for (let x = 0; x < width; x += squareSize) {
        for (let y = 0; y < height; y += squareSize) {
          grid.push({
            x,
            y,
            alpha: 0,
            fading: false,
            lastTouched: 0,
          });
        }
      }
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initGrid();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const cell = grid.find(c => 
        mouse.x >= c.x && mouse.x < c.x + squareSize &&
        mouse.y >= c.y && mouse.y < c.y + squareSize
      );

      if (cell && cell.alpha === 0) {
        cell.alpha = 1;
        cell.lastTouched = Date.now();
        cell.fading = false;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    function drawGrid() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, height);
      const now = Date.now();

      for (let i = 0; i < grid.length; i++) {
        const cell = grid[i];

        // Start fading after 500ms
        if (cell.alpha > 0 && !cell.fading && now - cell.lastTouched > 500) {
          cell.fading = true;
        }

        if (cell.fading) {
          cell.alpha -= 0.02;
          if (cell.alpha <= 0) {
            cell.alpha = 0;
            cell.fading = false;
          }
        }

        if (cell.alpha > 0) {
          const centerX = cell.x + squareSize / 2;
          const centerY = cell.y + squareSize / 2;

          const gradient = ctx.createRadialGradient(
            centerX, centerY, 5,
            centerX, centerY, squareSize
          );
          
          // Outer edge blends to magenta, inner core is bright cyan
          gradient.addColorStop(0, `rgba(143, 245, 255, ${cell.alpha * 0.5})`); // #8ff5ff
          gradient.addColorStop(0.7, `rgba(255, 0, 234, ${cell.alpha * 0.1})`); // #ff00ea
          gradient.addColorStop(1, `rgba(255, 0, 234, 0)`);

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cell.x + 0.5, cell.y + 0.5, squareSize - 1, squareSize - 1);
        }
      }

      animationFrameId = requestAnimationFrame(drawGrid);
    }

    initGrid();
    drawGrid();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="neural-grid-canvas" />;
}
