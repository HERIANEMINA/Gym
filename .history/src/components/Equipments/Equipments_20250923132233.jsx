import React from 'react'
import { GrYoga } from 'react-icons/gr';
import { FaDumbbell } from 'react-icons/fa';
import { GiGymBag } from 'react-icons/gi';
import { div } from 'framer-motion/client';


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
        icon: <GrYoga/>,
        delay: 0.3,
    },

    {
        id: 3,
        title: "Yoga Equipments",
        desc: " it is à long established fact that a reader readable . it is à long established fact that a reader readable ",
        icon: <GrYoga/>,
        delay: 0.3,
    },

    {
        id: 4,
        title: "Yoga Equipments",
        desc: " it is à long established fact that a reader readable . it is à long established fact that a reader readable ",
        icon: <GrYoga/>,
        delay: 0.3,
    },



]
const Equipments = () => {
  return (
    <div>
        <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 font-playfair">
                <div className='space-y-4 p-6'>
                    <h1 className='text-3xl md:text-4xl font-blod'> What we offer for you</h1>
                    <p className='text-gray-500'>it is à long established fact that a reader readable . it is à long established fact that a reader readable </p>
                </div>
                {
                    EquipmentData.map((item) =>{
                        return (
                            <div>
                                <div>{item.icon}</div>
                                <p className='text-2xl font-semiblod'>{item.title}</p>
                                <p>{item.desc}</p>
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
