import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Html,
  Icosahedron,
  MeshDistortMaterial,
  OrbitControls,
} from "@react-three/drei";
import {
  MathUtils,
  Quaternion,
  Vector3,
  type EventDispatcher,
  type Group,
} from "three";

export interface BallPoint {
  id: string;
  // Shown all the time
  tag: string;
  // Shown on hover and while active
  label: string;
}

export interface BallSceneProps {
  // Up to 12, one per corner of the ball
  points?: BallPoint[];
  activeId?: string | null;
  onSelect?: (id: string) => void;
  // How far the camera sits from the ball; smaller makes the ball bigger
  cameraZ?: number;
}

const BALL_RADIUS = 1.5;
const PHI = (1 + Math.sqrt(5)) / 2;

// Corners of the ball (same as three's IcosahedronGeometry), ordered so
// neighbouring points in the list sit on opposite sides
const corners = [
  [0, 1, PHI], [0, -1, -PHI],
  [PHI, 0, -1], [-PHI, 0, 1],
  [-1, PHI, 0], [1, -PHI, 0],
  [1, PHI, 0], [-1, -PHI, 0],
  [0, -1, PHI], [0, 1, -PHI],
  [PHI, 0, 1], [-PHI, 0, -1],
].map(([x, y, z]) => new Vector3(x, y, z).setLength(BALL_RADIUS));

const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function BallScene({
  points = [],
  activeId = null,
  onSelect,
  cameraZ = 5,
}: BallSceneProps) {
  const [hovering, setHovering] = useState(false);
  const [still] = useState(prefersStill);
  const hasPoints = points.length > 0;

  return (
    <Canvas camera={{ position: [0, 0, cameraZ] }}>
      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        autoRotate={!still && !hovering && activeId === null}
        autoRotateSpeed={2}
      />

      <Float
        speed={still ? 0 : 2}
        rotationIntensity={hasPoints ? 0.3 : 1}
        floatIntensity={0.5}
      >
        <Icosahedron args={[BALL_RADIUS, 0]}>
          {/* No wobble when points have to stay on the corners */}
          <MeshDistortMaterial
            color="#000000"
            wireframe
            distort={hasPoints || still ? 0 : 0.3}
            speed={2}
          />
        </Icosahedron>
        {points.slice(0, corners.length).map((point, i) => (
          <Point
            key={point.id}
            point={point}
            position={corners[i]}
            active={point.id === activeId}
            onSelect={() => onSelect?.(point.id)}
            onHover={setHovering}
          />
        ))}
      </Float>
    </Canvas>
  );
}

interface PointProps {
  point: BallPoint;
  position: Vector3;
  active: boolean;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
}

// A corner with a clickable label that rides along as the ball spins. Labels on
// the far side fade and stop taking clicks. When a point becomes active, the
// camera swings around to face it.
function Point({ point, position, active, onSelect, onHover }: PointProps) {
  const groupRef = useRef<Group>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const turning = useRef(false);
  const [hovered, setHovered] = useState(false);
  const controls = useThree(
    (state) => state.controls
  ) as EventDispatcher<{ start: object }> | null;
  // Push the label a little past the corner so it sits just outside the ball
  const labelOffset = useMemo(
    () => position.clone().multiplyScalar(0.22),
    [position]
  );
  const scratch = useMemo(
    () => ({
      node: new Vector3(),
      center: new Vector3(),
      toCamera: new Vector3(),
      cameraDir: new Vector3(),
      turn: new Quaternion(),
      step: new Quaternion(),
    }),
    []
  );

  useEffect(() => {
    turning.current = active;
  }, [active]);

  // Let a drag take over from the automatic turn
  useEffect(() => {
    if (!controls) return;
    const stop = () => {
      turning.current = false;
    };
    controls.addEventListener("start", stop);
    return () => controls.removeEventListener("start", stop);
  }, [controls]);

  useFrame(({ camera }, delta) => {
    const group = groupRef.current;
    const label = labelRef.current;
    if (!group?.parent || !label) return;
    const { node, center, toCamera, cameraDir, turn, step } = scratch;

    group.getWorldPosition(node);
    group.parent.getWorldPosition(center);
    node.sub(center).normalize();
    toCamera.copy(camera.position).sub(center).normalize();
    const facing = node.dot(toCamera);

    label.style.opacity = String(MathUtils.clamp((facing + 0.3) / 0.6, 0.1, 1));
    label.style.pointerEvents = facing > -0.1 ? "auto" : "none";

    if (turning.current) {
      cameraDir.copy(camera.position).normalize();
      turn.setFromUnitVectors(cameraDir, node);
      step.identity().slerp(turn, 1 - Math.exp(-4 * delta));
      camera.position.applyQuaternion(step);
      camera.lookAt(0, 0, 0);
      if (facing > 0.9995) turning.current = false;
    }
  });

  const hover = (value: boolean) => {
    setHovered(value);
    onHover(value);
  };

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <sphereGeometry args={[active ? 0.09 : 0.06, 16, 16]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      {/* The wrapper never takes clicks, so a faded label can't cover a near one */}
      <Html
        position={labelOffset}
        center
        zIndexRange={[20, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div ref={labelRef}>
          <button
            type="button"
            tabIndex={-1}
            className={`ball-label${active ? " is-active" : ""}`}
            onClick={onSelect}
            onPointerEnter={() => hover(true)}
            onPointerLeave={() => hover(false)}
          >
            {active || hovered ? point.label : point.tag}
          </button>
        </div>
      </Html>
    </group>
  );
}
