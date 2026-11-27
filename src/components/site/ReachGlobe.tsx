import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { REACH_HUBS as HUBS, REACH_LANES as LANES, reachHub as hub, regionOf } from "@/lib/geo";
import { COAST } from "@/lib/coastlines";
import { LAND_B64, LAND_H, LAND_W } from "@/lib/land-mask";

const D = Math.PI / 180;
const BRONZE = new THREE.Color("#B58A61");
const MIST = new THREE.Color("#A5ADB4");
const SEG = 80;
const LANDC = new THREE.Color("#C9CFD4");
const MASK = typeof atob === "function" ? atob(LAND_B64) : "";
function isLand(lat: number, lon: number) {
  const x = Math.min(LAND_W - 1, Math.max(0, Math.floor(((lon + 180) / 360) * LAND_W)));
  const y = Math.min(LAND_H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * LAND_H)));
  return (MASK.charCodeAt(y * (LAND_W / 8) + (x >> 3)) >> (7 - (x & 7))) & 1;
}
const REGION_KEYS = ["Middle East", "Africa", "Europe", "Asia", "Far East", "rest"] as const;

function toVec(lat: number, lon: number, r = 1) {
  const phi = (90 - lat) * D;
  const theta = (lon + 180) * D;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

export type GlobeFocus = { lat: number; lon: number };
type Props = { active: boolean; focus: GlobeFocus | null; lanes?: string[] | undefined; glow: boolean; highlight: string | null; onHover: (region: string | null) => void };

function Graticule() {
  const lines = useMemo(() => {
    const m = new THREE.LineBasicMaterial({ color: MIST, transparent: true, opacity: 0.07 });
    const out: THREE.Line[] = [];
    for (let lat = -60; lat <= 60; lat += 20) {
      const pts = Array.from({ length: 121 }, (_, i) => toVec(lat, -180 + i * 3, 1.001));
      out.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), m));
    }
    for (let lon = -180; lon < 180; lon += 30) {
      const pts = Array.from({ length: 61 }, (_, i) => toVec(-90 + i * 3, lon, 1.001));
      out.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), m));
    }
    return out;
  }, []);
  return <>{lines.map((l, i) => <primitive key={i} object={l} />)}</>;
}

/** Land dots from the Natural Earth mask, one cloud per region so a hovered region can warm to bronze. */
function Land({ highlight }: { highlight: string | null }) {
  const clouds = useMemo(() => {
    const buckets: Record<string, number[]> = Object.fromEntries(REGION_KEYS.map((k) => [k, []]));
    const sea: number[] = [];
    const n = 16000, g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y);
      const x = Math.cos(g * i) * r, z = Math.sin(g * i) * r;
      const lat = Math.asin(y) / D;
      const lon = ((Math.atan2(z, -x) / D - 180 + 540) % 360) - 180;
      if (isLand(lat, lon)) buckets[regionOf(lat, lon) ?? "rest"]!.push(x, y, z);
      else if (i % 6 === 0) sea.push(x, y, z);
    }
    const mk = (arr: number[]) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(arr), 3));
      return geo;
    };
    return {
      sea: mk(sea),
      land: REGION_KEYS.map((k) => ({ k, geo: mk(buckets[k]!), mat: new THREE.PointsMaterial({ color: LANDC.clone(), size: 0.012, transparent: true, opacity: 0.75, sizeAttenuation: true, depthWrite: false }) })),
    };
  }, []);
  useFrame((_, dt) => {
    const e = Math.min(1, dt * 5);
    for (const { k, mat } of clouds.land) {
      const on = highlight === k;
      mat.color.lerp(on ? BRONZE : LANDC, e);
      mat.opacity += ((on ? 1 : highlight ? 0.45 : 0.75) - mat.opacity) * e;
      mat.size += ((on ? 0.016 : 0.012) - mat.size) * e;
    }
  });
  return (
    <>
      {clouds.land.map(({ k, geo, mat }) => <points key={k} geometry={geo} material={mat} />)}
      <points geometry={clouds.sea}>
        <pointsMaterial color={MIST} size={0.007} transparent opacity={0.16} sizeAttenuation depthWrite={false} />
      </points>
    </>
  );
}

/** Natural Earth 110m coastlines traced just above the surface. */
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
      <lineBasicMaterial color={LANDC} transparent opacity={0.5} depthWrite={false} />
    </lineSegments>
  );
}

