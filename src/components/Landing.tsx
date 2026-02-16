import { motion } from "framer-motion"
import { useState } from "react"
import profile from "../public/Harsh_portfolio.JPG"

type Props = {
  onStart: () => void
}

export default function Landing({ onStart }: Props) {
  const [exiting, setExiting] = useState(false)

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* GRID OVERLAY */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2 }}
      >
        <div className="w-full h-full bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:80px_80px]" />
      </motion.div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-2 gap-16 items-center max-w-6xl px-10 relative z-10">

        {/* LEFT SIDE TEXT */}
        <div className="space-y-6">
          <motion.p
            className="text-sm tracking-[0.4em] text-white/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            HARSH UPADHYAY
          </motion.p>

          <motion.h1
            className="text-5xl font-serif text-white leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            I design systems
            <br />
            that think ahead.
          </motion.h1>

          <motion.p
            className="text-white/60 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            Full-Stack Engineer.
            Strategic Problem Solver.
            Builder of scalable systems.
          </motion.p>

          <motion.button
            onClick={() => {
              setExiting(true)
              setTimeout(() => {
                onStart()
              }, 800)
            }}
            className="mt-6 border border-white/30 px-6 py-3 text-white hover:bg-white hover:text-black transition-all"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
          >
            Make Your First Move
          </motion.button>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="relative flex justify-center">
          <motion.div
            className="absolute w-[380px] h-[380px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.1) 40%, transparent 70%)"
            }}
            animate={
              exiting
                ? { scale: 4, opacity: 0 }
                : { scale: 1.2, opacity: 1 }
            }
            transition={{ duration: 0.8 }}
          />

          <motion.img
            src= {profile}
            alt="Profile"
            className="w-80 h-80 object-cover rounded-full border border-white/20 relative z-10"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
          />
        </div>

      </div>
    </motion.div>
  )
}
