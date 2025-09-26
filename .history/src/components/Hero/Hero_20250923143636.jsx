import React from "react";
import { FaPlay } from "react-icons/fa";
import HeroImg from "../../assets/dumbell.png";
import { motion } from "framer-motion";
import {SlideRight} from "../../utility/animation";




const Hero = () => {
  return (
    <>
      <section>
        <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[650px] relative">
          {/* Brand Info*/}
          <div className="flex flex-col justify-center py-14 md:py-0">
            <div className="text-center md:text-left spacy-y-6">

              <motion.h1 
              variants={SlideRight(0.6)}
              initial= "hidden"
              animate= "visible"
              className="text-5xl lg:text-6xl font-bold leading-relaxed xl: leading-normal">
                Gym give you the perfect{" "}
                <span className="text-orange-400">Health</span>{" "}
              </motion.h1>
              <motion.p 
              variants={SlideRight(1.2)}
              initial= "hidden"
              animate= "visible"
              className="text-gray-600 xl:max-w-[500px]">
                It is a long established fact that a reader will be by readable
                contente of a page when are the best product.
              </motion.p>
              {/* Button section*/}
              <motion.div 
              variants={SlideRight(1.5)}
              initial= "hidden"
              animate= "visible"
              className="flex justify-center items-center gap-8 md-justify-start !mt-4">
                <button className="primary-btn flex itemps-center gap-2 mt-4">
                  {" "}
                  Order now
                </button>
                <button className="flex justify-center items-center gap-2">
                  <FaPlay />
                  Watch now
                </button>
              </motion.div>
            </div>
          </div>
          {/* Hero Image */}
          <div className="flex justify-center itemps-center">
            <motion.img
            variants={SlideRight(0.6)}
              initial= "hidden"
              animate= "visible"
            src={HeroImg} alt="" className="w-[350px] md-[550px] xl:[700px] drops-shadow" />
          </div>
        </div>
      </section>
    </>
  );
};
export default Hero;
