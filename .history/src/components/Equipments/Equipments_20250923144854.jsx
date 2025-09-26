import React from 'react'
import { GrYoga } from 'react-icons/gr';
import { FaDumbbell } from 'react-icons/fa';
import { GiGymBag } from 'react-icons/gi';
import { div } from 'framer-motion/client';
import { motion } from "framer-motion";
import { SlideLeft } from "../../utility/animation";


const EquipmentData = [
    {
        id: 1,
        title: "Yoga Equipments",
        desc: " it is à long established fact that a reader readable . it is à long established fact that a reader readable ",
        icon: <GrYoga/>,
        delay: 0.3,
    },

    {
        id: 2,
        title: "Yoga Equipments",
        desc: " it is à long established fact that a reader readable . it is à long established fact that a reader readable ",
        icon: <FaDumbbell/>,
        delay: 0.3,
    },

    {
        id: 3,
        title: "Yoga Equipments",
        desc: " it is à long established fact that a reader readable . it is à long established fact that a reader readable ",
        icon: <GiGymBag/>,
        delay: 0.3,
    },



]
const Equipments = () => {
  return (
    <motion.div
    
    
    
    
    >
        <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 font-playfair">
                <div className='space-y-4 p-6'>
                    <h1 className='text-3xl md:text-4xl font-blod'> What we offer for you</h1>
                    <p className='text-gray-500'>it is à long established fact that a reader readable . it is à long established fact that a reader readable </p>
                </div>
                {
                    EquipmentData.map((item) =>{
                        return (
                            <motion.div
                variants={SlideLeft(item.delay)}
                initial="hidden"
                whileInView="visible"
                key={item.id}
                className="bg-gray-100 space-y-4 p-6 hover:bg-white rounded-xl hover:shadow-[0_0_22px_0_rgba(0,0,0,0.15)] "
              ></motion.div>
                            <div className='bg-gray-100 space-y-4 p-6 bg-[#fbfbfb] hover:bg-white rounded-xl hover:shadow-[0_0_22px_0_ rgba(0,0,0,0.15)]'>
                                <div className='text-4xl'>{item.icon}</div>
                                <p className='text-2xl font-semiblod'>{item.title}</p>
                                <p className="text-gray-500">{item.desc}</p>
                            </div>
                        )


                    })
                }
            </div>
        </div>
    </div>
  )
}

export default Equipments
