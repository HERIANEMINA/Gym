import { motion,  AnimatePresence } from 'framer-motion'
import React from 'react'

const ResponsiveMenu = ({open}) => {
  return (
    <AnimatePresence>
        {
            open && (
                <motion.div
                intial = {{Opacity: 0}}
                animate = {{opacity: 1}}
                exit={{}}
                
                
                
                />
            )
        }

    </AnimatePresence>
  )
}

export default ResponsiveMenu