function Arcs({ lanes, glow }: { lanes?: string[] | undefined; glow: boolean }) {
  const lines = useMemo(
    () =>
      LANES.map(([a, b], i) => {
        const A = toVec(hub(a).lat, hub(a).lon, 1.003);
        const B = toVec(hub(b).lat, hub(b).lon, 1.003);
        const mid = A.clone().add(B).normalize().multiplyScalar(1 + A.distanceTo(B) * 0.3);
        const pts = new THREE.QuadraticBezierCurve3(A, mid, B).getPoints(SEG);
        const l = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color: BRONZE, transparent: true, opacity: 0.8 }),
        );
        l.userData["id"] = `${a}-${b}`;
        l.userData["offset"] = i * 0.8;
        return l;
      }),
    [],
  );
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    for (const l of lines) {
      const p = ((t * 0.2 + l.userData["offset"]) % 2.4) / 1.6;
      l.geometry.setDrawRange(0, Math.floor(Math.min(1, p) * (SEG + 1)));
      const on = !lanes || lanes.includes(l.userData["id"]);
      const target = on ? (glow || lanes ? 1 : 0.75) : 0.12;
      const mat = l.material as THREE.LineBasicMaterial;
      mat.opacity += (target - mat.opacity) * Math.min(1, dt * 4);
    }
  });
  return <>{lines.map((l, i) => <primitive key={i} object={l} />)}</>;
}

function Hubs({ lanes }: { lanes?: string[] | undefined }) {
  return (
    <>
      {HUBS.map((h) => {
        const on = !lanes || h.id === "dubai" || lanes.some((id) => id.endsWith(h.id));
        return (
          <mesh key={h.id} position={toVec(h.lat, h.lon, 1.005)}>
            <sphereGeometry args={[h.id === "dubai" ? 0.024 : 0.014, 12, 12]} />
            <meshBasicMaterial color={BRONZE} transparent opacity={on ? 1 : 0.3} />
          </mesh>
        );
      })}
    </>
  );
}

const atmoVert = `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} `;
const atmoFrag = `uniform float uI; varying vec3 vN; void main(){ float i = pow(0.62 - dot(vN, vec3(0.,0.,1.)), 3.0); gl_FragColor = vec4(0.71,0.54,0.38,1.0)*i*uI; }`;

/** Labels anchored to real lat/lon; region labels use representative centroids. */
type Label = { id: string; text: string; lat: number; lon: number; dir: 1 | -1; kind: "hub" | "city" | "region" };
const LABELS: Label[] = [
  { id: "dubai", text: "Dubai · Hub", lat: 25.2, lon: 55.3, dir: 1, kind: "hub" },
  { id: "me", text: "Middle East", lat: 31, lon: 44, dir: -1, kind: "region" },
  { id: "africa", text: "Africa", lat: 6, lon: 20, dir: -1, kind: "region" },
  { id: "europe", text: "Europe", lat: 50, lon: 12, dir: -1, kind: "region" },
  { id: "asia", text: "Asia", lat: 42, lon: 82, dir: -1, kind: "region" },
  { id: "fareast", text: "Far East", lat: 36, lon: 116, dir: -1, kind: "region" },
  { id: "mombasa", text: "Mombasa", lat: -4.0, lon: 39.7, dir: 1, kind: "city" },
  { id: "durban", text: "Durban", lat: -29.9, lon: 31.0, dir: 1, kind: "city" },
];
type LabelRefs = MutableRefObject<(HTMLDivElement | null)[]>;

function RegionDots() {
  return (
    <>
      {LABELS.filter((l) => l.kind === "region").map((l) => (
        <mesh key={l.id} position={toVec(l.lat, l.lon, 1.004)}>
          <sphereGeometry args={[0.008, 8, 8]} />
          <meshBasicMaterial color={MIST} transparent opacity={0.8} />
        </mesh>
      ))}
    </>
  );
}

function DubaiPulse() {
  const ref = useRef<THREE.Mesh>(null);
  const { pos, quat } = useMemo(() => {
    const p = toVec(25.2, 55.3, 1.006);
    return { pos: p, quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.clone().normalize()) };
  }, []);
  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    const k = (clock.elapsedTime % 2.6) / 2.6;
    m.scale.setScalar(1 + k * 2.2);
    (m.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - k);
  });
  return (
    <mesh ref={ref} position={pos} quaternion={quat}>
      <ringGeometry args={[0.028, 0.034, 40]} />
      <meshBasicMaterial color={BRONZE} transparent opacity={0.7} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}

