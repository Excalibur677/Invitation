import { motion, useReducedMotion } from 'framer-motion'

export default function Section({ id, className = '', children }) {
  const reduce = useReducedMotion()
  return (
    <motion.section
      id={id}
      className={`px-6 py-20 text-center ${className}`}
      initial={{ opacity: 0, y: reduce ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  )
}
