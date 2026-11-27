import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { HUBS, LANES, hub } from "@/lib/geo";
import { COAST } from "@/lib/coastlines";
import { LAND_B64, LAND_H, LAND_W } from "@/lib/land-mask";

const D = Math.PI / 180;
const BRONZE = new THREE.Color("#B58A61");
const MIST = new THREE.Color("#A5ADB4");
const LANDC = new THREE.Color("#C9CFD4");

function toVec(lat: number, lon: number, r = 1) {
  const phi = (90 - lat) * D;
  const theta = (lon + 180) * D;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function isLand(lat: number, lon: number) {
  const x = Math.min(LAND_W - 1, Math.max(0, Math.floor(((lon + 180) / 360) * LAND_W)));
  const y = Math.min(LAND_H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * LAND_H)));
  const i = y * (LAND_W / 8) + (x >> 3);
  return (MASK.charCodeAt(i) >> (7 - (x & 7))) & 1;
}
const MASK = typeof atob === "function" ? atob(LAND_B64) : "";

function Dots() {
  const [land, sea] = useMemo(() => {
    const n = 16000;
    const l: number[] = [];
    const s: number[] = [];
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const x = Math.cos(g * i) * r, z = Math.sin(g * i) * r;
      const lat = Math.asin(y) / D;
      const lon = ((Math.atan2(z, -x) / D - 180 + 540) % 360) - 180;
      if (isLand(lat, lon)) l.push(x, y, z);
      else if (i % 6 === 0) s.push(x, y, z);
    }
    const mk = (a: number[]) => {
      const b = new THREE.BufferGeometry();
      b.setAttribute("position", new THREE.BufferAttribute(new Float32Array(a), 3));
      return b;
    };
    return [mk(l), mk(s)];
  }, []);
  return (
    <>
      <points geometry={land}>
        <pointsMaterial color={LANDC} size={0.012} transparent opacity={0.8} sizeAttenuation depthWrite={false} />
      </points>
      <points geometry={sea}>
        <pointsMaterial color={MIST} size={0.007} transparent opacity={0.18} sizeAttenuation depthWrite={false} />
      </points>
    </>
  );
}

function Coastlines() {
  const geo = useMemo(() => {
    const pts: number[] = [];
    for (const ring of COAST.split("|")) {
      const n = ring.split(",").map(Number);
      for (let i = 0; i + 3 < n.length; i += 2) {
        const a = toVec(n[i + 1]!, n[i]!, 1.003), b = toVec(n[i + 3]!, n[i + 2]!, 1.003);
        pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pts), 3));
    return g;
  }, []);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={LANDC} transparent opacity={0.55} depthWrite={false} />
    </lineSegments>
  );
}

const SEG = 80;
function Arcs() {
  const lines = useMemo(
    () =>
      LANES.map(([a, b], i) => {
        const A = toVec(hub(a).lat, hub(a).lon, 1.002);
        const B = toVec(hub(b).lat, hub(b).lon, 1.002);
        const mid = A.clone().add(B).normalize().multiplyScalar(1 + A.distanceTo(B) * 0.32);
        const pts = new THREE.QuadraticBezierCurve3(A, mid, B).getPoints(SEG);
        const g = new THREE.BufferGeometry().setFromPoints(pts);
        const m = new THREE.LineBasicMaterial({ color: BRONZE, transparent: true, opacity: 0.85 });
        const l = new THREE.Line(g, m);
        l.userData['offset'] = i * 0.9;
        l.userData['pts'] = pts;
        l.userData['dot'] = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffe3bd, transparent: true, opacity: 0 }));
        return l;
      }),
    [],
  );
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (const l of lines) {
      const p = ((t * 0.22 + l.userData['offset']) % 2.2) / 1.6; // draw, hold, restart
      const n = Math.floor(Math.min(1, p) * (SEG + 1));
      l.geometry.setDrawRange(0, n);
      (l.material as THREE.LineBasicMaterial).opacity = p > 1.2 ? Math.max(0, 0.85 - (p - 1.2) * 4) : 0.85;
      const dot = l.userData['dot'] as THREE.Mesh;
      const pts = l.userData['pts'] as THREE.Vector3[];
      dot.position.copy(pts[Math.max(0, Math.min(SEG, n - 1))]!);
      (dot.material as THREE.MeshBasicMaterial).opacity = p < 1.02 ? 1 : 0;
    }
  });
  return <>{lines.map((l, i) => <group key={i}><primitive object={l} /><primitive object={l.userData['dot']} /></group>)}</>;
}

function Hubs() {
  return (
    <>
      {HUBS.map((h) => (
        <mesh key={h.id} position={toVec(h.lat, h.lon, 1.004)}>
          <sphereGeometry args={[h.id === "dubai" ? 0.018 : 0.011, 12, 12]} />
          <meshBasicMaterial color={BRONZE} />
        </mesh>
      ))}
    </>
  );
}

const atmoVert = `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} `;
const atmoFrag = `varying vec3 vN; void main(){ float i = pow(0.62 - dot(vN, vec3(0.,0.,1.)), 3.0); gl_FragColor = vec4(0.71,0.54,0.38,1.0)*i*0.45; }`;

function Scene({ pointer }: { pointer: React.MutableRefObject<[number, number]> }) {
  const group = useRef<THREE.Group>(null);
  const base = -(55.3 + 90) * D + 0.35;
  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const [px, py] = pointer.current;
    const ty = base + Math.sin(t * 0.06) * 0.55 + px * 0.18;
    const tx = 0.28 + py * 0.1;
    g.rotation.y += (ty - g.rotation.y) * Math.min(1, dt * 2);
    g.rotation.x += (tx - g.rotation.x) * Math.min(1, dt * 2);
  });
  return (
    <group ref={group} rotation={[0.28, base, 0]}>
      <mesh>
        <sphereGeometry args={[0.985, 48, 48]} />
        <meshBasicMaterial color="#101C29" />
      </mesh>
      <Dots />
      <Coastlines />
      <Hubs />
      <Arcs />
      <mesh scale={1.18}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial vertexShader={atmoVert} fragmentShader={atmoFrag} side={THREE.BackSide} blending={THREE.AdditiveBlending} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function Globe({ active, pointer }: { active: boolean; pointer: React.MutableRefObject<[number, number]> }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.3], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden
    >
      <Scene pointer={pointer} />
    </Canvas>
  );
}
