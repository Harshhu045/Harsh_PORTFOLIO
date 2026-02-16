import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import BoardScene from "./components/BoardScene"
import Landing from "./components/Landing"

export default function App() {
  const [entered, setEntered] = useState(false)

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">

      {/* Intro / Landing */}
      <AnimatePresence mode="wait">
        {!entered && (
          <Landing
            key="landing"
            onStart={() => setEntered(true)}
          />
        )}
      </AnimatePresence>

      {/* 3D Board */}
      {entered && (
        <motion.div
          key="board"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full h-full"
        >
          <BoardScene />
        </motion.div>
      )}

    </div>
  )
}
