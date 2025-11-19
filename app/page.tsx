'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let frame = 0;
    const raindrops: Array<{ x: number; y: number; speed: number; length: number; opacity: number }> = [];

    for (let i = 0; i < 200; i++) {
      raindrops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: 3 + Math.random() * 4,
        length: 10 + Math.random() * 20,
        opacity: 0.3 + Math.random() * 0.4
      });
    }

    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.fillStyle = 'rgba(20, 25, 35, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw rain
      raindrops.forEach(drop => {
        ctx.strokeStyle = `rgba(180, 200, 220, ${drop.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - 2, drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;
        drop.x -= 0.5;

        if (drop.y > canvas.height) {
          drop.y = -drop.length;
          drop.x = Math.random() * canvas.width;
        }
      });

      frame++;

      // Draw kittens
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Warm glow around mother cat
      const gradient = ctx.createRadialGradient(centerX, centerY + 40, 0, centerX, centerY + 40, 180);
      gradient.addColorStop(0, 'rgba(255, 200, 150, 0.3)');
      gradient.addColorStop(0.5, 'rgba(255, 180, 120, 0.1)');
      gradient.addColorStop(1, 'rgba(255, 160, 100, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(centerX - 180, centerY - 100, 360, 280);

      // Small kitten (shivering)
      const shiver = Math.sin(frame * 0.2) * 2;
      ctx.save();
      ctx.translate(centerX + shiver, centerY);

      // Small kitten body
      ctx.fillStyle = '#e8d4b8';
      ctx.beginPath();
      ctx.ellipse(0, 0, 25, 30, 0, 0, Math.PI * 2);
      ctx.fill();

      // Small kitten head
      ctx.beginPath();
      ctx.arc(0, -25, 18, 0, Math.PI * 2);
      ctx.fill();

      // Ears
      ctx.beginPath();
      ctx.moveTo(-12, -35);
      ctx.lineTo(-18, -45);
      ctx.lineTo(-8, -38);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(12, -35);
      ctx.lineTo(18, -45);
      ctx.lineTo(8, -38);
      ctx.fill();

      // Eyes (sad)
      ctx.fillStyle = '#2a2a2a';
      ctx.beginPath();
      ctx.arc(-6, -23, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(6, -23, 2, 0, Math.PI * 2);
      ctx.fill();

      // Wet fur effect
      ctx.strokeStyle = 'rgba(100, 120, 140, 0.4)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * 20, Math.sin(angle) * 20);
        ctx.lineTo(Math.cos(angle) * 25, Math.sin(angle) * 30);
        ctx.stroke();
      }

      ctx.restore();

      // Mother cat (protective, coming closer)
      const approachProgress = Math.min(frame / 180, 1);
      const easeProgress = approachProgress * approachProgress * (3 - 2 * approachProgress);
      const motherX = centerX - 120 + easeProgress * 40;
      const motherY = centerY + 40 - easeProgress * 15;

      ctx.save();
      ctx.translate(motherX, motherY);

      // Mother cat body (larger)
      ctx.fillStyle = '#d4b896';
      ctx.beginPath();
      ctx.ellipse(0, 0, 45, 55, 0, 0, Math.PI * 2);
      ctx.fill();

      // Mother cat head (bowed down towards kitten)
      const headBowAngle = easeProgress * 0.3;
      ctx.save();
      ctx.rotate(headBowAngle);
      ctx.beginPath();
      ctx.arc(25, -30, 32, 0, Math.PI * 2);
      ctx.fillStyle = '#d4b896';
      ctx.fill();

      // Ears
      ctx.beginPath();
      ctx.moveTo(10, -50);
      ctx.lineTo(5, -62);
      ctx.lineTo(15, -52);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(35, -52);
      ctx.lineTo(40, -64);
      ctx.lineTo(30, -50);
      ctx.fill();

      // Eye (caring expression)
      ctx.fillStyle = '#2a2a2a';
      ctx.beginPath();
      ctx.arc(32, -28, 3, 0, Math.PI * 2);
      ctx.fill();

      // Nose
      ctx.fillStyle = '#8b6f56';
      ctx.beginPath();
      ctx.moveTo(40, -22);
      ctx.lineTo(38, -18);
      ctx.lineTo(42, -18);
      ctx.fill();

      ctx.restore();

      // Protective paw reaching toward kitten
      if (easeProgress > 0.6) {
        ctx.fillStyle = '#d4b896';
        ctx.beginPath();
        ctx.ellipse(30, -10, 12, 8, -0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Connection line (touching heads)
      if (easeProgress > 0.85) {
        ctx.strokeStyle = 'rgba(255, 200, 150, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - 25);
        ctx.quadraticCurveTo(centerX - 30, centerY - 35, motherX + 30, motherY - 25);
        ctx.stroke();
      }

      // Text overlay
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.font = 'italic 24px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
      ctx.shadowBlur = 10;

      if (frame < 120) {
        ctx.globalAlpha = Math.min(frame / 60, 1);
        ctx.fillText('A small kitten, alone in the rain...', centerX, 80);
      } else if (frame < 240) {
        ctx.globalAlpha = Math.min((frame - 120) / 60, 1);
        ctx.fillText('Shivering, cold, and scared...', centerX, 80);
      } else if (frame < 360) {
        ctx.globalAlpha = Math.min((frame - 240) / 60, 1);
        ctx.fillText("Then mother's love arrives...", centerX, 80);
      } else {
        ctx.globalAlpha = Math.min((frame - 360) / 60, 1) * 0.9;
        ctx.fillText('Warmth, protection, and safety at last', centerX, 80);
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationRef.current = requestAnimationFrame(animate);
    };

    if (isPlaying) {
      animate();
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #1a1f2e 0%, #2d3748 100%)',
      position: 'relative'
    }}>
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%'
        }}
      />

      {!isPlaying && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(5px)'
        }}>
          <h1 style={{
            color: 'white',
            fontSize: '48px',
            marginBottom: '20px',
            textAlign: 'center',
            fontFamily: 'Georgia, serif',
            fontStyle: 'italic',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            Kitten in the Rain
          </h1>
          <p style={{
            color: '#d4b896',
            fontSize: '20px',
            marginBottom: '40px',
            textAlign: 'center',
            maxWidth: '600px',
            lineHeight: '1.6',
            padding: '0 20px'
          }}>
            A cinematic story of love, protection, and the unbreakable bond between mother and child
          </p>
          <button
            onClick={() => setIsPlaying(true)}
            style={{
              padding: '20px 50px',
              fontSize: '24px',
              background: 'linear-gradient(135deg, #ff9a56 0%, #ff6b6b 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              boxShadow: '0 10px 30px rgba(255, 107, 107, 0.3)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 107, 107, 0.5)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.3)';
            }}
          >
            ▶ Play Story
          </button>
        </div>
      )}

      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: '14px',
        fontStyle: 'italic'
      }}>
        {isPlaying && '🎬 Cinematic Experience'}
      </div>
    </div>
  );
}
