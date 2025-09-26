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
                exit={{opacity: 0}}
                className='absolute top-20 left-0 w-full h-screen z-20'
                >

                     <div className='text-xl font-semibold uppercase bg-primary text-white py-10 m-6 rounded 3-xl'>
                        <ul>
                            <li>Home</li>
                            <li>About</li>
                            <li>Service</li>
                            <li>Contact</li>
                        </ul>

                    </div>
                </motion.div>
            )}
    </AnimatePresence>
  );
};

export default ResponsiveMenu
