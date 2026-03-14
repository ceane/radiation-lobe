import React from 'react';
import ReactDOM from 'react-dom/client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { RadiationLobe3D } from './components/3D/RadiationLobe3D';
import './index.css';

const App = () => (
  <Canvas
    camera={{ position: [12, 5, 8], fov: 50 }}
    gl={{ antialias: true }}
    shadows
  >
    <OrbitControls enablePan enableZoom enableRotate enableDamping dampingFactor={0.12} />
    <color attach="background" args={['#05020f']} />
    <ambientLight intensity={0.5} />
    <directionalLight position={[12, 12, 4]} intensity={1.4} />
    <RadiationLobe3D showGroundInterference showMultipathRays showScatteringCloud />
  </Canvas>
);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<App />);
