import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import BgImage from "./assets/bg.png";
import Equipments from "./components/Equipments/Equipments";
import Banner from "./components/Banner/Banner";
import Img1 from "./assets/2.png";
import Img2 from "./assets/3.png";


import Banner2 from "./components/Banner/Banner2";






const BgStyle = {
  backgroundImage: 'url($BgImage)',
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",

}

const App = () => {
  return (
    <>
      <div className="overflow-x-hidden">
        <div style={BgStyle}>
          <Navbar />
          <Hero />
        </div>
        <Equipments />
        <Banner {...BannerData} />

        

        <Banner {...Banner2Data} />

        <Banner2 />
      </div>
    </>
  );
};
export default App;
