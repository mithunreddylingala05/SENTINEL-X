import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
export function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mountRef.current) return;
    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02030a, 0.0015);
    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;
    camera.position.y = 10;
    camera.lookAt(0, 0, 0);
    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);
    // Create Particle Globe
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 5000;
    const posArray = new Float32Array(particlesCount * 3);
    const colorsArray = new Float32Array(particlesCount * 3);
    const color1 = new THREE.Color(0x22d3ee); // Cyan
    const color2 = new THREE.Color(0x0e7490); // Darker cyan
    const color3 = new THREE.Color(0xff003c); // Alert red (sparse)
    for (let i = 0; i < particlesCount * 3; i += 3) {
      // Spherical distribution
      const r = 20 + Math.random() * 2;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      posArray[i] = x;
      posArray[i + 1] = y;
      posArray[i + 2] = z;
      // Colors
      const rand = Math.random();
      let mixedColor = color1;
      if (rand > 0.6) mixedColor = color2;
      if (rand > 0.98) mixedColor = color3; // 2% red alerts
      colorsArray[i] = mixedColor.r;
      colorsArray[i + 1] = mixedColor.g;
      colorsArray[i + 2] = mixedColor.b;
    }
    particlesGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(posArray, 3)
    );
    particlesGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(colorsArray, 3)
    );
    // Custom shader material for glowing dots
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });
    const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleMesh);
    // Add connecting lines (Network effect)
    const linesMaterial = new THREE.LineBasicMaterial({
      color: 0x155e75,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending
    });
    // Create a smaller inner sphere for the core
    const coreGeometry = new THREE.IcosahedronGeometry(15, 2);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x05070d,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(coreMesh);
    // Grid helper for the floor
    const gridHelper = new THREE.GridHelper(100, 50, 0x0e7490, 0x0e7490);
    gridHelper.position.y = -20;
    gridHelper.material.opacity = 0.2;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);
    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;
    const onDocumentMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX - windowHalfX;
      mouseY = event.clientY - windowHalfY;
    };
    document.addEventListener('mousemove', onDocumentMouseMove);
    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      targetX = mouseX * 0.001;
      targetY = mouseY * 0.001;
      // Smooth rotation based on mouse
      particleMesh.rotation.y += 0.002;
      particleMesh.rotation.x += 0.05 * (targetY - particleMesh.rotation.x);
      particleMesh.rotation.y += 0.05 * (targetX - particleMesh.rotation.y);
      coreMesh.rotation.y -= 0.001;
      coreMesh.rotation.x += 0.001;
      // Pulse effect on particles
      const positions = particleMesh.geometry.attributes.position.
      array as Float32Array;
      for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3;
        // Subtle wave effect
        positions[i3 + 1] += Math.sin(elapsedTime * 2 + positions[i3]) * 0.01;
      }
      particleMesh.geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();
    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      renderer.dispose();
    };
  }, []);
  return (
    <div
      ref={mountRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-60" />);


}