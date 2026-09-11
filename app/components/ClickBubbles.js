'use client';

import { useEffect, useRef } from 'react';

export default function ClickBubbles() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    function handleClick(e) {
      const bubble = document.createElement('span');
      const size = 10 + Math.random() * 14;

      bubble.style.position = 'fixed';
      bubble.style.left = `${e.clientX - size / 2}px`;
      bubble.style.top = `${e.clientY - size / 2}px`;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.borderRadius = '50%';
      bubble.style.background = 'radial-gradient(circle, rgba(77,166,255,0.9), rgba(56,189,248,0.1))';
      bubble.style.boxShadow = '0 0 12px rgba(56,189,248,0.6)';
      bubble.style.pointerEvents = 'none';
      bubble.style.zIndex = '9999';
      bubble.style.animation = 'bubble-float 900ms ease-out forwards';

      container.appendChild(bubble);
      setTimeout(() => bubble.remove(), 900);

      for (let i = 0; i < 2; i++) {
        const mini = bubble.cloneNode();
        const offsetX = (Math.random() - 0.5) * 30;
        const miniSize = size * 0.5;
        mini.style.width = `${miniSize}px`;
        mini.style.height = `${miniSize}px`;
        mini.style.left = `${e.clientX - miniSize / 2 + offsetX}px`;
        mini.style.animationDelay = `${i * 60}ms`;
        container.appendChild(mini);
        setTimeout(() => mini.remove(), 900 + i * 60);
      }
    }

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return <div ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }} />;
}
