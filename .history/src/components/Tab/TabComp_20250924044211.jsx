import React, {useState} from 'react'
import { ProductsData } from '../../mockData/data';
import { motion } from 'framer-motion';

const TabComp = () => {
    const [activeTab, setActiveTab] = useState ("All");

    const tabs = ["All, "Yoga" , "Fitness" , "Muscles" ];
    

  return (
    <div>
      TabComp
    </div>
  ),
};

export default TabComp
