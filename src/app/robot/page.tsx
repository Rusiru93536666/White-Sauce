// app/robot/page.tsx
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export default function RobotEyePage() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 3);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement);

    // Lights
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 5, 5);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    // Load robotic_eye model
    const loader = new GLTFLoader();
    let roboticEye: THREE.Group | null = null;

    loader.load(
      "/models/robotic_eye.glb",
      (gltf) => {
        roboticEye = gltf.scene;
        roboticEye.scale.set(8, 8, 8);
        roboticEye.position.set(0, 0, 0);
        scene.add(roboticEye);
      },
      undefined,
      (err) => console.error("Error loading GLTF:", err)
    );

    // Track cursor for rotation
    const cursor = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      cursor.x = (e.clientX / w - 0.5) * 2; // -1 to 1
      cursor.y = (e.clientY / h - 0.5) * 2; // -1 to 1
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    const clock = new THREE.Clock();
    let frameId: number;

    const animate = () => {
      if (roboticEye) {
        // Rotate model slightly toward cursor
        roboticEye.rotation.y = cursor.x * 0.5;
        roboticEye.rotation.x = cursor.y * 0.5;
      }
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      scene.clear();
    };
  }, []);

  return (
    <section className="w-full h-screen flex items-center justify-center bg-slate-900">
      <div ref={mountRef} className="w-full h-full" />
    </section>
  );
}
