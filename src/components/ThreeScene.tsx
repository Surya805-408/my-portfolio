import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera, Stars, Text, Float as FloatDrei, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useScroll, useTransform } from 'motion/react';

const FloatingIcon = ({ position, color, delay }: { position: [number, number, number], color: string, delay: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { scrollYProgress } = useScroll();
  
  // Icons float away or come closer based on scroll
  const z = useTransform(scrollYProgress, [0.4, 0.7], [position[2], position[2] + 10]);
  const opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.7], [0, 1, 0]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.z = z.get();
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[0.3, 0]} />
        <MeshWobbleMaterial color={color} factor={0.4} speed={2} transparent opacity={0.8} />
      </mesh>
    </Float>
  );
};

const CentralArtifact = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { scrollYProgress } = useScroll();
  const { mouse } = useThree();
  
  const rotationY = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0, Math.PI, Math.PI * 2, Math.PI * 4]);
  const rotationX = useTransform(scrollYProgress, [0, 1], [0, Math.PI / 2]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [1.5, 2.5, 1.2, 2, 1]);
  const positionX = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0, 3, -3, 2, 0]);
  const positionY = useTransform(scrollYProgress, [0, 0.5, 1], [0, -1, 0]);
  
  const distort = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.8, 0.2]);
  const speed = useTransform(scrollYProgress, [0, 0.5, 1], [2, 5, 1]);
  const color = useTransform(scrollYProgress, [0, 0.5, 1], ["#6366f1", "#f43f5e", "#22c55e"]);

  useFrame((state) => {
    if (groupRef.current) {
      // Combine scroll rotation with subtle mouse follow
      groupRef.current.rotation.y = rotationY.get() + (mouse.x * 0.2);
      groupRef.current.rotation.x = rotationX.get() + (mouse.y * 0.2);
      groupRef.current.position.x = positionX.get();
      groupRef.current.position.y = positionY.get();
      groupRef.current.scale.setScalar(scale.get());
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Sphere ref={meshRef} args={[1, 128, 128]} scale={1}>
          <MeshDistortMaterial
            color={color.get()}
            attach="material"
            distort={distort.get()}
            speed={speed.get()}
            roughness={0.1}
            metalness={0.9}
            emissive={color.get()}
            emissiveIntensity={0.2}
          />
        </Sphere>
      </Float>
      
      {[2, 2.5, 3].map((radius, i) => (
        <group key={i} rotation={[Math.PI / (i + 1), Math.PI / (i + 2), 0]}>
          <mesh>
            <torusGeometry args={[radius, 0.005, 16, 100]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const Scene = () => {
  const iconPositions: [number, number, number][] = useMemo(() => [
    [4, 2, -5], [-4, -2, -5], [2, -4, -5], [-2, 4, -5],
    [5, -1, -8], [-5, 1, -8], [1, 5, -8], [-1, -5, -8]
  ], []);

  const colors = ["#6366f1", "#f43f5e", "#22c55e", "#eab308", "#a855f7", "#06b6d4"];

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 8, 25]} />
      
      <ambientLight intensity={0.3} />
      <spotLight position={[15, 15, 15]} angle={0.15} penumbra={1} intensity={2} />
      <pointLight position={[-15, -15, -15]} color="#6366f1" intensity={1.5} />
      
      <CentralArtifact />
      
      {iconPositions.map((pos, i) => (
        <FloatingIcon key={i} position={pos} color={colors[i % colors.length]} delay={i * 0.2} />
      ))}
      
      <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1.5} />
    </>
  );
};

export default Scene;
