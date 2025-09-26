import { motion,  AnimatePresence } from 'framer-motion'
import React from 'react'

const ResponsiveMenu = ({open}) => {
  return (
    <AnimatePresence>
        {
            open && (
                <motion.div
                intial = {{Opacity: 0}}
                ANIMATE
                
                
                
                
                />
            )
        }

    </AnimatePresence>
  )
}

export default ResponsiveMenu
