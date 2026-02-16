import { Canvas, useThree, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useRef } from "react"
import ChessBoard from "./ChessBoard"
import * as THREE from "three"

export default function BoardScene() {
    return (
        <Canvas
            shadows
            camera={{ position: [0, 20, 0], fov: 50 }}
            style={{ width: "100vw", height: "100vh", background: "#000" }}  // dark premium background
        >

            <ambientLight intensity={0.2} />

            <directionalLight
                position={[10, 15, 10]}
                intensity={1.2}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />


            <spotLight
                position={[0, 15, 0]}
                angle={0.4}
                penumbra={1}
                intensity={2}
                castShadow
            />



            <CameraController />

            <ChessBoard />
            <OrbitControls enablePan={false} />
        </Canvas>
    )
}

function CameraController() {
    const { camera } = useThree()

    useFrame(() => {
        const targetPosition = new THREE.Vector3(6, 8, 6)

        camera.position.lerp(targetPosition, 0.05)
        camera.lookAt(0, 0, 0)
    })

    return null
}