const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _c = new THREE.Vector3();
function useLabelTracking(group: MutableRefObject<THREE.Group | null>, refs: LabelRefs) {
  const locals = useMemo(() => LABELS.map((l) => toVec(l.lat, l.lon, 1.005)), []);
  useFrame(({ camera, size }) => {
    const g = group.current;
    if (!g) return;
    g.updateMatrixWorld();
    const placed: [number, number, number, number][] = [];
    LABELS.forEach((l, i) => {
      const el = refs.current[i];
      if (!el) return;
      _v.copy(locals[i]!).applyMatrix4(g.matrixWorld);
      _n.copy(_v).normalize();
      const facing = _n.dot(_c.copy(camera.position).sub(_v).normalize());
      _v.project(camera);
      const x = ((_v.x + 1) / 2) * size.width;
      const y = ((1 - _v.y) / 2) * size.height;
      let o = Math.min(1, Math.max(0, (facing - 0.18) / 0.25));
      // Collision: label box sits above (dir -1) or below (dir 1) the anchor.
      const w = el.offsetWidth, h = el.offsetHeight;
      const top = l.dir === -1 ? y - h : y;
      const r: [number, number, number, number] = [x - w / 2, top, x + w / 2, top + h];
      if (o > 0.05 && placed.some((p) => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1])) o = 0;
      if (o > 0.05) placed.push(r);
      el.style.transform = `translate3d(${x - w / 2}px, ${top}px, 0)`;
      el.style.opacity = String(o);
    });
  });
}

function Scene({ focus, lanes, glow, highlight, onHover, labelRefs }: Omit<Props, "active"> & { labelRefs: LabelRefs }) {
  const group = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({ uI: { value: 0.45 } }), []);
  const spin = useRef(0);
  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    uniforms.uI.value += ((glow ? 0.8 : 0.45) - uniforms.uI.value) * Math.min(1, dt * 3);
    let ty: number, tx: number;
    if (focus) {
      ty = -(focus.lon + 90) * D;
      tx = focus.lat * D;
      spin.current = ty - (-(45 + 90) * D);
    } else {
      spin.current += dt * 0.05;
      ty = -(45 + 90) * D + spin.current;
      tx = 0.3;
    }
    // shortest-path ease
    let dy = ty - g.rotation.y;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    g.rotation.y += dy * Math.min(1, dt * (focus ? 2.5 : 1.5));
    g.rotation.x += (tx - g.rotation.x) * Math.min(1, dt * 2);
  });
  useLabelTracking(group, labelRefs);
  return (
    <group ref={group} rotation={[0.3, -(45 + 90) * D, 0]}>
      <mesh
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !group.current) return;
          const p = group.current.worldToLocal(e.point.clone()).normalize();
          const lat = Math.asin(p.y) / D;
          const lon = ((Math.atan2(p.z, -p.x) / D - 180 + 540) % 360) - 180;
          onHover(regionOf(lat, lon));
        }}
        onPointerOut={() => onHover(null)}
      >
        <sphereGeometry args={[0.99, 48, 48]} />
        <meshBasicMaterial color="#101C29" />
      </mesh>
      <Graticule />
      <Land highlight={highlight} />
      <Coastlines />
      <RegionDots />
      <DubaiPulse />
      <Hubs lanes={lanes} />
      <Arcs lanes={lanes} glow={glow} />
      <mesh scale={1.16}>
        <shaderMaterial uniforms={uniforms} vertexShader={atmoVert} fragmentShader={atmoFrag} side={THREE.BackSide} blending={THREE.AdditiveBlending} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function ReachGlobe({ active, ...rest }: Props) {
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  return (
    <div className="absolute inset-0">
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.1], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden
    >
      <Scene {...rest} labelRefs={labelRefs} />
    </Canvas>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {LABELS.map((l, i) => (
          <div key={l.id} ref={(el) => { labelRefs.current[i] = el; }} className={`globe-label absolute left-0 top-0 flex flex-col items-center opacity-0 ${l.dir === 1 ? "" : "flex-col-reverse"}`}>
            <span className="h-3 w-px bg-ivory/35 sm:h-4" />
            <span className={l.kind === "hub" ? "globe-label-hub" : l.kind === "region" ? "globe-label-region" : "globe-label-city"}>{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
