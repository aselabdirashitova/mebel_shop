import { Suspense, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, ContactShadows, OrbitControls } from "@react-three/drei";
import type { Group } from "three";
import { FurnitureModel } from "./FurnitureModel";
import type { FurnitureKind } from "../types";

interface Viewer3DProps {
  kind: FurnitureKind;
  color: string;
  label: string;
  preview?: boolean;
}

/* Turns the model slowly; used for catalog previews */
function Spin({ children }: { children: ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.4;
  });
  return <group ref={ref}>{children}</group>;
}

export function Viewer3D({ kind, color, label, preview = false }: Viewer3DProps) {
  const [interacting, setInteracting] = useState(false);

  return (
    <div className={preview ? "thumb-canvas" : "stage"} aria-label={`3D-модель: ${label}`}>
      <Canvas
        camera={{ position: preview ? [0, 0.9, 5.2] : [0, 1.1, 6.5], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <hemisphereLight args={["#ffffff", "#b8a590", 0.6]} />
        <directionalLight position={[3, 5, 4]} intensity={0.9} />
        <directionalLight position={[-4, 2, -2]} intensity={0.25} />

        <Suspense fallback={null}>
          <Center>
            <group scale={0.95}>
              {preview ? (
                <Spin>
                  <FurnitureModel kind={kind} color={color} />
                </Spin>
              ) : (
                <FurnitureModel kind={kind} color={color} />
              )}
            </group>
          </Center>
          <ContactShadows position={[0, -0.01, 0]} opacity={0.3} scale={6} blur={2.5} />
        </Suspense>

        {!preview && (
          <OrbitControls
            enablePan={false}
            minDistance={3.5}
            maxDistance={9}
            autoRotate={!interacting}
            autoRotateSpeed={0.8}
            onStart={() => setInteracting(true)}
            onEnd={() => setInteracting(false)}
          />
        )}
      </Canvas>
    </div>
  );
}
