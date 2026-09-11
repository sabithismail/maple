'use client';

import { useEffect, useRef } from 'react';

export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    let renderer, scene, camera, animId;
    let objects = [];
    let particles;
    let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0, clock = 0;

    function handleMouseMove(e) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    function handleResize() {
      const container = containerRef.current;
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    async function init() {
      const THREE = await import('three');
      const container = containerRef.current;
      if (!container) return;

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
      camera.position.z = 24;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(0x0f172a, 1.2);
      scene.add(ambientLight);

      const pointLight1 = new THREE.PointLight(0x4da6ff, 3.5, 60);
      pointLight1.position.set(12, 10, 15);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(0x38bdf8, 2.5, 50);
      pointLight2.position.set(-15, -10, 10);
      scene.add(pointLight2);

      const worldGroup = new THREE.Group();
      scene.add(worldGroup);

      const wireMaterial = new THREE.MeshStandardMaterial({
        color: 0x4da6ff,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
        roughness: 0.2,
      });

      const glowingSphereMat = new THREE.MeshPhongMaterial({
        color: 0x1e3a8a,
        emissive: 0x2563eb,
        emissiveIntensity: 0.45,
        specular: 0x60a5fa,
        shininess: 90,
        transparent: true,
        opacity: 0.8,
      });

      const accentSphereMat = new THREE.MeshPhongMaterial({
        color: 0x0284c7,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.35,
        specular: 0xe0f2fe,
        shininess: 100,
        transparent: true,
        opacity: 0.85,
      });

      for (let i = 0; i < 7; i++) {
        const size = 1.4 + Math.random() * 1.8;
        const geom = new THREE.BoxGeometry(size, size, size);
        const mesh = new THREE.Mesh(geom, wireMaterial);
        mesh.position.set(
          (Math.random() - 0.5) * 32,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 16 - 2
        );
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        mesh.userData = {
          rx: (Math.random() - 0.5) * 0.006,
          ry: (Math.random() - 0.5) * 0.008,
          offset: Math.random() * Math.PI * 2,
          baseY: mesh.position.y,
        };
        worldGroup.add(mesh);
        objects.push(mesh);
      }

      for (let i = 0; i < 6; i++) {
        const r = 0.8 + Math.random() * 1.2;
        const geom = new THREE.SphereGeometry(r, 24, 24);
        const mesh = new THREE.Mesh(geom, i % 2 === 0 ? glowingSphereMat : accentSphereMat);
        mesh.position.set(
          (Math.random() - 0.5) * 34,
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 14 - 3
        );
        mesh.userData = {
          rx: 0.002,
          ry: 0.003,
          offset: Math.random() * Math.PI * 2,
          baseY: mesh.position.y,
        };
        worldGroup.add(mesh);
        objects.push(mesh);
      }

      const particleCount = 140;
      const particleGeometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 45;
        positions[i + 1] = (Math.random() - 0.5) * 30;
        positions[i + 2] = (Math.random() - 0.5) * 20;
      }
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const particleMaterial = new THREE.PointsMaterial({
        color: 0x93c5fd,
        size: 0.22,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
      });
      particles = new THREE.Points(particleGeometry, particleMaterial);
      worldGroup.add(particles);

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('resize', handleResize);

      function animate() {
        animId = requestAnimationFrame(animate);
        clock += 0.015;

        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        worldGroup.rotation.y = targetX * 0.18 + clock * 0.02;
        worldGroup.rotation.x = -targetY * 0.12;

        objects.forEach((obj) => {
          obj.rotation.x += obj.userData.rx;
          obj.rotation.y += obj.userData.ry;
          obj.position.y = obj.userData.baseY + Math.sin(clock * 1.2 + obj.userData.offset) * 0.8;
        });

        particles.rotation.y = clock * 0.01;

        renderer.render(scene, camera);
      }
      animate();
    }

    init();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animId) cancelAnimationFrame(animId);
      if (renderer) {
        renderer.dispose();
        if (containerRef.current && renderer.domElement) {
          containerRef.current.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
