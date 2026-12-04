'use client';

import { Fragment, type RefObject, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { ThemePreset } from '@/lib/types';

interface SceneProps {
  theme: ThemePreset;
  animate: boolean;
  pointerOffset: RefObject<{ x: number; y: number }>;
}

const CYBER_GRID_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 0.7 + uTime * 0.55 + uPointer.x) * 0.22
               + cos(pos.y * 0.9 - uTime * 0.45 + uPointer.y) * 0.22;
    pos.z += wave;
    vWave = wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CYBER_GRID_FRAGMENT = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vec3 col = mix(uColorA, uColorB, clamp(vUv.x * 0.7 + vWave * 0.5 + 0.15, 0.0, 1.0));
    float fade = smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x)
               * smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
    gl_FragColor = vec4(col, fade * 0.2);
  }
`;

const GLOBE_RADIUS = 1.32;
const NODE_COUNT = 22;

interface SurfaceNode {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  phase: number;
  highlight: boolean;
}

interface ArcRoute {
  curve: THREE.QuadraticBezierCurve3;
  line: THREE.Line;
  speed: number;
  offset: number;
  colorKind: 'primary' | 'secondary' | 'tertiary';
}

function createSurfaceNodes(): SurfaceNode[] {
  const nodes: SurfaceNode[] = [];
  const up = new THREE.Vector3(0, 0, 1);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < NODE_COUNT; i += 1) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    const normal = new THREE.Vector3(
      Math.cos(theta) * radiusAtY,
      y,
      Math.sin(theta) * radiusAtY
    ).normalize();

    const pos = normal.clone().multiplyScalar(GLOBE_RADIUS + 0.025);
    const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);

    nodes.push({
      pos,
      quat,
      phase: (i * 0.43) % 1,
      highlight: i % 3 === 0,
    });
  }
  return nodes;
}

const ARC_PAIRS: [number, number, number, 'primary' | 'secondary' | 'tertiary'][] = [
  [1, 14, 0.56, 'primary'],
  [3, 18, 0.62, 'tertiary'],
  [5, 11, 0.48, 'secondary'],
  [7, 20, 0.64, 'primary'],
  [2, 16, 0.54, 'tertiary'],
  [9, 19, 0.58, 'secondary'],
  [4, 15, 0.52, 'primary'],
];

function CyberFloorMesh({ theme, animate, pointerOffset }: SceneProps) {
  const shaderRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color(theme.threePrimaryHex) },
      uColorB: { value: new THREE.Color(theme.threeSecondaryHex) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (!shaderRef.current) return;
    const { uColorA, uColorB } = shaderRef.current.uniforms;
    uColorA?.value.set(theme.threePrimaryHex);
    uColorB?.value.set(theme.threeSecondaryHex);
  }, [theme]);

  useFrame((_, rawDelta) => {
    if (!shaderRef.current || !animate) return;
    const delta = Math.min(rawDelta, 0.05);
    const { uTime, uPointer } = shaderRef.current.uniforms;
    if (uTime) {
      uTime.value += delta;
    }
    uPointer?.value.lerp(
      new THREE.Vector2(pointerOffset.current.x, pointerOffset.current.y),
      0.06
    );
  });

  return (
    <mesh position={[0, -0.45, -3.1]} rotation={[-0.48, 0.08, 0]}>
      <planeGeometry args={[15, 8.5, 40, 22]} />
      <shaderMaterial
        ref={shaderRef}
        vertexShader={CYBER_GRID_VERTEX}
        fragmentShader={CYBER_GRID_FRAGMENT}
        uniforms={uniforms}
        wireframe
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function CyberThreatGlobe({ theme, animate, pointerOffset }: SceneProps) {
  const tiltRigRef = useRef<THREE.Group>(null);
  const globeSpinRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pingRingRefs = useRef<(THREE.Mesh | null)[]>([]);
  const clockAccum = useRef(0);
  const scratchPoint = useMemo(() => new THREE.Vector3(), []);

  const nodes = useMemo(() => createSurfaceNodes(), []);

  const routes = useMemo<ArcRoute[]>(() => {
    return ARC_PAIRS.map(([startIdx, endIdx, lift, colorKind], idx) => {
      const startNode = nodes[startIdx];
      const endNode = nodes[endIdx];
      if (!startNode || !endNode) {
        throw new Error(`Invalid arc index pair: ${startIdx}, ${endIdx}`);
      }
      const start = startNode.pos;
      const end = endNode.pos;
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + lift);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(44);
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color:
          colorKind === 'secondary'
            ? theme.threeSecondaryHex
            : colorKind === 'tertiary'
              ? theme.threeTertiaryHex
              : theme.threePrimaryHex,
        transparent: true,
        opacity: 0.48,
      });
      const line = new THREE.Line(geom, mat);
      return {
        curve,
        line,
        speed: 0.24 + (idx % 3) * 0.08,
        offset: (idx * 0.19) % 1,
        colorKind,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes]);

  // Segmented dashed orbital telemetry ring
  const dashedOrbit = useMemo(() => {
    const segCount = 64;
    const pts: THREE.Vector3[] = [];
    const r = 1.92;
    for (let i = 0; i < segCount; i += 2) {
      const a1 = (i / segCount) * Math.PI * 2;
      const a2 = ((i + 1) / segCount) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a1) * r, 0, Math.sin(a1) * r));
      pts.push(new THREE.Vector3(Math.cos(a2) * r, 0, Math.sin(a2) * r));
    }
    const geom = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: theme.threeTertiaryHex,
      transparent: true,
      opacity: 0.55,
    });
    return new THREE.LineSegments(geom, mat);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    routes.forEach((route) => {
      const mat = route.line.material as THREE.LineBasicMaterial;
      const hex =
        route.colorKind === 'secondary'
          ? theme.threeSecondaryHex
          : route.colorKind === 'tertiary'
            ? theme.threeTertiaryHex
            : theme.threePrimaryHex;
      mat.color.set(hex);
    });
    (dashedOrbit.material as THREE.LineBasicMaterial).color.set(
      theme.threeTertiaryHex
    );
  }, [theme, routes, dashedOrbit]);

  useEffect(() => {
    return () => {
      routes.forEach((route) => {
        route.line.geometry.dispose();
        (route.line.material as THREE.Material).dispose();
      });
      dashedOrbit.geometry.dispose();
      (dashedOrbit.material as THREE.Material).dispose();
    };
  }, [routes, dashedOrbit]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);

    if (tiltRigRef.current) {
      const targetRotY = pointerOffset.current.x * 0.42;
      const targetRotX = -pointerOffset.current.y * 0.28 + 0.14;
      tiltRigRef.current.rotation.y = THREE.MathUtils.lerp(
        tiltRigRef.current.rotation.y,
        targetRotY,
        0.05
      );
      tiltRigRef.current.rotation.x = THREE.MathUtils.lerp(
        tiltRigRef.current.rotation.x,
        targetRotX,
        0.05
      );
    }

    if (!animate) return;
    clockAccum.current += delta;

    if (globeSpinRef.current) {
      globeSpinRef.current.rotation.y += delta * 0.18;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.16;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y += delta * 0.22;
    }

    // Animate traveling network packets along arcs
    routes.forEach((route, idx) => {
      const mesh = packetRefs.current[idx];
      if (!mesh) return;
      const t = (clockAccum.current * route.speed + route.offset) % 1;
      route.curve.getPointAt(t, scratchPoint);
      mesh.position.copy(scratchPoint);
    });

    // Animate surface node radar pings
    nodes.forEach((node, idx) => {
      if (!node.highlight) return;
      const ring = pingRingRefs.current[idx];
      if (!ring) return;
      const progress = (clockAccum.current * 0.55 + node.phase) % 1;
      const scale = 0.6 + progress * 1.9;
      ring.scale.set(scale, scale, 1);
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - progress) * 0.72;
    });
  });

  return (
    <group ref={tiltRigRef} position={[0, 0.2, -0.3]}>
      {/* Main Spinning Geodesic Threat Globe */}
      <group ref={globeSpinRef}>
        {/* Dark core sphere for sharp front/back hemisphere occlusion */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS - 0.03, 32, 32]} />
          <meshStandardMaterial
            color="#070b14"
            emissive={theme.threeSecondaryHex}
            emissiveIntensity={0.08}
            roughness={0.45}
            metalness={0.75}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Primary geodesic network wireframe lattice */}
        <mesh>
          <icosahedronGeometry args={[GLOBE_RADIUS, 2]} />
          <meshBasicMaterial
            color={theme.threePrimaryHex}
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Outer faint defensive boundary shell */}
        <mesh>
          <icosahedronGeometry args={[GLOBE_RADIUS + 0.14, 1]} />
          <meshBasicMaterial
            color={theme.threeSecondaryHex}
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        {/* Surface Network Nodes + Pulsing Threat/SOC Pings */}
        {nodes.map((node, idx) => (
          <group key={idx} position={node.pos} quaternion={node.quat}>
            <mesh>
              <sphereGeometry args={[node.highlight ? 0.034 : 0.022, 10, 10]} />
              <meshBasicMaterial
                color={
                  node.highlight
                    ? theme.threeTertiaryHex
                    : theme.threePrimaryHex
                }
              />
            </mesh>
            {node.highlight && (
              <mesh
                ref={(el) => {
                  pingRingRefs.current[idx] = el;
                }}
              >
                <ringGeometry args={[0.045, 0.068, 24]} />
                <meshBasicMaterial
                  color={theme.threeTertiaryHex}
                  side={THREE.DoubleSide}
                  transparent
                  opacity={0.65}
                  depthWrite={false}
                />
              </mesh>
            )}
          </group>
        ))}

        {/* Curved Telemetry Arcs + Moving Packet Beacons */}
        {routes.map((route, idx) => {
          const packetColor =
            route.colorKind === 'secondary'
              ? theme.threeSecondaryHex
              : route.colorKind === 'tertiary'
                ? theme.threeTertiaryHex
                : theme.threePrimaryHex;

          return (
            <Fragment key={idx}>
              <primitive object={route.line} />
              <mesh
                ref={(el) => {
                  packetRefs.current[idx] = el;
                }}
              >
                <sphereGeometry args={[0.038, 12, 12]} />
                <meshBasicMaterial color={packetColor} />
              </mesh>
            </Fragment>
          );
        })}
      </group>

      {/* Orbital Defense & Telemetry Rings */}
      <mesh ref={outerRingRef} rotation={[1.22, 0.3, 0]}>
        <torusGeometry args={[1.76, 0.012, 12, 96]} />
        <meshBasicMaterial
          color={theme.threeSecondaryHex}
          transparent
          opacity={0.48}
        />
      </mesh>

      <group ref={innerRingRef} rotation={[-0.65, 0.5, 0.25]}>
        <primitive object={dashedOrbit} />
      </group>

      <Sparkles
        count={42}
        scale={[6.5, 4.5, 4]}
        size={2}
        speed={animate ? 0.32 : 0}
        opacity={0.65}
        color={theme.threeTertiaryHex}
      />
    </group>
  );
}

export default function CyberThreatGlobeCanvas({
  theme,
  animate,
}: {
  theme: ThemePreset;
  animate: boolean;
}) {
  const pointerOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerOffset.current.x = nx;
      pointerOffset.current.y = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={animate ? 'always' : 'demand'}
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      className="pointer-events-none h-full w-full"
    >
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.8}
        color={theme.threePrimaryHex}
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={2.4}
        distance={14}
        color={theme.threeSecondaryHex}
      />

      <CyberFloorMesh
        theme={theme}
        animate={animate}
        pointerOffset={pointerOffset}
      />
      <CyberThreatGlobe
        theme={theme}
        animate={animate}
        pointerOffset={pointerOffset}
      />
    </Canvas>
  );
}
