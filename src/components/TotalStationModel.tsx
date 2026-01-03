import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';
import { 
  Cylinder, 
  Box, 
  Sphere,
  Text as DreiText 
} from '@react-three/drei';

interface TotalStationModelProps {
  horizontalAngle: number;
  verticalAngle: number;
  horizontalScrewRotation: number;
  verticalScrewRotation: number;
  focusLevel: number;
  viewMode: 'thirdPerson' | 'telescope';
}

export default function TotalStationModel({
  horizontalAngle,
  verticalAngle,
  horizontalScrewRotation,
  verticalScrewRotation,
  focusLevel,
  viewMode,
}: TotalStationModelProps) {
  const baseRef = useRef<Group>(null);
  const telescopeRef = useRef<Group>(null);
  const horizontalScrewRef = useRef<Mesh>(null);
  const verticalScrewRef = useRef<Mesh>(null);
  const focusRingRef = useRef<Mesh>(null);

  // Update rotations based on angles
  useFrame(() => {
    if (baseRef.current) {
      baseRef.current.rotation.y = (horizontalAngle * Math.PI) / 180;
    }
    if (telescopeRef.current) {
      telescopeRef.current.rotation.x = ((verticalAngle - 90) * Math.PI) / 180;
    }
    if (horizontalScrewRef.current) {
      horizontalScrewRef.current.rotation.z = horizontalScrewRotation * 0.1;
    }
    if (verticalScrewRef.current) {
      verticalScrewRef.current.rotation.z = verticalScrewRotation * 0.1;
    }
    if (focusRingRef.current) {
      // Focus ring position based on focus level (0-100)
      focusRingRef.current.position.z = 0.1 + (focusLevel / 100) * 0.2;
    }
  });

  return (
    <group>
      {/* TS60 Base/Tripod Head */}
      <group ref={baseRef}>
        {/* Tripod connection plate */}
        <Cylinder
          args={[0.35, 0.35, 0.08, 32]}
          position={[0, 0.04, 0]}
        >
          <meshStandardMaterial 
            color="#1a1a1a" 
            metalness={0.9} 
            roughness={0.1} 
          />
        </Cylinder>

        {/* Main body - TS60 style (more angular, modern) */}
        <Box
          args={[0.5, 0.35, 0.5]}
          position={[0, 0.25, 0]}
        >
          <meshStandardMaterial 
            color="#2a2a2a" 
            metalness={0.8} 
            roughness={0.2} 
          />
        </Box>

        {/* Control panel display area */}
        <Box
          args={[0.42, 0.18, 0.06]}
          position={[0, 0.44, 0.28]}
        >
          <meshStandardMaterial 
            color="#0a0a1a" 
            emissive="#001122"
            emissiveIntensity={0.3}
          />
        </Box>

        {/* Display screen (glowing) */}
        <Box
          args={[0.38, 0.14, 0.02]}
          position={[0, 0.44, 0.31]}
        >
          <meshStandardMaterial 
            color="#0a0a1a" 
            emissive="#00ff88"
            emissiveIntensity={0.5}
          />
        </Box>

        {/* Function key area */}
        <Box
          args={[0.42, 0.08, 0.04]}
          position={[0, 0.35, 0.28]}
        >
          <meshStandardMaterial 
            color="#1a1a2a" 
            metalness={0.6} 
            roughness={0.3} 
          />
        </Box>

        {/* Keypad buttons (6 function keys) */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Box
            key={i}
            args={[0.055, 0.06, 0.02]}
            position={[-0.175 + i * 0.07, 0.35, 0.29]}
          >
            <meshStandardMaterial 
              color="#2a2a3e" 
              metalness={0.5} 
              roughness={0.4} 
            />
          </Box>
        ))}

        {/* Horizontal tangent screw (left side) */}
        <group position={[0.28, 0.25, 0]}>
          <Cylinder
            ref={horizontalScrewRef}
            args={[0.025, 0.025, 0.12, 16]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <meshStandardMaterial 
              color="#555555" 
              metalness={0.7} 
              roughness={0.3} 
            />
          </Cylinder>
          {/* Screw knob */}
          <Cylinder
            args={[0.04, 0.04, 0.02, 16]}
            position={[0.07, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <meshStandardMaterial 
              color="#666666" 
              metalness={0.8} 
              roughness={0.2} 
            />
          </Cylinder>
        </group>

        {/* Vertical tangent screw (top) */}
        <group position={[0, 0.52, 0.15]}>
          <Cylinder
            ref={verticalScrewRef}
            args={[0.025, 0.025, 0.12, 16]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial 
              color="#555555" 
              metalness={0.7} 
              roughness={0.3} 
            />
          </Cylinder>
          {/* Screw knob */}
          <Cylinder
            args={[0.04, 0.04, 0.02, 16]}
            position={[0, 0.07, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial 
              color="#666666" 
              metalness={0.8} 
              roughness={0.2} 
            />
          </Cylinder>
        </group>

        {/* Power button */}
        <Box
          args={[0.06, 0.04, 0.02]}
          position={[-0.2, 0.25, 0.24]}
        >
          <meshStandardMaterial 
            color="#4a0000" 
            emissive="#660000"
            emissiveIntensity={0.3}
          />
        </Box>

        {/* Menu button */}
        <Box
          args={[0.06, 0.04, 0.02]}
          position={[-0.1, 0.25, 0.24]}
        >
          <meshStandardMaterial 
            color="#003a4a" 
            metalness={0.6} 
            roughness={0.3} 
          />
        </Box>

        {/* Measure button */}
        <Box
          args={[0.06, 0.04, 0.02]}
          position={[0.1, 0.25, 0.24]}
        >
          <meshStandardMaterial 
            color="#004a00" 
            metalness={0.6} 
            roughness={0.3} 
          />
        </Box>

        {/* Telescope assembly pivot point */}
        <group ref={telescopeRef} position={[0, 0.4, 0]}>
          {/* Telescope main tube - TS60 style (sleeker, more modern) */}
          <Cylinder
            args={[0.055, 0.055, 0.5, 32]}
            position={[0, 0, 0.25]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial 
              color="#3a3a3a" 
              metalness={0.95} 
              roughness={0.05} 
            />
          </Cylinder>

          {/* Telescope outer casing (protective layer) */}
          <Cylinder
            args={[0.06, 0.06, 0.48, 32]}
            position={[0, 0, 0.25]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial 
              color="#2a2a2a" 
              metalness={0.9} 
              roughness={0.1} 
              transparent
              opacity={0.3}
            />
          </Cylinder>

          {/* Objective lens (front) - larger for TS60 */}
          <Cylinder
            args={[0.07, 0.07, 0.025, 32]}
            position={[0, 0, 0.5]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial 
              color="#000000" 
              metalness={0.1} 
              roughness={0.9} 
            />
          </Cylinder>
          {/* Lens glass effect */}
          <Cylinder
            args={[0.068, 0.068, 0.01, 32]}
            position={[0, 0, 0.505]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial 
              color="#001122" 
              metalness={0.95} 
              roughness={0.05} 
              transparent
              opacity={0.7}
            />
          </Cylinder>

          {/* Eyepiece (back) */}
          <Cylinder
            args={[0.045, 0.045, 0.04, 32]}
            position={[0, 0, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial 
              color="#2a2a2a" 
              metalness={0.8} 
              roughness={0.2} 
            />
          </Cylinder>

          {/* Focus ring (adjustable) */}
          <Cylinder
            ref={focusRingRef}
            args={[0.062, 0.062, 0.06, 32]}
            position={[0, 0, 0.15]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshStandardMaterial 
              color="#4a4a4a" 
              metalness={0.7} 
              roughness={0.4} 
            />
          </Cylinder>
          {/* Focus ring grip texture */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <Box
              key={i}
              args={[0.002, 0.01, 0.06]}
              position={[
                Math.cos((i * Math.PI * 2) / 12) * 0.062,
                Math.sin((i * Math.PI * 2) / 12) * 0.062,
                0.15
              ]}
              rotation={[0, 0, (i * Math.PI * 2) / 12]}
            >
              <meshStandardMaterial 
                color="#666666" 
                metalness={0.8} 
                roughness={0.2} 
              />
            </Box>
          ))}

          {/* Telescope mounting bracket */}
          <Box
            args={[0.12, 0.08, 0.08]}
            position={[0, -0.05, 0.1]}
          >
            <meshStandardMaterial 
              color="#2a2a2a" 
              metalness={0.8} 
              roughness={0.2} 
            />
          </Box>

          {/* Crosshair reticle (visible in telescope view) */}
          {viewMode === 'telescope' && (
            <group>
              {/* Horizontal crosshair */}
              <Box
                args={[0.08, 0.001, 0.001]}
                position={[0, 0, 0.25]}
              >
                <meshStandardMaterial 
                  color="#00ff88" 
                  emissive="#00ff88"
                  emissiveIntensity={1}
                />
              </Box>
              {/* Vertical crosshair */}
              <Box
                args={[0.001, 0.08, 0.001]}
                position={[0, 0, 0.25]}
              >
                <meshStandardMaterial 
                  color="#00ff88" 
                  emissive="#00ff88"
                  emissiveIntensity={1}
                />
              </Box>
            </group>
          )}
        </group>

        {/* Tribrach leveling screws (3 around base) */}
        {[0, 1, 2].map((i) => {
          const angle = (i * Math.PI * 2) / 3;
          return (
            <group key={i} position={[Math.cos(angle) * 0.3, 0.08, Math.sin(angle) * 0.3]}>
              <Cylinder
                args={[0.02, 0.02, 0.06, 16]}
                rotation={[angle, 0, 0]}
              >
                <meshStandardMaterial 
                  color="#444444" 
                  metalness={0.6} 
                  roughness={0.3} 
                />
              </Cylinder>
            </group>
          );
        })}

        {/* Leica logo/text (optional decorative element) */}
        <Box
          args={[0.15, 0.03, 0.01]}
          position={[0, 0.38, 0.24]}
        >
          <meshStandardMaterial 
            color="#1a1a2a" 
            metalness={0.5} 
            roughness={0.4} 
          />
        </Box>
      </group>

      {/* Ground reference point (red dot) */}
      <Sphere args={[0.06, 16, 16]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#ff0000" 
          emissive="#ff0000"
          emissiveIntensity={0.5}
        />
      </Sphere>

      {/* Tripod legs (simplified representation) */}
      {[0, 1, 2].map((i) => {
        const angle = (i * Math.PI * 2) / 3;
        return (
          <Cylinder
            key={i}
            args={[0.015, 0.015, 0.3, 8]}
            position={[Math.cos(angle) * 0.4, -0.15, Math.sin(angle) * 0.4]}
            rotation={[Math.atan(0.3 / 0.4), 0, angle + Math.PI / 2]}
          >
            <meshStandardMaterial 
              color="#3a3a3a" 
              metalness={0.7} 
              roughness={0.3} 
            />
          </Cylinder>
        );
      })}
    </group>
  );
}
