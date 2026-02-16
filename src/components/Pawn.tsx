import { useSpring, animated } from "@react-spring/three"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

type PawnProps = {
  rank: number
}

export default function Pawn({ rank }: PawnProps) {
  const groupRef = useRef<THREE.Group>(null!)

  const spring = useSpring({
    position: [-0.5, 0.4, rank - 4.5],
    config: { mass: 1, tension: 170, friction: 20 },
  })

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        0.4 + Math.sin(clock.elapsedTime * 2) * 0.04
    }
  })

  return (
    <animated.group ref={groupRef} position={spring.position as any}>
      <mesh>
        <cylinderGeometry args={[0.3, 0.4, 0.6, 32]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>

      <mesh position={[0, 0.6, 0]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </animated.group>
  )
}
