import { motion } from 'framer-motion'

// A new soul descends from the sky and enters the Kingdom of the Living.
// Births are ~4.2/sec in reality; we show roughly 2/sec visually.
export default function BornSoul({ id }) {
  // Slight jitter so concurrent arrivals don't stack.
  const jitterX = ((id % 9) - 4) * 1.8  // −7 to +7 vw
  const jitterSway = ((id % 5) - 2) * 1.2

  return (
    <motion.div
      aria-hidden
      style={{
        position: 'fixed',
        width: 9,
        height: 9,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 50,
        filter: 'blur(0.4px)',
      }}
      initial={{
        left: `${22 + jitterX}%`,
        top: '4%',
        opacity: 0,
        scale: 0,
        backgroundColor: '#FFFDE0',
        boxShadow: '0 0 10px 5px rgba(255,253,224,0.9)',
      }}
      animate={{
        // Gentle sway as it descends — like a leaf or a snowflake.
        left: [
          `${22 + jitterX}%`,
          `${21 + jitterX + jitterSway}%`,
          `${23 + jitterX - jitterSway * 0.5}%`,
          `${22 + jitterX}%`,
        ],
        top: ['4%', '22%', '42%', '62%'],
        opacity: [0, 1, 1, 0],
        scale:   [0, 1.4, 1.1, 0],
        backgroundColor: ['#FFFDE0', '#FFE890', '#F4C860', '#F4B860'],
        boxShadow: [
          '0 0 10px 5px rgba(255,253,224,0.9)',
          '0 0 16px 8px rgba(255,220,100,0.85)',
          '0 0 14px 6px rgba(244,184,96,0.8)',
          '0 0 8px 4px rgba(244,184,96,0.3)',
        ],
      }}
      transition={{
        duration: 2.4,
        ease: [0.25, 0.46, 0.45, 0.94], // ease-out-quart — fast entry, gentle landing
        times: [0, 0.3, 0.7, 1],
      }}
    />
  )
}
