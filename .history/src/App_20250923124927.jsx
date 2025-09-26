import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import BgImage Fromimport { TbBackground } from "react-icons/tb";
 "./assets/bg.png";



const BgStyle = {
  TbBackgroundz

}

const App = () => {
  return (
    <>
      <div className="overflow-x-hidden">
        <div>
          <Navbar />
          <Hero />
        </div>
      </div>
    </>
  );
};
export default App;
