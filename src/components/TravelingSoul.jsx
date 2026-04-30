import { motion } from 'framer-motion'

// Purple glowing orb — same colour as the House of the Departed.
// Arcs from the living house across the sky and into the departed house.
export default function TravelingSoul({ id }) {
  const jitterY = ((id % 7) - 3) * 2.5
  const jitterX = ((id % 5) - 2) * 1.5

  return (
    <motion.div
      aria-hidden
      style={{
        position: 'fixed',
        width: 11,
        height: 11,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 50,
      }}
      initial={{
        left: `${22 + jitterX}%`,
        top: '66%',
        opacity: 0,
        scale: 0,
        backgroundColor: '#9B75D8',
        boxShadow: '0 0 8px 4px rgba(155,117,216,0.85)',
      }}
      animate={{
        left:  [`${22 + jitterX}%`, '36%', '50%', '64%', `${78 + jitterX}%`],
        top:   ['66%', `${36 + jitterY}%`, `${20 + jitterY}%`, `${36 + jitterY}%`, '66%'],
        opacity: [0, 1, 1, 1, 0],
        scale:   [0, 1.5, 1.2, 1.5, 0],
        boxShadow: [
          '0 0 8px 4px rgba(155,117,216,0.85)',
          '0 0 16px 8px rgba(155,117,216,0.95)',
          '0 0 16px 8px rgba(155,117,216,0.95)',
          '0 0 16px 8px rgba(155,117,216,0.95)',
          '0 0 6px 3px rgba(155,117,216,0.3)',
        ],
      }}
      transition={{ duration: 3.2, ease: 'easeInOut', times: [0, 0.25, 0.5, 0.75, 1] }}
    />
  )
}
