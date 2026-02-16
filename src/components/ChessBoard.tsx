import { useState, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import Pawn from "./Pawn"

export default function ChessBoard() {
  const boardSize = 8
  const [rank, setRank] = useState(1)
  const [hovered, setHovered] = useState<[number, number] | null>(null)

  const handleForward = () => {
    if (rank < 8) {
      setRank(rank + 1)
    }
  }

  return (
    <>
      {Array.from({ length: boardSize }).map((_, x) =>
        Array.from({ length: boardSize }).map((_, z) => {
          const posX = x - 3.5
          const posZ = z - 3.5
          const isDark = (x + z) % 2 === 0

          const isHovered =
            hovered && hovered[0] === posX && hovered[1] === posZ

          return (
            <AnimatedSquare
              key={`${x}-${z}`}
              position={[posX, 0, posZ]}
              isDark={isDark}
              hovered={isHovered}
              onClick={handleForward}
              onHover={() => setHovered([posX, posZ])}
              onOut={() => setHovered(null)}
            />
          )
        })
      )}

      <Pawn rank={rank} />
    </>
  )
}

function AnimatedSquare({
  position,
  isDark,
  hovered,
  onClick,
  onHover,
  onOut,
}: any) {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame(() => {
    if (!meshRef.current) return

    const baseColor = new THREE.Color(isDark ? "#2c3e50" : "#ecf0f1")
    const hoverColor = new THREE.Color("#27ae60")

    let target = baseColor
    if (hovered) target = hoverColor

    const material = meshRef.current.material as THREE.MeshStandardMaterial
    material.color.lerp(target, 0.1)
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      castShadow
      receiveShadow
      onClick={onClick}
      onPointerOver={onHover}
      onPointerOut={onOut}
    >
      <boxGeometry args={[1, 0.15, 1]} />
      <meshStandardMaterial />
    </mesh>
  )
}
