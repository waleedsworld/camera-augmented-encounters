import React, { Component, ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, PerspectiveCamera, Line } from "@react-three/drei";
import { toast } from "sonner";
import * as THREE from "three";

// A model can fail to load for all sorts of reasons (bad URL, network hiccup,
// a GLB the browser dislikes). A plain try/catch can't catch errors thrown from
// inside a Suspense boundary, so we use a real error boundary and fall back to a
// friendly spinning cube instead of leaving the user staring at an empty scene.
interface ModelBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

class ModelErrorBoundary extends Component<ModelBoundaryProps, { hasError: boolean }> {
  constructor(props: ModelBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Model failed to load, showing fallback:", error);
    toast.error("Couldn't load that model — showing a placeholder instead.");
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

interface ARSceneProps {
  modelUrl: string;
  scale: number;
  position: { x: number; y: number; z: number };
}

function TrajectoryLine({ position }: { position: { x: number; y: number; z: number } }) {
  // Create a line from the camera to the target position
  const points = [
    new THREE.Vector3(0, 0, 0), // Origin (near camera)
    new THREE.Vector3(position.x, position.y, position.z) // Target position
  ];
  
  return (
    <Line
      points={points}
      color="red"
      lineWidth={2}
      dashed={true}
      dashSize={0.2}
      dashScale={1}
    />
  );
}

function TargetSphere({ position }: { position: { x: number; y: number; z: number } }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (ref.current) {
      // Make the sphere pulse for visibility
      ref.current.scale.x = 1 + Math.sin(Date.now() * 0.005) * 0.2;
      ref.current.scale.y = 1 + Math.sin(Date.now() * 0.005) * 0.2;
      ref.current.scale.z = 1 + Math.sin(Date.now() * 0.005) * 0.2;
    }
  });
  
  return (
    <mesh 
      position={[position.x, position.y, position.z]}
      ref={ref}
    >
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial color="red" transparent opacity={0.7} />
    </mesh>
  );
}

function Model({ url, scale, position }: { url: string; scale: number; position: { x: number; y: number; z: number } }) {
  const modelRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(url);

  // Clone the scene so the same cached model can be reused/placed more than once
  // without React Three Fiber complaining about a shared object.
  const cloned = React.useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    console.log("Model loaded successfully:", url);
    toast.success("3D model loaded successfully");
  }, [url]);

  useFrame(() => {
    if (modelRef.current) {
      // Add a gentle floating animation
      modelRef.current.position.y = position.y + Math.sin(Date.now() * 0.001) * 0.1;
      // Add a gentle rotation
      modelRef.current.rotation.y += 0.005;
    }
  });

  return (
    <primitive
      ref={modelRef}
      object={cloned}
      scale={scale}
      position={[position.x, position.y, position.z]}
      castShadow
      receiveShadow
    />
  );
}

function Box() {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += 0.01;
      ref.current.rotation.y += 0.01;
    }
  });
  
  return (
    <mesh ref={ref} position={[0, 0, -3]} scale={[1, 1, 1]} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="royalblue" transparent opacity={0.8} />
    </mesh>
  );
}

export function ARScene({ modelUrl, scale, position }: ARSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showTrajectory, setShowTrajectory] = useState(true);

  useEffect(() => {
    // Debug log for initialization
    console.log("ARScene initialized with:", { modelUrl, scale, position });
    
    // Monitor for WebGL context loss
    const handleContextLost = () => {
      console.error("WebGL context lost");
      toast.error("WebGL context lost - please refresh the page");
    };
    
    document.addEventListener("webglcontextlost", handleContextLost, false);
    
    // Show trajectory when position changes
    setShowTrajectory(true);
    const timer = setTimeout(() => {
      setShowTrajectory(false);
    }, 5000); // Hide trajectory after 5 seconds
    
    return () => {
      document.removeEventListener("webglcontextlost", handleContextLost);
      clearTimeout(timer);
      console.log("ARScene cleanup");
    };
  }, [modelUrl, scale, position]);

  return (
    <div 
      ref={containerRef}
      style={{ 
        width: "100vw", 
        height: "100vh", 
        position: "fixed", 
        top: 0, 
        left: 0,
        zIndex: 2,
        pointerEvents: "auto",
        touchAction: "none",
        background: "transparent", // Ensure the container has a transparent background
      }}
    >
      <Canvas
        shadows
        gl={{ 
          alpha: true, // Required for transparent background
          antialias: true,
          powerPreference: "default",
          depth: true,
          stencil: false,
          // Keep the rendered frame around after compositing so the photo
          // capture feature (see lib/capture.ts) can read pixels back off the
          // canvas. Without this the drawing buffer is cleared and snapshots of
          // the 3D layer come out blank.
          preserveDrawingBuffer: true,
        }}
        style={{ 
          background: 'transparent',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
        onCreated={({ gl, scene }) => {
          console.log("Canvas created successfully");
          gl.setClearColor(0x000000, 0); // Set clear color with 0 alpha (transparent)
          gl.setPixelRatio(window.devicePixelRatio);
          scene.background = null; // Ensure scene background is null for transparency
        }}
        onError={(error) => {
          console.error('Canvas error:', error);
          toast.error("Failed to initialize AR scene");
        }}
      >
        <PerspectiveCamera
          makeDefault
          position={[0, 1, 0]}
          fov={60}
          near={0.1}
          far={1000}
        />
        
        <Suspense fallback={null}>
          {/* Simplified lighting setup */}
          <ambientLight intensity={0.7} />
          <directionalLight 
            position={[5, 5, 5]} 
            intensity={0.8} 
            castShadow
          />
          
          {/* Show trajectory indicator if in placement mode */}
          {showTrajectory && (
            <>
              <TrajectoryLine position={position} />
              <TargetSphere position={position} />
            </>
          )}
          
          {modelUrl ? (
            <ModelErrorBoundary fallback={<Box />}>
              <Model url={modelUrl} scale={scale} position={position} />
            </ModelErrorBoundary>
          ) : (
            <Box />
          )}

          <OrbitControls 
            makeDefault
            enableDamping={false}
            enableZoom={true}
            enablePan={true}
            rotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
