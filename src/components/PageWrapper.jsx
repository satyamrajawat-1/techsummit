import { motion } from "framer-motion"

function PageWrapper({ children }) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ y: "30%", scale: 0.96 }}   
      animate={{ y: 0, scale: 1 }}       
      exit={{ y: "1%", scale: 0.98, opacity: 0.9 }} 
      transition={{
        duration: 0.2,
        ease: [0.19, 1, 0.22, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export default PageWrapper
