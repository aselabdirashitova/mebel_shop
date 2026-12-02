import { DoubleSide } from "three";
import { RoundedBox } from "@react-three/drei";
import type { FurnitureKind } from "../types";

const LEG_WOOD = "#6d4e3c";
const BRASS = "#c9a66b";

interface ModelProps {
  color: string;
}

function TaperedLeg({
  x,
  z,
  color = LEG_WOOD,
  height = 0.14,
  top = 0.045,
  bottom = 0.03,
}: {
  x: number;
  z: number;
  color?: string;
  height?: number;
  top?: number;
  bottom?: number;
}) {
  return (
    <mesh position={[x, height / 2, z]}>
      <cylinderGeometry args={[top, bottom, height, 16]} />
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
  );
}

/* Sofa (2 seats) and armchair (1 seat) share the same structure */
function Upholstered({ color, w, d, seats }: ModelProps & { w: number; d: number; seats: number }) {
  const armW = 0.2;
  const inner = w - armW * 2;
  const cushionW = inner / seats - 0.02;
  const cushionX = Array.from({ length: seats }, (_, i) => -inner / 2 + (inner / seats) * (i + 0.5));

  return (
    <group>
      {/* base frame */}
      <RoundedBox args={[w, 0.18, d]} radius={0.05} smoothness={4} position={[0, 0.22, 0]}>
        <meshStandardMaterial color={color} roughness={0.95} />
      </RoundedBox>

      {/* seat cushions */}
      {cushionX.map((x, i) => (
        <RoundedBox key={`seat-${i}`} args={[cushionW, 0.2, d - 0.3]} radius={0.07} smoothness={4} position={[x, 0.4, 0.08]}>
          <meshStandardMaterial color={color} roughness={0.95} />
        </RoundedBox>
      ))}

      {/* back cushions */}
      {cushionX.map((x, i) => (
        <RoundedBox key={`back-${i}`} args={[cushionW, 0.55, 0.22]} radius={0.09} smoothness={4} position={[x, 0.72, -d / 2 + 0.2]}>
          <meshStandardMaterial color={color} roughness={0.95} />
        </RoundedBox>
      ))}

      {/* tufting buttons on the back cushions */}
      {cushionX.flatMap((x, i) =>
        [0.62, 0.82].map((y) => (
          <mesh key={`btn-${i}-${y}`} position={[x, y, -d / 2 + 0.32]}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshStandardMaterial color={color} roughness={0.9} />
          </mesh>
        ))
      )}

      {/* arms */}
      {[-1, 1].map((s) => (
        <RoundedBox key={`arm-${s}`} args={[armW, 0.55, d]} radius={0.09} smoothness={4} position={[s * (w / 2 - armW / 2), 0.5, 0]}>
          <meshStandardMaterial color={color} roughness={0.95} />
        </RoundedBox>
      ))}

      {/* legs */}
      {[-1, 1].flatMap((sx) =>
        [-1, 1].map((sz) => (
          <TaperedLeg key={`leg-${sx}-${sz}`} x={sx * (w / 2 - 0.12)} z={sz * (d / 2 - 0.12)} />
        ))
      )}
    </group>
  );
}

function Table({ color }: ModelProps) {
  return (
    <group>
      <RoundedBox args={[1.6, 0.05, 0.9]} radius={0.025} smoothness={4} position={[0, 0.74, 0]}>
        <meshStandardMaterial color={color} roughness={0.6} />
      </RoundedBox>
      {/* apron under the top */}
      <RoundedBox args={[1.34, 0.1, 0.62]} radius={0.02} smoothness={3} position={[0, 0.66, 0]}>
        <meshStandardMaterial color={color} roughness={0.6} />
      </RoundedBox>
      {[-1, 1].flatMap((sx) =>
        [-1, 1].map((sz) => (
          <TaperedLeg
            key={`tleg-${sx}-${sz}`}
            x={sx * 0.66}
            z={sz * 0.33}
            color={color}
            height={0.7}
            top={0.035}
            bottom={0.022}
          />
        ))
      )}
    </group>
  );
}

function Lamp({ color }: ModelProps) {
  return (
    <group>
      {/* base */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.04, 40]} />
        <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.06, 0.19, 0.1, 40]} />
        <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* pole */}
      <mesh position={[0, 0.725, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.15, 16]} />
        <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* pleated shade */}
      <mesh position={[0, 1.56, 0]}>
        <cylinderGeometry args={[0.27, 0.36, 0.42, 48, 1, true]} />
        <meshStandardMaterial color={color} roughness={0.9} side={DoubleSide} emissive={color} emissiveIntensity={0.12} />
      </mesh>
      {/* brass rings on the shade */}
      <mesh position={[0, 1.77, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.27, 0.012, 8, 64]} />
        <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.36, 0.012, 8, 64]} />
        <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* bulb glow */}
      <mesh position={[0, 1.3, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#fff6e0" emissive="#fff1d6" emissiveIntensity={1.5} />
      </mesh>
    </group>
  );
}

export function FurnitureModel({ kind, color }: ModelProps & { kind: FurnitureKind }) {
  switch (kind) {
    case "sofa":
      return <Upholstered color={color} w={2.2} d={0.95} seats={2} />;
    case "armchair":
      return <Upholstered color={color} w={1.1} d={0.9} seats={1} />;
    case "table":
      return <Table color={color} />;
    case "lamp":
      return <Lamp color={color} />;
  }
}
