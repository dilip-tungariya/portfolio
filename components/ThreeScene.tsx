"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const el = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, el.clientWidth / el.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    // ── Particles ────────────────────────────────────────────────────────────
    const count = 1800;
    const positions = new Float32Array(count * 3);
    const particleColors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22;
      const t = Math.random();
      // mix between violet and teal
      particleColors[i * 3]     = 0.3 + t * 0.3;
      particleColors[i * 3 + 1] = 0.3 + t * 0.5;
      particleColors[i * 3 + 2] = 1.0;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color",    new THREE.BufferAttribute(particleColors, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.75 });
    scene.add(new THREE.Points(pGeo, pMat));

    // ── Torus knot — bright & glowing ────────────────────────────────────────
    const tkGeo = new THREE.TorusKnotGeometry(1.3, 0.38, 160, 18);
    const tkMat = new THREE.MeshStandardMaterial({
      color:      new THREE.Color("#6c63ff"),
      emissive:   new THREE.Color("#4040cc"),
      emissiveIntensity: 0.6,
      metalness:  0.3,
      roughness:  0.15,
      wireframe:  true,
    });
    const torusKnot = new THREE.Mesh(tkGeo, tkMat);
    torusKnot.position.set(2.2, 0, -0.5);
    scene.add(torusKnot);

    // ── Second accent ring ────────────────────────────────────────────────────
    const ringGeo = new THREE.TorusGeometry(2.0, 0.015, 8, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: "#00d4aa", transparent: true, opacity: 0.25 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3;
    ring.position.set(2.2, 0, -0.5);
    scene.add(ring);

    // ── Lights ───────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    const light1 = new THREE.PointLight(0x6c63ff, 8, 12);
    light1.position.set(1, 2, 3);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x00d4aa, 5, 10);
    light2.position.set(-3, -1, 2);
    scene.add(light2);

    // ── Mouse parallax ───────────────────────────────────────────────────────
    let mouseX = 0, mouseY = 0;
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    // ── Resize ───────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // ── Animation ────────────────────────────────────────────────────────────
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      torusKnot.rotation.x = t * 0.35;
      torusKnot.rotation.y = t * 0.55;
      torusKnot.position.y = Math.sin(t * 0.6) * 0.25;

      ring.rotation.z = t * 0.2;

      // subtle camera drift
      camera.position.x += (mouseX * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
}
