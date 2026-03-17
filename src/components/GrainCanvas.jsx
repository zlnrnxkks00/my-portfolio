import { useEffect, useRef } from 'react';

function GrainCanvas() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

    useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { 
      alpha: false,
      willReadFrequently: true // Добавляем этот параметр
    });
    let frame = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const drawGrain = () => {
      const w = canvas.width;
      const h = canvas.height;

      // Gradient background
      const grad = ctx.createRadialGradient(w * 0.35, h * 0.3, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
      grad.addColorStop(0, 'rgba(38, 38, 38, 1)');
      grad.addColorStop(0.4, 'rgba(14, 14, 14, 1)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 1)');

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Film grain
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 52;
        data[i]     = Math.min(255, Math.max(0, data[i] + noise));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
      }
      ctx.putImageData(imageData, 0, 0);

      // Subtle vignette
      const vig = ctx.createRadialGradient(w/2, h/2, h * 0.2, w/2, h/2, Math.max(w,h) * 0.85);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.72)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      frame++;
      animationRef.current = requestAnimationFrame(drawGrain);
    };

    window.addEventListener('resize', () => {
      cancelAnimationFrame(animationRef.current);
      resize();
      drawGrain();
    });

    resize();
    drawGrain();

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} id="grain-canvas" />;
}

export default GrainCanvas;