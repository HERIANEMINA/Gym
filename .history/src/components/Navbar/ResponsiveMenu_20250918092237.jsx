import { motion,  AnimatePresence } from 'framer-motion'
import React from 'react'

const ResponsiveMenu = ({open}) => {
  return (
    <AnimatePresence>
        {
            open && (
                <motion />
            )
        }

    </AnimatePresence>
  )
}

export default ResponsiveMenu
